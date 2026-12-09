import "server-only";
import nodemailer from "nodemailer";
import { getSettingGroup } from "@/services/settings.service";

type Message = {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html?: string;
  attachments?: Array<{
    filename: string;
    content: Buffer;
    contentType: string;
  }>;
};

async function createSmtpTransport() {
  const smtp = (await getSettingGroup("smtp", true)) as Record<
    string,
    string | number | boolean
  >;
  if (!smtp.host || !smtp.port || !smtp.fromEmail)
    throw Object.assign(new Error("SMTP is not configured"), {
      code: "SMTP_CONFIG",
    });
  const port = Number(smtp.port);
  const transporter = nodemailer.createTransport({
    host: String(smtp.host),
    port,
    secure: smtp.secure === true || port === 465,
    auth: smtp.username
      ? { user: String(smtp.username), pass: String(smtp.password || "") }
      : undefined,
    requireTLS: Boolean(smtp.requireTls),
    dnsTimeout: 8000,
    connectionTimeout: 12000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });
  return { transporter, smtp };
}

export function smtpErrorDetails(error: unknown) {
  const fields = error as { code?: unknown; responseCode?: unknown } | null;
  const code =
    typeof fields?.code === "string" &&
    /^[A-Z][A-Z0-9_]{0,31}$/.test(fields.code)
      ? fields.code
      : undefined;
  const responseCode =
    typeof fields?.responseCode === "number" ? fields.responseCode : undefined;
  return { code, responseCode };
}

export async function verifyMailConnection() {
  const { transporter } = await createSmtpTransport();
  await transporter.verify();
}

export async function sendMail(message: Message) {
  const { transporter, smtp } = await createSmtpTransport();
  return transporter.sendMail({
    from: {
      name: String(smtp.fromName || "IRILLIC"),
      address: String(smtp.fromEmail),
    },
    ...message,
  });
}
