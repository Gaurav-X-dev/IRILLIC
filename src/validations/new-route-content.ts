import { z } from "zod";
import existingDefaults from "@/db/new-route-defaults.json";
import educationDefaults from "@/db/education-route-defaults.json";
import qrChatDefaults from "@/db/qr-chat-defaults.json";
import { isSafePublicUrl } from "@/lib/safe-url";
import { qrChatContentSchema } from "./qr-chat.validation";

export const routeDefaults = {
  ...existingDefaults,
  ...educationDefaults,
  ...qrChatDefaults,
};
const defaults = routeDefaults;
export type NewRouteSlug = keyof typeof defaults;

const shortText = z.string().trim().min(1).max(255);
const copyText = z
  .string()
  .max(6000)
  .refine((value) => value.trim().length > 0, "Enter text");
const href = z
  .string()
  .trim()
  .max(1500)
  .refine(
    (value) => !value.includes("\\") && isSafePublicUrl(value),
    "Enter a valid page path or link",
  );
const webAsset = href.refine(
  (value) => value.startsWith("/") || /^https?:\/\//i.test(value),
  "Choose an image or enter its HTTP(S) address",
);
const links = z.array(z.strictObject({ label: shortText, href })).max(20);
const optionalText = z.string().trim().max(6000);
const youtubeId = z
  .string()
  .regex(/^[A-Za-z0-9_-]{11}$/, "Enter the 11-character YouTube video ID");
const httpsUrl = href.refine(
  (value) => /^https:\/\//i.test(value),
  "Enter a full HTTPS address",
);
const optionalImage = z.union([webAsset, z.literal("")]);
const vimeoId = z
  .string()
  .regex(/^\d{1,12}$/, "Enter a numeric Vimeo video ID");
export const companyFilmSchema = z.strictObject({
  label: copyText,
  title: copyText,
  text: copyText,
  text2: copyText,
  text3: copyText,
  text4: copyText,
  text5: copyText,
  image: webAsset,
  vimeoId,
  video: optionalImage.default(""),
});
const educationVideos = z
  .array(
    z.strictObject({
      yt: youtubeId,
      title: shortText,
      meta: optionalText,
      restricted: z.boolean(),
      light: z.boolean(),
    }),
  )
  .max(40);
const uniqueOptions = z
  .array(shortText)
  .min(1)
  .max(40)
  .refine(
    (items) => new Set(items).size === items.length,
    "Each option must be unique",
  );
const listSchemas = {
  expertVideos: z
    .array(
      z
        .strictObject({
          yt: z.union([youtubeId, z.literal("")]),
          li: z.union([httpsUrl, z.literal("")]),
          org: optionalText,
          restricted: z.boolean(),
          series: z.enum([
            "spotlight",
            "webinar",
            "btp",
            "speaks",
            "workshop",
            "linkedin",
          ]),
          title: shortText,
          who: z
            .array(z.strictObject({ name: shortText, role: optionalText }))
            .max(20),
          date: z.iso.date(),
          len: z.number().int().min(0).max(86400),
          topics: z
            .array(
              z.enum([
                "breast",
                "thyroid",
                "headneck",
                "slnb",
                "reconstruction",
                "lymphedema",
              ]),
            )
            .max(6),
        })
        .refine(
          (item) => Boolean(item.yt || item.li),
          "Enter a YouTube ID or an HTTPS video link",
        ),
    )
    .min(1)
    .max(200),
  testVideos: educationVideos,
  methodsVideos: educationVideos,
  irillicVideos: educationVideos,
  accessRoles: uniqueOptions,
  accessSystems: uniqueOptions,
  galleryItems: z
    .array(
      z.strictObject({
        cat: z.enum(["screening", "clinic", "inclinic"]),
        caption: shortText,
        place: optionalText,
        date: optionalText,
        image: optionalImage,
        imageAlt: optionalText,
      }),
    )
    .max(100),
  clinicStories: z
    .array(
      z.strictObject({
        name: shortText,
        meta: optionalText,
        quote: copyText,
        photo: optionalImage,
      }),
    )
    .max(100),
  reasons: z
    .array(
      z.strictObject({
        title: shortText,
        text: copyText,
        icon: z.enum(["Eye", "Monitor", "Globe", "GraduationCap"]),
      }),
    )
    .max(30),
  teams: z
    .array(
      z.strictObject({
        key: shortText,
        option: shortText,
        text: copyText,
        icon: z.enum([
          "TrendingUp",
          "FlaskConical",
          "Cpu",
          "Settings",
          "ShoppingCart",
          "Wrench",
        ]),
      }),
    )
    .min(1)
    .max(30)
    .refine(
      (items) => new Set(items.map((item) => item.key)).size === items.length,
      "Team names must be unique",
    ),
  experience: z
    .array(shortText)
    .max(30)
    .refine(
      (items) => new Set(items).size === items.length,
      "Experience options must be unique",
    ),
  stories: z
    .array(
      z.strictObject({
        type: z.enum(["news", "mile"]),
        when: shortText,
        title: shortText,
        text: copyText,
        outlet: optionalText,
        icon: z.enum(["grow", "badge", "link", "eye", "spark"]),
        links,
      }),
    )
    .max(150),
  events: z
    .array(
      z.strictObject({
        year: z.number().int().min(1900).max(2100),
        mon: z.string().trim().max(30),
        name: shortText,
        full: optionalText,
        where: optionalText,
        text: optionalText,
        tags: z.array(shortText).max(20),
        linkedInUrl: z.union([href, z.literal("")]),
      }),
    )
    .max(150),
};

type ContentFor<Slug extends NewRouteSlug> = (typeof defaults)[Slug]["content"];
export type NewRouteContent<Slug extends NewRouteSlug> = {
  [Key in keyof ContentFor<Slug>]: Key extends keyof typeof listSchemas
    ? z.infer<(typeof listSchemas)[Key]>
    : ContentFor<Slug>[Key];
};

export function isNewRouteSlug(slug: string): slug is NewRouteSlug {
  return Object.hasOwn(defaults, slug);
}

const schemas = Object.fromEntries(
  Object.entries(defaults).map(([slug, page]) => [
    slug,
    slug === "qr-chat"
      ? qrChatContentSchema
      : z.strictObject(
          Object.fromEntries(
            Object.entries(page.content).map(([section, value]) => {
              if (slug === "careers" && section === "film")
                return [section, companyFilmSchema];
              if (Object.hasOwn(listSchemas, section))
                return [
                  section,
                  listSchemas[section as keyof typeof listSchemas],
                ];
              return [
                section,
                z.strictObject(
                  Object.fromEntries(
                    Object.keys(value).map((field) => [
                      field,
                      slug === "careers" &&
                      section === "hero" &&
                      field === "openingsUrl"
                        ? httpsUrl.default(
                            defaults.careers.content.hero.openingsUrl,
                          )
                        : /^href\d*$/.test(field)
                          ? href
                          : /^image\d*$/.test(field)
                            ? webAsset
                            : field === "video"
                              ? slug === "careers"
                                ? optionalImage.default("")
                                : webAsset
                              : field === "yt"
                                ? youtubeId
                                : field === "portalUrl"
                                  ? z.union([httpsUrl, z.literal("")])
                                  : field === "vimeoId"
                                    ? vimeoId
                                    : copyText,
                    ]),
                  ),
                ),
              ];
            }),
          ),
        ),
  ]),
);

export function parseNewRouteContent<Slug extends NewRouteSlug>(
  slug: Slug,
  content: unknown,
): NewRouteContent<Slug> {
  return schemas[slug].parse(content) as NewRouteContent<Slug>;
}
