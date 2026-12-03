import { z } from "zod";
import defaults from "@/db/new-route-defaults.json";
import { isSafePublicUrl } from "@/lib/safe-url";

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
const listSchemas = {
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
    z.strictObject(
      Object.fromEntries(
        Object.entries(page.content).map(([section, value]) => {
          if (Object.hasOwn(listSchemas, section))
            return [section, listSchemas[section as keyof typeof listSchemas]];
          return [
            section,
            z.strictObject(
              Object.fromEntries(
                Object.keys(value).map((field) => [
                  field,
                  /^href\d*$/.test(field)
                    ? href
                    : /^image\d*$/.test(field)
                      ? webAsset
                      : field === "video"
                        ? z.union([webAsset, z.literal("")]).default("")
                        : field === "vimeoId"
                          ? z
                              .string()
                              .regex(
                                /^\d{1,12}$/,
                                "Enter a numeric Vimeo video ID",
                              )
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
