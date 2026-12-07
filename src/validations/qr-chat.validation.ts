import { z } from "zod";

const buttonLabel = z.string().trim().min(1).max(64);
const statusMessage = z.string().trim().min(1).max(280);

const salesIqWidgetCode = z
  .string()
  .regex(
    /^siq[a-f0-9]{64}$/i,
    "Enter the widget code after wc= in the Zoho SalesIQ embed link",
  );

export const qrChatContentSchema = z.strictObject({
  hero: z.strictObject({
    label: z.string().trim().min(1).max(64),
    title: z.string().trim().min(1).max(100),
    text: z.string().trim().min(1).max(1000),
  }),
  chatTopics: z
    .array(z.string().trim().min(1).max(120))
    .max(12)
    .refine(
      (topics) =>
        new Set(topics.map((topic) => topic.toLowerCase())).size ===
        topics.length,
      "Use a different label for each topic",
    ),
  liveChat: z
    .strictObject({
      widgetCode: z
        .string()
        .trim()
        .pipe(z.union([salesIqWidgetCode, z.literal("")])),
      autoOpen: z.boolean(),
      chatButtonLabel: buttonLabel,
      chatLoadingMessage: statusMessage,
      chatUnavailableMessage: statusMessage,
    })
    .refine((options) => !options.autoOpen || Boolean(options.widgetCode), {
      path: ["widgetCode"],
      message: "Enter a SalesIQ widget code before enabling automatic opening",
    }),
  whatsapp: z.strictObject({
    whatsappNumber: z
      .string()
      .trim()
      .regex(
        /^\+[1-9]\d{7,14}$/,
        "Enter a WhatsApp number with country code, such as +919900086946",
      ),
    whatsappMessage: z.string().trim().max(500),
    whatsappButtonLabel: buttonLabel,
    showFloatingWhatsapp: z.boolean(),
  }),
});

export type QrChatContent = z.infer<typeof qrChatContentSchema>;
