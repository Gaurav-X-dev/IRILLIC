import { and, eq, sql } from "drizzle-orm";
import { db, pool } from "../src/db";
import { contentEntries, pageSections, siteSettings } from "../src/db/schema";

const seo = {
  title: "Indocyanine green Fluorescence Imaging | Irillic",
  description:
    "Indocyanine green fluorescence imaging enhances visibility during surgery. Find out how this technology improves patient outcomes now.",
};
const testimonialHeading = "The Impact We Create — Customer Testimonials";
const recipient = "twinkle.pandey@motherson.com";
const gastroVideos = [
  {
    title: "Laparoscopic cholecystectomy — Multi View",
    video: "/lnm-landing/assets/lnm-multiview.mp4",
  },
  {
    title: "IntelliQuant — quantitative perfusion assessment",
    video: "/lnm-landing/assets/feat-intelliquant.mp4",
  },
];

async function main() {
  const apply = process.argv.includes("--apply");
  await db.transaction(async (tx) => {
    const [home] = await tx
      .select()
      .from(contentEntries)
      .where(
        and(eq(contentEntries.type, "page"), eq(contentEntries.slug, "home")),
      )
      .for("update");
    if (!home) throw new Error("Home CMS entry is missing.");

    const [testimonials] = await tx
      .select()
      .from(pageSections)
      .where(
        and(
          eq(pageSections.pageId, home.id),
          eq(pageSections.sectionKey, "testimonials"),
        ),
      )
      .for("update");
    const [gastro] = await tx
      .select()
      .from(contentEntries)
      .where(
        and(
          eq(contentEntries.type, "application"),
          eq(contentEntries.slug, "gastro"),
        ),
      )
      .for("update");

    const homeTestimonials = home.content.testimonials;
    const hasTestimonials = (
      value: unknown,
    ): value is Record<string, unknown> =>
      Boolean(value && typeof value === "object" && !Array.isArray(value));
    const existing = gastro?.content.clinicalVideos;
    const baseVideos = Array.isArray(existing) ? existing : [];
    const videosToAdd = gastroVideos.filter(
      ({ video }) => !baseVideos.some((item) => item?.video === video),
    );

    console.log(
      `${apply ? "Apply" : "Preview"} homepage SEO and Careers recipient ${recipient}.`,
    );
    console.log(
      testimonials || hasTestimonials(homeTestimonials)
        ? "Update testimonial heading and preserve the existing items."
        : "Home testimonial section missing. Skipping heading.",
    );
    console.log(
      gastro
        ? `Append ${videosToAdd.length} supplied Gastrointestinal videos.`
        : "Gastrointestinal CMS entry missing. Skipping videos.",
    );
    if (!apply) return;

    await tx
      .update(contentEntries)
      .set({
        seo: { ...home.seo, ...seo },
        content: hasTestimonials(homeTestimonials)
          ? {
              ...home.content,
              testimonials: { ...homeTestimonials, title: testimonialHeading },
            }
          : home.content,
        updatedAt: new Date(),
      })
      .where(eq(contentEntries.id, home.id));
    if (testimonials && hasTestimonials(testimonials.data))
      await tx
        .update(pageSections)
        .set({
          data: { ...testimonials.data, title: testimonialHeading },
          updatedAt: new Date(),
        })
        .where(eq(pageSections.id, testimonials.id));

    const setting = {
      key: "smtp.careersApplicationEmail",
      group: "smtp",
      value: recipient,
    };
    await tx
      .insert(siteSettings)
      .values(setting)
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { value: recipient, updatedAt: new Date() },
      });

    if (gastro && videosToAdd.length)
      await tx
        .update(contentEntries)
        .set({
          content: sql`jsonb_set(${contentEntries.content}, '{clinicalVideos}', ${JSON.stringify([...baseVideos, ...videosToAdd])}::jsonb)`,
          updatedAt: new Date(),
        })
        .where(eq(contentEntries.id, gastro.id));
  });
}

main()
  .catch((error: unknown) => {
    console.error(
      error instanceof Error ? error.message : "CMS update failed.",
    );
    process.exitCode = 1;
  })
  .finally(() => pool.end());
