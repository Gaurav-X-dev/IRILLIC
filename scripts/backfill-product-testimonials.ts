import { and, eq } from "drizzle-orm";
import { db, pool } from "../src/db";
import { contentEntries, pageSections } from "../src/db/schema";
import { PRODUCTS_PAGE_CONTENT } from "../src/db/seed-data";

async function main() {
  try {
    const [productsPage] = await db
      .select({ id: contentEntries.id, content: contentEntries.content })
      .from(contentEntries)
      .where(
        and(
          eq(contentEntries.type, "page"),
          eq(contentEntries.slug, "products"),
        ),
      )
      .limit(1);

    if (!productsPage) throw new Error("The Products page was not found.");

    const existingSections = await db
      .select({ id: pageSections.id })
      .from(pageSections)
      .where(eq(pageSections.pageId, productsPage.id));

    // Some older installations still store a page as one JSON document. If
    // this is the first structured section, migrate every existing top-level
    // field too; inserting only testimonials would otherwise hide the rest of
    // the page when the CMS starts assembling it from page_sections.
    const sections = existingSections.length
      ? [["testimonials", PRODUCTS_PAGE_CONTENT.testimonials] as const]
      : Object.entries({
          ...productsPage.content,
          testimonials: PRODUCTS_PAGE_CONTENT.testimonials,
        });

    for (const [sectionKey, data] of sections) {
      await db
        .insert(pageSections)
        .values({
          pageId: productsPage.id,
          sectionKey,
          label:
            sectionKey === "testimonials"
              ? "Product testimonials"
              : sectionKey
                  .replace(/([a-z])([A-Z])/g, "$1 $2")
                  .replace(/^./, (letter) => letter.toUpperCase()),
          data,
          sortOrder:
            sectionKey === "testimonials"
              ? 4
              : Object.keys(productsPage.content).indexOf(sectionKey),
          isEnabled: true,
        })
        .onConflictDoNothing({
          target: [pageSections.pageId, pageSections.sectionKey],
        });
    }

    const [testimonialSection] = await db
      .select({ id: pageSections.id, data: pageSections.data })
      .from(pageSections)
      .where(
        and(
          eq(pageSections.pageId, productsPage.id),
          eq(pageSections.sectionKey, "testimonials"),
        ),
      )
      .limit(1);

    if (
      testimonialSection?.data &&
      typeof testimonialSection.data === "object" &&
      !Array.isArray(testimonialSection.data)
    ) {
      const current = testimonialSection.data as Record<string, unknown>;
      const currentItems = Array.isArray(current.items) ? current.items : [];
      await db
        .update(pageSections)
        .set({
          data: {
            ...current,
            autoPlay:
              typeof current.autoPlay === "boolean" ? current.autoPlay : true,
            intervalSeconds:
              typeof current.intervalSeconds === "number"
                ? current.intervalSeconds
                : 6,
            items: currentItems.map((item) =>
              item && typeof item === "object" && !Array.isArray(item)
                ? {
                    ...item,
                    isActive:
                      typeof (item as Record<string, unknown>).isActive ===
                      "boolean"
                        ? (item as Record<string, unknown>).isActive
                        : true,
                  }
                : item,
            ),
          },
          updatedAt: new Date(),
        })
        .where(eq(pageSections.id, testimonialSection.id));
    }

    console.log(
      "Products testimonials section is ready. Existing admin edits were preserved.",
    );
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
