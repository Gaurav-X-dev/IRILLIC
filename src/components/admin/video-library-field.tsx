"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  aboutHeroVideoHint,
  aboutHeroVideoSource,
} from "@/lib/about-hero-video";

type VideoLibraryPage = {
  data: Array<{ id: string; name: string; url: string; folder: string }>;
  folders: string[];
  pagination: { page: number; hasPrevious: boolean; hasNext: boolean };
};

const control =
  "h-9 rounded-lg bg-ad-surface px-2 text-xs outline-none ring-1 ring-ad-line focus:ring-ad-accent";

export function VideoLibraryField({
  title,
  value,
  onChange,
  allowYouTube = false,
}: {
  title: string;
  value: string;
  onChange: (next: string) => void;
  allowYouTube?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [folder, setFolder] = useState("");
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const [result, setResult] = useState<{
    key: string;
    library?: VideoLibraryPage;
  }>();
  const query = new URLSearchParams({
    kind: "video",
    page: String(page),
    limit: "30",
  });
  if (folder) query.set("folder", folder);
  const endpoint = `/api/admin/media?${query}`;
  const key = `${endpoint}:${refresh}`;

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    fetch(endpoint, { signal: controller.signal, cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load video library");
        return response.json() as Promise<VideoLibraryPage>;
      })
      .then((library) => setResult({ key, library }))
      .catch(() => {
        if (!controller.signal.aborted) setResult({ key });
      });
    return () => controller.abort();
  }, [endpoint, key, open]);

  const current = result?.key === key ? result : undefined;
  const videos = current?.library?.data ?? [];
  const folders = result?.library?.folders ?? [];
  const pagination = current?.library?.pagination;
  const source = allowYouTube ? aboutHeroVideoSource(value) : undefined;
  return (
    <fieldset className="min-w-0 space-y-2">
      <legend className="mb-1.5 text-[11px] font-semibold text-ad-muted">
        {title}
      </legend>
      {source?.kind === "youtube" ? (
        <iframe
          src={source.src}
          title="YouTube video preview"
          allowFullScreen
          className="aspect-video w-56 max-w-full rounded-lg bg-slate-950"
        />
      ) : value && (!allowYouTube || source) ? (
        <video
          src={value}
          muted
          playsInline
          controls
          preload="metadata"
          className="max-h-32 w-56 max-w-full rounded-lg bg-slate-950"
        />
      ) : null}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={control}
          aria-expanded={open}
          onClick={() => {
            if (!open) setRefresh((n) => n + 1);
            setOpen(!open);
          }}
        >
          {open ? "Close video library" : "Choose video from Media Library"}
        </button>
        {value && (
          <button
            type="button"
            className={control}
            onClick={() => onChange("")}
          >
            Clear video
          </button>
        )}
      </div>
      {open && (
        <div className="grid gap-2 rounded-xl bg-ad-sunken p-3">
          <label className="grid gap-1 text-xs text-ad-muted">
            Video folder
            <select
              className={control}
              value={folder}
              onChange={(event) => {
                setFolder(event.target.value);
                setPage(1);
              }}
            >
              <option value="">All video folders</option>
              {folder && !folders.includes(folder) && (
                <option value={folder}>{folder}</option>
              )}
              {folders.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-xs text-ad-muted">
            Video
            <select
              className={control}
              disabled={!videos.length}
              value={videos.some((asset) => asset.url === value) ? value : ""}
              onChange={(event) => {
                if (event.target.value) onChange(event.target.value);
              }}
            >
              <option value="">
                {!current ? "Loading videos…" : "Select a video"}
              </option>
              {videos.map((asset) => (
                <option key={asset.id} value={asset.url}>
                  {folder ? asset.name : `${asset.folder} / ${asset.name}`}
                </option>
              ))}
            </select>
          </label>
          <p role="status" className="text-xs text-ad-muted">
            {!current
              ? "Loading Media Library…"
              : !current.library
                ? "Could not load videos. Try refreshing."
                : !videos.length
                  ? "No videos in this folder."
                  : `Page ${page}`}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {page > 1 && (
              <button
                type="button"
                className={control}
                onClick={() => setPage(page - 1)}
              >
                Previous
              </button>
            )}
            {pagination?.hasNext && (
              <button
                type="button"
                className={control}
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            )}
            <button
              type="button"
              className={control}
              onClick={() => {
                setPage(1);
                setRefresh((n) => n + 1);
              }}
            >
              Refresh videos
            </button>
            <Link
              href="/dashboard/media"
              target="_blank"
              rel="noopener"
              className="text-xs text-ad-accent underline"
            >
              Upload in Media Library
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
          </div>
        </div>
      )}
      <details className="text-xs text-ad-muted">
        <summary className="cursor-pointer">
          {allowYouTube ? "YouTube or uploaded video URL" : "Video URL"}
        </summary>
        <input
          aria-label={`${title} URL`}
          className={`mt-2 w-full ${control}`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={
            allowYouTube
              ? "https://www.youtube.com/watch?v=..."
              : "/uploads/videos/example.mp4"
          }
        />
        {allowYouTube && <p className="mt-2">{aboutHeroVideoHint}</p>}
      </details>
    </fieldset>
  );
}
