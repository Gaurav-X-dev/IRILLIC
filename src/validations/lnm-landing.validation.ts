import { z } from "zod";
import defaults from "@/db/lnm-landing-defaults.json";
import { isSafePublicUrl } from "@/lib/safe-url";

const localAsset = (extension: RegExp) =>
  z
    .string()
    .trim()
    .max(1000)
    .refine(
      (value) =>
        value === "" ||
        (value.startsWith("/") &&
          isSafePublicUrl(value) &&
          extension.test(value.split(/[?#]/, 1)[0])),
    );

const videoSlot = z.object({
  video: localAsset(/\.mp4$/i),
  image: localAsset(/\.(?:png|jpe?g|webp|avif)$/i),
  title: z.string().trim().max(160),
  note: z.string().trim().max(800),
});
const system = z.enum(["nir", "wl"]);
const title = z.string().trim().min(1).max(160);
const description = z.string().trim().max(1500);
const videoId = z.enum(Object.keys(defaults.videoSlots));

export const lnmLandingSchema = z.object({
  copy: z
    .partialRecord(
      z.enum(Object.keys(defaults.copy)),
      z.string().trim().max(1500),
    )
    .refine(
      (copy) =>
        [copy.brochure, copy.instructionsForUse].every(
          (value) =>
            value === undefined ||
            (value !== "" && localAsset(/\.pdf$/i).safeParse(value).success),
        ),
      "Brochure and instructions must link to local PDF files",
    ),
  videoSlots: z.partialRecord(
    z.enum(Object.keys(defaults.videoSlots)),
    videoSlot,
  ),
  featureReel: z
    .array(
      z.object({
        slot: z.enum(Object.keys(defaults.videoSlots)),
        title: z.string().trim().min(1).max(160),
        description: z.string().trim().max(800),
        whiteLight: z.boolean(),
      }),
    )
    .min(1)
    .max(25),
  procedures: z.array(z.object({
    id: videoId,
    ic: z.enum(["chole", "colo", "onco", "uret", "amvi", "lap"]),
    t: title,
    d: description,
    s: z.array(system).min(1).max(2),
  })).max(30).optional(),
  featureGroups: z.array(z.object({
    t: title,
    s: description,
    f: z.array(z.object({
      id: videoId,
      t: title,
      d: description,
      sy: z.array(system).min(1).max(2),
      wide: z.boolean().optional(),
      img: z.string().regex(/^[\w-]+\.(?:jpg|png|webp)$/i).optional(),
      draw: z.enum(["exposure", "zoom", "display", "record", "remote", "modular", "power"]).optional(),
      p: z.array(description).max(20).optional(),
    })).max(25),
  })).max(15).optional(),
  faq: z.array(z.object({ question: title, answer: description })).max(35).optional(),
  liveSchedule: z
    .array(
      z.object({
        start: z.iso.datetime({ offset: true }),
        mins: z.number().int().min(1).max(1440),
        type: z.string().trim().min(1).max(80),
        title: z.string().trim().min(1).max(160),
        where: z.string().trim().max(150),
        sys: z.enum(["nir", "wl"]),
        stream: z
          .string()
          .refine(
            (value) =>
              !value ||
              (value.startsWith("https://") && isSafePublicUrl(value)),
          ),
        recording: z.union([
          z.literal(""),
          z.enum(Object.keys(defaults.videoSlots)),
        ]),
      }),
    )
    .max(100),
});

export function editableLnmProduct(content: Record<string, unknown>) {
  const landing = lnmLandingSchema.safeParse(content.lnmLanding).data;
  return {
    ...content,
    lnmLanding: {
      copy: { ...defaults.copy, ...landing?.copy },
      videoSlots: { ...defaults.videoSlots, ...landing?.videoSlots },
      featureReel: landing?.featureReel ?? defaults.featureReel,
      procedures: landing?.procedures ?? defaults.procedures,
      featureGroups: landing?.featureGroups ?? defaults.featureGroups,
      faq: landing?.faq ?? defaults.faq,
      liveSchedule: landing?.liveSchedule ?? defaults.liveSchedule,
    },
  };
}
