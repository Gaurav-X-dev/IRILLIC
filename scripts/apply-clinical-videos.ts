import { stat } from "node:fs/promises";
import path from "node:path";
import { and, eq, inArray, sql } from "drizzle-orm";
import { db, pool } from "../src/db";
import { contentEntries, mediaAssets } from "../src/db/schema";
import { clinicalVideosSchema } from "../src/validations/public-content.validation";

const specialties = {
  oncology: [
    { file: "nm-slnb-breast.mp4", title: "Breast sentinel lymph node biopsy" },
    { file: "nm-slnb-breast-case.mp4", title: "Breast sentinel lymph node biopsy case" },
    { file: "nm-slnb-endometrium.mp4", title: "Endometrial sentinel lymph node biopsy" },
    { file: "nm-slnb-head-neck.mp4", title: "Head and neck sentinel lymph node biopsy" },
    { file: "nm-slnb-penile.mp4", title: "Penile sentinel lymph node biopsy" },
  ],
  gastro: [
    { file: "nm-colorectal.mp4", title: "Colorectal surgery" },
    {
      file: "lnm-cholecystectomy-multiview.mp4",
      title: "Laparoscopic cholecystectomy — Multi View",
      previous: "/lnm-landing/assets/lnm-multiview.mp4",
    },
    {
      file: "lnm-intelliquant-perfusion.mp4",
      title: "IntelliQuant — quantitative perfusion assessment",
      previous: "/lnm-landing/assets/feat-intelliquant.mp4",
    },
  ],
};

async function main() {
  const apply = process.argv.includes("--apply");
  const files = Object.values(specialties).flat().map(({ file }) => file);
  const assets = await db.select({
    name: mediaAssets.name,
    url: mediaAssets.url,
  }).from(mediaAssets).where(and(
    eq(mediaAssets.mimeType, "video/mp4"),
    inArray(sql<string>`lower(${mediaAssets.name})`, files),
  ));
  const urls = new Map<string, string>();
  for (const file of files) {
    const matches = assets.filter(({ name }) => name.toLowerCase() === file);
    if (matches.length !== 1) {
      console.error(`${file}: ${matches.length ? "multiple matches" : "missing from Media Library"}`);
      continue;
    }
    const { url } = matches[0];
    const localFile = /^\/uploads\/[\w-]+\/[\w.-]+\.mp4$/i.test(url)
      ? await stat(path.join("public", url.slice(1))).catch(() => null)
      : null;
    if (!localFile?.isFile() || localFile.size === 0) {
      console.error(`${file}: Media Library record has no readable local MP4`);
      continue;
    }
    urls.set(file, url);
    console.log(`${file} -> ${url}`);
  }
  if (urls.size !== files.length) {
    throw new Error("Resolve the missing or ambiguous Media Library files before applying.");
  }

  await db.transaction(async (tx) => {
    for (const [slug, videos] of Object.entries(specialties)) {
      const [entry] = await tx.select().from(contentEntries).where(and(
        eq(contentEntries.type, "application"),
        eq(contentEntries.slug, slug),
      )).for("update");
      if (!entry || entry.status !== "published") {
        throw new Error(`Published clinical application missing: ${slug}`);
      }
      const existing = clinicalVideosSchema.parse(entry.content.clinicalVideos);
      const requested = videos.map((video) => ({
        title: video.title,
        video: urls.get(video.file)!,
      }));
      const suppliedUrls = new Set(requested.map(({ video }) => video));
      const previousUrls = new Set(videos.flatMap((video) =>
        "previous" in video ? [video.previous] : [],
      ));
      const updated = clinicalVideosSchema.parse([
        ...requested,
        ...existing.filter(({ video }) => !suppliedUrls.has(video) && !previousUrls.has(video)),
      ]);
      console.log(`${slug}: ${requested.length} requested MP4s, ${updated.length} total`);
      if (!apply || JSON.stringify(updated) === JSON.stringify(existing)) continue;
      await tx.update(contentEntries).set({
        content: sql`jsonb_set(${contentEntries.content}, '{clinicalVideos}', ${JSON.stringify(updated)}::jsonb)`,
        updatedAt: new Date(),
      }).where(eq(contentEntries.id, entry.id));
    }
  });
  console.log(apply ? "Clinical videos applied." : "Preview complete. No CMS changes made.");
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : "Clinical video update failed.");
    process.exitCode = 1;
  })
  .finally(() => pool.end());
