import { NextResponse } from "next/server";
import { authorizeAdminApi } from "@/lib/admin-api";
import { apiError } from "@/lib/api";
import {
  sendMail,
  smtpErrorDetails,
  verifyMailConnection,
} from "@/services/mail.service";
import { renderEmail } from "@/services/email-template";

export async function POST(request: Request) {
  try {
    const auth = await authorizeAdminApi();
    if (auth.response || !auth.session) return auth.response;
    const body = await request.json();
    if (body.verifyOnly === true) {
      await verifyMailConnection();
      return NextResponse.json({ success: true });
    }
    const to =
      typeof body.to === "string" && body.to.includes("@")
        ? body.to
        : auth.session.email;
    const message = await renderEmail(
      "Email delivery test",
      {
        eyebrow: "SMTP configuration",
        heading: "Email delivery is working",
        paragraphs: [
          "This is a test message from the administration panel.",
          "Because it reached you, enquiry notifications and password recovery emails will be delivered with the current SMTP settings.",
        ],
        note: "Sent from Settings → SMTP configuration → Send test email.",
      },
      new URL(request.url).origin,
    );
    await sendMail({ to, ...message });
    return NextResponse.json({ success: true });
  } catch (error) {
    const { code, responseCode } = smtpErrorDetails(error);
    if (code) {
      const message =
        code === "SMTP_CONFIG"
          ? "Save the SMTP host, port and sender address first."
          : code === "EAUTH"
            ? "The SMTP server rejected the login. Check the saved username and password."
            : ["ECONNECTION", "ESOCKET", "ETIMEDOUT", "EDNS", "ETLS"].includes(
                  code,
                )
              ? "Could not connect securely to SMTP. Check the host, port, TLS settings and server connectivity."
              : "The SMTP server rejected the request. Check the sender address and provider settings.";
      return NextResponse.json(
        {
          success: false,
          error: `${message} (${code}${responseCode ? ` ${responseCode}` : ""})`,
        },
        { status: 502 },
      );
    }
    return apiError(error, "Test email could not be sent");
  }
}
