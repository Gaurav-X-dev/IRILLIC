import { and, desc, eq, gte, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { securityEvents } from "@/db/schema";
import { clientIp } from "@/lib/api";
import { hasExpectedFileSignature } from "@/lib/file-signature";
import { getPublishedEntry } from "@/services/cms.service";
import { renderEmail } from "@/services/email-template";
import { sendMail, smtpErrorDetails } from "@/services/mail.service";
import { getSettingGroup } from "@/services/settings.service";
import { parseNewRouteContent } from "@/validations/new-route-content";
import { emailSchema } from "@/validations/setting.validation";

const maxResumeBytes = 5 * 1024 * 1024;
const maxRequestBytes = maxResumeBytes + 32 * 1024;
const submissionWindowMs = 60 * 60 * 1000;
const deliveryLimit = 5;
const attemptLimit = 10;
const application = z.strictObject({
  name: z.string().trim().min(2).max(180),
  email: z.string().trim().max(255).pipe(z.email()),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(/^\+?[\d ()-]+$/)
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15;
    }),
  city: z.string().trim().max(120),
  area: z.string().trim().min(1).max(255),
  experience: z.string().trim().max(255),
  consent: z.literal("true"),
  website: z.string().max(500),
  resume: z.file().min(1).max(maxResumeBytes),
});

function failure(error: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ success: false, error }, { status, headers });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const reader = request.body?.getReader();
  if (!reader || !/^multipart\/form-data\s*;/i.test(contentType))
    return failure("Submit the application form with a résumé.", 415);
  if (Number(request.headers.get("content-length")) > maxRequestBytes) {
    await reader.cancel();
    return failure("The résumé must be 5 MB or smaller.", 413);
  }
  let form: FormData;
  try {
    const chunks: Uint8Array[] = [];
    let size = 0;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxRequestBytes) {
        await reader.cancel();
        return failure("The résumé must be 5 MB or smaller.", 413);
      }
      chunks.push(value);
    }
    form = await new Response(new Uint8Array(Buffer.concat(chunks, size)), {
      headers: { "content-type": contentType },
    }).formData();
  } catch {
    return failure("The application form could not be read.", 400);
  }

  if (new Set(form.keys()).size !== Array.from(form.keys()).length)
    return failure("Submit one value per application field.", 400);
  const result = application.safeParse(Object.fromEntries(form));
  if (!result.success)
    return failure("Check the application fields and attach a résumé.", 422);
  const input = result.data;
  if (input.website)
    return NextResponse.json({ success: true }, { status: 201 });
  const resume = Buffer.from(await input.resume.arrayBuffer());
  if (
    !/\.pdf$/i.test(input.resume.name) ||
    !hasExpectedFileSignature("application/pdf", resume)
  )
    return failure("Attach a valid PDF résumé.", 422);

  try {
    const entry = await getPublishedEntry("page", "careers");
    if (!entry) return failure("Applications are currently closed.", 404);
    const { teams, experience } = parseNewRouteContent(
      "careers",
      entry.content,
    );
    const team = teams.find((item) => item.key === input.area);
    if (!team || (input.experience && !experience.includes(input.experience)))
      return failure(
        "Refresh the page and choose a current team and experience option.",
        422,
      );
    const smtp = await getSettingGroup("smtp");
    const recipient = emailSchema.safeParse(smtp.careersApplicationEmail);
    if (!recipient.success)
      return failure("Applications are temporarily unavailable.", 503);

    const ip = clientIp(request);
    const slot = await db.transaction(async (tx) => {
      await tx.execute(
        sql`select pg_advisory_xact_lock(hashtext(${`careers:${ip}`}))`,
      );
      const now = Date.now();
      const recent = await tx
        .select({
          createdAt: securityEvents.createdAt,
          success: securityEvents.success,
        })
        .from(securityEvents)
        .where(
          and(
            eq(securityEvents.event, "careers_submission"),
            eq(securityEvents.ipAddress, ip),
            gte(securityEvents.createdAt, new Date(now - submissionWindowMs)),
          ),
        )
        .orderBy(desc(securityEvents.createdAt))
        .limit(attemptLimit);
      const deliveries = recent.filter((attempt) => attempt.success);
      const limitedAt = Math.max(
        deliveries[deliveryLimit - 1]?.createdAt.getTime() ?? 0,
        recent[attemptLimit - 1]?.createdAt.getTime() ?? 0,
      );
      if (limitedAt)
        return {
          retryAfter: Math.max(
            1,
            Math.ceil((limitedAt + submissionWindowMs - now) / 1000),
          ),
        };

      // Reserve a slot before sending so concurrent requests share the limit.
      const [reservation] = await tx
        .insert(securityEvents)
        .values({ event: "careers_submission", ipAddress: ip, success: true })
        .returning({ id: securityEvents.id });
      return { id: reservation.id };
    });
    if (slot.retryAfter !== undefined) {
      const minutes = Math.ceil(slot.retryAfter / 60);
      return failure(
        `Too many application attempts. Please try again in about ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`,
        429,
        { "Retry-After": String(slot.retryAfter) },
      );
    }
    try {
      const message = await renderEmail(
        "New IRILLIC careers application",
        {
          eyebrow: "IRILLIC Careers",
          heading: "New application received",
          paragraphs: [
            "A candidate has applied through the IRILLIC Careers page. Use Reply to contact the applicant directly.",
          ],
          details: [
            { label: "Applicant", value: input.name },
            { label: "Area of interest", value: team.option },
            { label: "Email", value: input.email },
            { label: "Mobile", value: input.phone },
            ...(input.city
              ? [{ label: "Current city", value: input.city }]
              : []),
            ...(input.experience
              ? [{ label: "Experience", value: input.experience }]
              : []),
            { label: "Consent", value: "Provided through the Careers form" },
          ],
          note: "The applicant’s résumé is attached as resume.pdf.",
          footerMessage: "Sent automatically by the IRILLIC Careers form.",
        },
        new URL(request.url).origin,
      );
      await sendMail({
        ...message,
        to: recipient.data,
        replyTo: input.email,
        attachments: [
          {
            filename: "resume.pdf",
            content: resume,
            contentType: "application/pdf",
          },
        ],
      });
    } catch (error) {
      // Retain the attempt for auditing and the attempt limit, but release its delivery slot.
      await db
        .update(securityEvents)
        .set({ success: false })
        .where(eq(securityEvents.id, slot.id));
      throw error;
    }
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error(
      "Careers application delivery failed",
      smtpErrorDetails(error),
    );
    return failure(
      "The application could not be delivered. Please try again later.",
      503,
    );
  }
}
