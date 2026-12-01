import { and, eq } from "drizzle-orm";
import { db, pool } from "../src/db";
import { contentEntries, pageSections } from "../src/db/schema";
import { ABOUT_CONTENT } from "../src/db/seed-data";

async function main() {
  try {
    const [aboutPage] = await db
      .select({ id: contentEntries.id })
      .from(contentEntries)
      .where(
        and(
          eq(contentEntries.type, "page"),
          eq(contentEntries.slug, "about-us"),
        ),
      )
      .limit(1);
    if (!aboutPage) throw new Error("The About Us page was not found.");

    const [heroSection] = await db
      .select()
      .from(pageSections)
      .where(
        and(
          eq(pageSections.pageId, aboutPage.id),
          eq(pageSections.sectionKey, "hero"),
        ),
      )
      .limit(1);

    if (heroSection) {
      const current =
        heroSection.data &&
        typeof heroSection.data === "object" &&
        !Array.isArray(heroSection.data)
          ? (heroSection.data as Record<string, unknown>)
          : {};
      await db
        .update(pageSections)
        .set({
          data: {
            ...current,
            image:
              typeof current.image === "string"
                ? current.image
                : ABOUT_CONTENT.hero.image,
            imageAlt:
              typeof current.imageAlt === "string"
                ? current.imageAlt
                : ABOUT_CONTENT.hero.imageAlt,
            video: typeof current.video === "string" ? current.video : "",
          },
          updatedAt: new Date(),
        })
        .where(eq(pageSections.id, heroSection.id));
    } else {
      await db.insert(pageSections).values({
        pageId: aboutPage.id,
        sectionKey: "hero",
        label: "Hero",
        data: ABOUT_CONTENT.hero,
        sortOrder: 0,
        isEnabled: true,
      });
    }

    // A short-lived local draft put these media fields on Our Story. Keep
    // that section's original text/timeline shape and remove only those keys.
    const [storySection] = await db
      .select()
      .from(pageSections)
      .where(
        and(
          eq(pageSections.pageId, aboutPage.id),
          eq(pageSections.sectionKey, "story"),
        ),
      )
      .limit(1);
    if (
      storySection?.data &&
      typeof storySection.data === "object" &&
      !Array.isArray(storySection.data)
    ) {
      const originalStory = {
        ...(storySection.data as Record<string, unknown>),
      };
      delete originalStory.image;
      delete originalStory.imageAlt;
      delete originalStory.video;
      await db
        .update(pageSections)
        .set({ data: originalStory, updatedAt: new Date() })
        .where(eq(pageSections.id, storySection.id));
    }

    const [leadersSection] = await db
      .select()
      .from(pageSections)
      .where(
        and(
          eq(pageSections.pageId, aboutPage.id),
          eq(pageSections.sectionKey, "leaders"),
        ),
      )
      .limit(1);
    if (leadersSection && Array.isArray(leadersSection.data)) {
      await db
        .update(pageSections)
        .set({
          data: leadersSection.data.map((leader) => {
            if (!leader || typeof leader !== "object" || Array.isArray(leader))
              return leader;
            const current = leader as Record<string, unknown>;
            return {
              ...current,
              name: typeof current.name === "string" ? current.name : "",
              description:
                typeof current.description === "string"
                  ? current.description
                  : typeof current.focusLine === "string"
                    ? current.focusLine
                    : "",
              linkedInUrl:
                typeof current.linkedInUrl === "string"
                  ? current.linkedInUrl
                  : "",
              image: typeof current.image === "string" ? current.image : "",
              alt: typeof current.alt === "string" ? current.alt : "",
            };
          }),
          updatedAt: new Date(),
        })
        .where(eq(pageSections.id, leadersSection.id));
    }

    console.log(
      "About hero media and simplified leadership fields are ready. Existing content was preserved.",
    );
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
