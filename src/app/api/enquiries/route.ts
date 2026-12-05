import { NextResponse } from "next/server";
import { and, count, eq, gte } from "drizzle-orm";
import { db } from "@/db";
import { enquiries, securityEvents } from "@/db/schema";
import { apiError, clientIp } from "@/lib/api";
import { enquiryInputSchema } from "@/validations/cms.validation";
import { sendMail } from "@/services/mail.service";
import { renderEmail } from "@/services/email-template";
import { getSettingGroup } from "@/services/settings.service";
import { getPublishedEntry } from "@/services/cms.service";
import { parseNewRouteContent } from "@/validations/new-route-content";

export async function POST(request: Request) {
  const ip = clientIp(request);
  try {
    const recent = await db
      .select({ value: count() })
      .from(securityEvents)
      .where(
        and(
          eq(securityEvents.event, "enquiry_created"),
          eq(securityEvents.ipAddress, ip),
          gte(securityEvents.createdAt, new Date(Date.now() - 60 * 60 * 1000)),
        ),
      );
    if ((recent[0]?.value ?? 0) >= 5)
      return NextResponse.json(
        { success: false, error: "Too many submissions. Please try later." },
        { status: 429 },
      );
    const input = enquiryInputSchema.parse(await request.json());
    if (input.website) return NextResponse.json({ success: true });
    if (
      input.kind === "irillic-care-access" ||
      input.kind === "lymphedema-screening"
    ) {
      const care = input.kind === "irillic-care-access";
      const slug = care ? "irillic-care" : "lymphedema-corner";
      const entry = await getPublishedEntry("page", slug);
      if (!entry)
        return NextResponse.json(
          { success: false, error: "This form is currently unavailable." },
          { status: 404 },
        );

      const { role, city, consent, demo } = input.metadata;
      const careContent = care
        ? parseNewRouteContent("irillic-care", entry.content)
        : null;
      const systems = input.systems ?? [];
      const valid = care
        ? Boolean(
            input.organisation &&
            (city?.length ?? 0) <= 120 &&
            careContent?.accessRoles.includes(role) &&
            new Set(systems).size === systems.length &&
            systems.every((system) =>
              careContent.accessSystems.includes(system),
            ),
          )
        : Boolean(
            input.phone &&
            city?.trim() &&
            city.length <= 120 &&
            ["patient", "family", "doctor", "therapist", "hospital"].includes(
              role,
            ) &&
            (demo === "false" ||
              (demo === "true" &&
                ["doctor", "therapist", "hospital"].includes(role))),
          );
      if (consent !== "true" || !valid) {
        return NextResponse.json(
          {
            success: false,
            error: "Check the required fields and agree to be contacted.",
          },
          { status: 422 },
        );
      }
      input.metadata.page = `/${slug}`;
    }
    const [created] = await db
      .insert(enquiries)
      .values({
        kind: input.kind,
        name: input.name,
        email: input.email.toLowerCase(),
        phone: input.phone,
        organisation: input.organisation,
        subject: input.subject,
        message: input.message,
        metadata: input.metadata,
      })
      .returning({ id: enquiries.id });
    await db.insert(securityEvents).values({
      event: "enquiry_created",
      ipAddress: ip,
      userAgent: request.headers.get("user-agent"),
      success: true,
      metadata: { enquiryId: created.id },
    });
    try {
      const [smtp, general] = await Promise.all([
        getSettingGroup("smtp"),
        getSettingGroup("general"),
      ]);
      const recipient = String(
        smtp.notificationEmail || general.supportEmail || "",
      );
      if (recipient) {
        const message = await renderEmail(
          `New website enquiry — ${input.subject}`,
          {
            eyebrow: "Website enquiry",
            heading: input.subject,
            paragraphs: [
              `${input.name} submitted the ${input.kind} form on the website. Their details are below; reply to them directly at ${input.email}.`,
            ],
            details: [
              { label: "Name", value: input.name },
              { label: "Email", value: input.email },
              { label: "Phone", value: input.phone || "—" },
              { label: "Organisation", value: input.organisation || "—" },
              { label: "Message", value: input.message },
            ],
            note: "This enquiry is also recorded in the administration panel under Enquiries.",
          },
          new URL(request.url).origin,
        );
        await sendMail({ to: recipient, ...message });
      }
    } catch (mailError) {
      console.error("Enquiry stored but notification email failed", mailError);
    }
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    return apiError(error, "Unable to submit the enquiry");
  }
}
