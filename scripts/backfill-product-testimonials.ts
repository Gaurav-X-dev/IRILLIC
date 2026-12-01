import { and, eq } from "drizzle-orm";
import { db, pool } from "../src/db";
import { contentEntries, pageSections } from "../src/db/schema";
import { HOME_CONTENT } from "../src/db/seed-data";

function labelFor(sectionKey: string) {
  if (sectionKey === "testimonials") return "Testimonials";
  return sectionKey
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (letter) => letter.toUpperCase());
}

function normalizeTestimonials(value: unknown) {
  const current =
    value && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : HOME_CONTENT.testimonials;
  const currentItems = Array.isArray(current.items) ? current.items : [];
  return {
    ...current,
    autoPlay: typeof current.autoPlay === "boolean" ? current.autoPlay : true,
    intervalSeconds:
      typeof current.intervalSeconds === "number" ? current.intervalSeconds : 6,
    items: currentItems.map((item) =>
      item && typeof item === "object" && !Array.isArray(item)
        ? {
            ...item,
            linkedInUrl:
              typeof (item as Record<string, unknown>).linkedInUrl === "string"
                ? (item as Record<string, unknown>).linkedInUrl
                : "",
            isActive:
              typeof (item as Record<string, unknown>).isActive === "boolean"
                ? (item as Record<string, unknown>).isActive
                : true,
          }
        : item,
    ),
  };
}

async function main() {
  try {
    await db.transaction(async (tx) => {
      const [homePage] = await tx
        .select({ id: contentEntries.id, content: contentEntries.content })
        .from(contentEntries)
        .where(
          and(eq(contentEntries.type, "page"), eq(contentEntries.slug, "home")),
        )
        .limit(1);
      const [productsPage] = await tx
        .select({ id: contentEntries.id })
        .from(contentEntries)
        .where(
          and(
            eq(contentEntries.type, "page"),
            eq(contentEntries.slug, "products"),
          ),
        )
        .limit(1);

      if (!homePage) throw new Error("The Home page was not found.");

      const homeSections = await tx
        .select()
        .from(pageSections)
        .where(eq(pageSections.pageId, homePage.id));
      const existingHomeTestimonials = homeSections.find(
        (section) => section.sectionKey === "testimonials",
      );

      const [existingProductTestimonials] = productsPage
        ? await tx
            .select()
            .from(pageSections)
            .where(
              and(
                eq(pageSections.pageId, productsPage.id),
                eq(pageSections.sectionKey, "testimonials"),
              ),
            )
            .limit(1)
        : [];

      // Prefer anything already edited on Home, then the live Products data,
      // and use the seed only for an installation that has neither.
      const testimonialData = normalizeTestimonials(
        existingHomeTestimonials?.data ??
          existingProductTestimonials?.data ??
          HOME_CONTENT.testimonials,
      );

      if (!homeSections.length) {
        for (const [sortOrder, [sectionKey, data]] of Object.entries({
          ...homePage.content,
          testimonials: testimonialData,
        }).entries()) {
          await tx
            .insert(pageSections)
            .values({
              pageId: homePage.id,
              sectionKey,
              label: labelFor(sectionKey),
              data,
              sortOrder,
              isEnabled: true,
            })
            .onConflictDoNothing({
              target: [pageSections.pageId, pageSections.sectionKey],
            });
        }
      } else if (existingHomeTestimonials) {
        await tx
          .update(pageSections)
          .set({
            label: "Testimonials",
            data: testimonialData,
            isEnabled: true,
            updatedAt: new Date(),
          })
          .where(eq(pageSections.id, existingHomeTestimonials.id));
      } else {
        const nextOrder =
          Math.max(...homeSections.map((section) => section.sortOrder), -1) + 1;
        await tx.insert(pageSections).values({
          pageId: homePage.id,
          sectionKey: "testimonials",
          label: "Testimonials",
          data: testimonialData,
          sortOrder: nextOrder,
          isEnabled: true,
        });
      }

      // Only remove the old placement after the Home copy exists in the same
      // transaction, so a failure cannot leave the content in neither page.
      if (existingProductTestimonials)
        await tx
          .delete(pageSections)
          .where(eq(pageSections.id, existingProductTestimonials.id));
    });

    console.log(
      "Testimonials moved to the Home page. Existing content and settings were preserved.",
    );
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
