import "server-only";
import { notFound } from "next/navigation";
import { getBranding } from "@/lib/branding";
import { cmsMetadata } from "@/lib/cms-metadata";
import { getPublishedEntry } from "@/services/cms.service";
import {
  parseNewRouteContent,
  type NewRouteSlug,
} from "@/validations/new-route-content";

async function getNewRouteEntry(slug: NewRouteSlug) {
  const entry = await getPublishedEntry("page", slug);
  if (!entry) notFound();
  return entry;
}

export async function getNewRouteContent<Slug extends NewRouteSlug>(
  slug: Slug,
) {
  return parseNewRouteContent(slug, (await getNewRouteEntry(slug)).content);
}

export async function getNewRouteMetadata(slug: NewRouteSlug) {
  const [entry, branding] = await Promise.all([
    getNewRouteEntry(slug),
    getBranding(),
  ]);
  const metadata = cmsMetadata(entry);
  if (
    typeof metadata.title === "string" &&
    metadata.title.endsWith(` | ${branding.siteName}`)
  ) {
    metadata.title = { absolute: metadata.title };
  }
  return metadata;
}
