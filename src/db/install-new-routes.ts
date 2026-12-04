import { and, eq, sql } from "drizzle-orm";
import type { Database } from "@/db";
import {
  EXTERNAL,
  FOOTER_COLUMNS,
  LEGAL_LINKS,
  SEARCH_INDEX,
} from "@/config/navigation";
import { assemblePageContent } from "@/lib/page-sections";
import { siteChromeContentSchema } from "@/validations/public-content.validation";
import {
  isNewRouteSlug,
  parseNewRouteContent,
} from "@/validations/new-route-content";
import defaults from "./new-route-defaults.json";
import { contentEntries, pageSections } from "./schema";

export async function installNewRoutes(db: Database) {
  await db.transaction(async (tx) => {
    for (const [slug, page] of Object.entries(defaults)) {
      if (!isNewRouteSlug(slug)) continue;
      parseNewRouteContent(slug, page.content);
      await tx
        .insert(contentEntries)
        .values({
          ...page,
          type: "page",
          slug,
          status: "published",
          publishedAt: new Date(),
        })
        .onConflictDoNothing({
          target: [contentEntries.type, contentEntries.slug],
        });
      const [entry] = await tx
        .select()
        .from(contentEntries)
        .where(
          and(eq(contentEntries.type, "page"), eq(contentEntries.slug, slug)),
        )
        .for("update");
      for (const [sortOrder, [sectionKey, initialData]] of Object.entries(
        page.content,
      ).entries()) {
        await tx
          .insert(pageSections)
          .values({
            pageId: entry.id,
            sectionKey,
            sortOrder,
            label: sectionKey
              .replace(/([a-z])([A-Z])/g, "$1 $2")
              .replace(/^./, (letter) => letter.toUpperCase()),
            data: entry.content[sectionKey] ?? initialData,
          })
          .onConflictDoNothing({
            target: [pageSections.pageId, pageSections.sectionKey],
          });
        if (!Array.isArray(initialData)) {
          await tx
            .update(pageSections)
            .set({
              data: sql`${JSON.stringify(initialData)}::jsonb || ${pageSections.data}`,
              updatedAt: new Date(),
            })
            .where(
              and(
                eq(pageSections.pageId, entry.id),
                eq(pageSections.sectionKey, sectionKey),
                sql`jsonb_typeof(${pageSections.data}) = 'object'`,
                sql`not (${pageSections.data} ?& array(select jsonb_array_elements_text(${JSON.stringify(Object.keys(initialData))}::jsonb)))`,
              ),
            );
        }
      }
      const installed = await tx
        .select()
        .from(pageSections)
        .where(eq(pageSections.pageId, entry.id));
      const content = assemblePageContent(installed);
      parseNewRouteContent(slug, content);
      await tx
        .update(contentEntries)
        .set({ content, updatedAt: new Date() })
        .where(
          and(
            eq(contentEntries.id, entry.id),
            sql`${contentEntries.content} is distinct from ${JSON.stringify(content)}::jsonb`,
          ),
        );
    }

    const [entry] = await tx
      .select()
      .from(contentEntries)
      .where(
        and(
          eq(contentEntries.type, "page"),
          eq(contentEntries.slug, "site-chrome"),
        ),
      )
      .for("update");
    if (!entry) return;
    const sections = await tx
      .select()
      .from(pageSections)
      .where(eq(pageSections.pageId, entry.id))
      .for("update");
    const current = sections.length
      ? assemblePageContent(sections)
      : entry.content;
    const chrome = siteChromeContentSchema.parse(current);
    const careersLink = <
      T extends { label: string; href: string; external?: boolean },
    >(
      link: T,
    ) =>
      link.label === "Careers" && link.href === EXTERNAL.careers
        ? { ...link, href: "/careers", external: false }
        : link;
    const updates = {
      megaMenu: chrome.megaMenu.map((menu) => ({
        ...menu,
        cta:
          menu.key === "media" && menu.cta.href === "/#media"
            ? { ...menu.cta, href: "/news-events" }
            : menu.cta,
        columns: menu.columns.map((column) => ({
          ...column,
          links: column.links.map(careersLink),
        })),
        match: [
          ...new Set([
            ...menu.match,
            ...(menu.key === "media"
              ? ["/news-events"]
              : menu.columns.some((column) =>
                    column.links.some(
                      (link) => careersLink(link).href === "/careers",
                    ),
                  )
                ? ["/careers"]
                : []),
          ]),
        ],
      })),
      footerColumns: (() => {
        const retiredFooterLinks = new Set([
          "all systems",
          "sustainability & esg",
          "clinical resources",
        ]);
        const mapped = chrome.footerColumns.map((column) => ({
          ...column,
          links: column.links
            .map(careersLink)
            .filter(
              (link) => !retiredFooterLinks.has(link.label.trim().toLowerCase()),
            ),
        }));
        const followUs = FOOTER_COLUMNS.find(
          (column) => column.title.toLowerCase() === "follow us",
        );
        if (
          followUs &&
          !mapped.some((column) => column.title.toLowerCase() === "follow us")
        ) {
          mapped.push(followUs);
        }
        return mapped;
      })(),
      legalLinks: chrome.legalLinks.map((link) =>
        link.href === "#"
          ? {
              ...link,
              href:
                LEGAL_LINKS.find((item) => item.label === link.label)?.href ??
                link.href,
            }
          : link,
      ),
      searchIndex: [
        ...chrome.searchIndex,
        ...SEARCH_INDEX.filter(
          (item) =>
            (item.href === "/careers" || item.href === "/news-events") &&
            !chrome.searchIndex.some((existing) => existing.href === item.href),
        ),
      ],
    };
    const updated = { ...current, ...updates };
    siteChromeContentSchema.parse(updated);
    if (!sections.length) {
      await tx
        .insert(pageSections)
        .values(
          Object.entries(updated).map(([sectionKey, data], sortOrder) => ({
            pageId: entry.id,
            sectionKey,
            label: sectionKey,
            data,
            sortOrder,
          })),
        )
        .onConflictDoNothing({
          target: [pageSections.pageId, pageSections.sectionKey],
        });
    }
    for (const section of sections) {
      if (Object.hasOwn(updates, section.sectionKey)) {
        await tx
          .update(pageSections)
          .set({
            data: updates[section.sectionKey as keyof typeof updates],
            updatedAt: new Date(),
          })
          .where(eq(pageSections.id, section.id));
      }
    }
    await tx
      .update(contentEntries)
      .set({ content: updated, updatedAt: new Date() })
      .where(eq(contentEntries.id, entry.id));
  });
}
