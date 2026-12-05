"use client";

import type { NewRouteContent } from "@/validations/new-route-content";

type PageCopy = NewRouteContent<"expert-talks">;

import { useEffect, useMemo, useRef, useState } from "react";

type SeriesKey =
  "spotlight" | "webinar" | "btp" | "speaks" | "workshop" | "linkedin";

type TopicKey =
  "breast" | "thyroid" | "headneck" | "slnb" | "reconstruction" | "lymphedema";

type VideoEntry = PageCopy["expertVideos"][number];

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = String(seconds % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getInitials(name: string): string {
  return (
    name
      .replace(/^(Prof\.|Dr\.)\s*/g, "")
      .replace(/^(Prof\.|Dr\.)\s*/g, "")
      .split(/\s+/)
      .filter((w) => /^[A-Z]/.test(w))
      .map((w) => w[0])
      .slice(0, 2)
      .join("") || "IR"
  );
}

function getVideoUrl(entry: VideoEntry): string {
  return entry.li
    ? entry.li
    : `https://www.youtube.com/watch?v=${encodeURIComponent(entry.yt ?? "")}`;
}

function getSpeakerNames(entry: VideoEntry): string {
  return entry.who.length
    ? entry.who.map((w) => w.name).join(" and ")
    : (entry.org ?? "");
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1a3.8 3.8 0 0 1 3.4-1.9c3.6 0 4.3 2.4 4.3 5.5zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6zM22.2 0H1.8A1.8 1.8 0 0 0 0 1.7v20.6A1.8 1.8 0 0 0 1.8 24h20.4a1.8 1.8 0 0 0 1.8-1.7V1.7A1.8 1.8 0 0 0 22.2 0z"
      />
    </svg>
  );
}

/**
 * Interactive video library, speaker directory, and modal player for /expert-talks.
 */
export function ExpertTalksView({ copy }: { copy: PageCopy }) {
  const [seriesFilter, setSeriesFilter] = useState<string>("all");
  const [topicFilter, setTopicFilter] = useState<string>("");
  const [speakerFilter, setSpeakerFilter] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [brokenThumbs, setBrokenThumbs] = useState<Set<string>>(
    () => new Set(),
  );
  const [activeVideo, setActiveVideo] = useState<{
    yt: string;
    title: string;
  } | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const libraryRef = useRef<HTMLDivElement>(null);

  const activeSeriesKeys = useMemo(
    () =>
      (Object.keys(copy.seriesLabels) as SeriesKey[]).filter((key) =>
        copy.expertVideos.some((entry) => entry.series === key),
      ),
    [copy.expertVideos, copy.seriesLabels],
  );

  const activeTopicKeys = useMemo(
    () =>
      (Object.keys(copy.topicLabels) as TopicKey[]).filter((key) =>
        copy.expertVideos.some((entry) => entry.topics.includes(key)),
      ),
    [copy.expertVideos, copy.topicLabels],
  );

  const speakers = useMemo(() => {
    const map = new Map<string, { role: string; count: number }>();
    copy.expertVideos.forEach((entry) => {
      entry.who.forEach(({ name, role }) => {
        const current = map.get(name) ?? { role, count: 0 };
        current.count += 1;
        if (!current.role && role) current.role = role;
        map.set(name, current);
      });
    });
    return Array.from(map.entries()).sort(
      (a, b) => b[1].count - a[1].count || a[0].localeCompare(b[0]),
    );
  }, [copy.expertVideos]);

  const featured = useMemo(
    () =>
      copy.expertVideos.find(
        (entry) => entry.yt === copy.featuredSettings.yt,
      ) ?? copy.expertVideos[0],
    [copy.expertVideos, copy.featuredSettings.yt],
  );

  const filteredVideos = useMemo(() => {
    const words = searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return copy.expertVideos
      .filter((entry) => {
        if (seriesFilter !== "all" && entry.series !== seriesFilter)
          return false;
        if (topicFilter && !entry.topics.includes(topicFilter as TopicKey))
          return false;
        if (speakerFilter && !entry.who.some((w) => w.name === speakerFilter))
          return false;
        if (words.length) {
          const haystack = [
            entry.title,
            entry.who.map((w) => `${w.name} ${w.role}`).join(" "),
            entry.org ?? "",
            entry.topics.map((t) => copy.topicLabels[t]).join(" "),
            copy.seriesLabels[entry.series],
          ]
            .join(" ")
            .toLowerCase();
          if (!words.every((w) => haystack.includes(w))) return false;
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [copy, seriesFilter, topicFilter, speakerFilter, searchQuery]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeVideo) {
      if (!dialog.open && dialog.showModal) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeVideo]);

  const handleOpenVideo = (
    event: React.MouseEvent<HTMLAnchorElement>,
    entry: VideoEntry,
  ) => {
    if (entry.restricted || entry.li || !entry.yt) return;
    if (!dialogRef.current?.showModal) return;
    event.preventDefault();
    setActiveVideo({ yt: entry.yt, title: entry.title });
  };

  const clearFilters = () => {
    setSeriesFilter("all");
    setTopicFilter("");
    setSpeakerFilter("");
    setSearchQuery("");
  };

  const renderThumbnail = (entry: VideoEntry) => {
    const firstSpeaker = entry.who[0]?.name ?? entry.org ?? "IRILLIC";
    const showImage = Boolean(entry.yt && !brokenThumbs.has(entry.yt));
    return (
      <span className={`et-th et-c-${entry.series}`}>
        <span className="et-th__poster">
          <span className="et-th__ser">{copy.seriesLabels[entry.series]}</span>
          <span className="et-th__ini">{getInitials(firstSpeaker)}</span>
        </span>
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`https://i.ytimg.com/vi/${encodeURIComponent(entry.yt ?? "")}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            onError={() =>
              setBrokenThumbs((prev) => new Set(prev).add(entry.yt ?? ""))
            }
          />
        ) : null}
        {entry.len ? (
          <span className="et-th__len">{formatDuration(entry.len)}</span>
        ) : null}
        <svg className="et-th__pl" viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="26" r="26" fill="#da2128" />
          <path d="M21 17v18l15-9z" fill="#fff" />
        </svg>
      </span>
    );
  };

  return (
    <>
      <section className="et-band et-hero" aria-labelledby="h1">
        <div className="wrap et-hero__grid">
          <div>
            <h1 id="h1">{copy.hero.title}</h1>
            <p className="et-hero__sub">{copy.hero.text}</p>
            <div className="et-stats">
              <div>
                <b>{copy.expertVideos.length}</b>
                <span>{copy.hero.text2}</span>
              </div>
              <div>
                <b>{speakers.length}</b>
                <span>{copy.hero.text3}</span>
              </div>
              <div>
                <b>{activeSeriesKeys.length}</b>
                <span>{copy.hero.text4}</span>
              </div>
            </div>
            <div className="et-hero__acts">
              <a className="et-btn et-btn--red" href="#library">
                {copy.hero.linkLabel}
              </a>
              <span className="et-hero__soc">
                <a
                  className="et-btn et-btn--line"
                  href={copy.hero.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <YouTubeIcon />
                  {copy.hero.linkLabel2}
                </a>
                <a
                  className="et-btn et-btn--line"
                  href={copy.hero.href2}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon />
                  {copy.hero.linkLabel3}
                </a>
              </span>
            </div>
          </div>

          <div>
            <a
              className="et-feat"
              href={getVideoUrl(featured)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleOpenVideo(e, featured)}
            >
              {renderThumbnail(featured)}
              <span className="et-feat__meta">
                <b>{featured.title}</b>
                <span>
                  {copy.seriesLabels[featured.series]} &middot;{" "}
                  {getSpeakerNames(featured)} &middot;{" "}
                  {formatDuration(featured.len)}
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <div className="et-filters" id="library" ref={libraryRef}>
        <div className="wrap et-filters__inner">
          <div className="et-chips" role="group" aria-label="Series">
            <button
              type="button"
              aria-pressed={seriesFilter === "all"}
              onClick={() => setSeriesFilter("all")}
            >
              {copy.filters.linkLabel}
              <span className="et-n">{copy.expertVideos.length}</span>
            </button>
            {activeSeriesKeys.map((key) => (
              <button
                key={key}
                type="button"
                className={`et-c-${key}`}
                aria-pressed={seriesFilter === key}
                onClick={() => setSeriesFilter(key)}
              >
                <i aria-hidden="true" />
                {copy.seriesLabels[key]}{" "}
                <span className="et-n">
                  {
                    copy.expertVideos.filter((entry) => entry.series === key)
                      .length
                  }
                </span>
              </button>
            ))}
          </div>

          <div className="et-fsel">
            <select
              aria-label="Topic"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
            >
              <option value="">{copy.filters.text}</option>
              {activeTopicKeys.map((key) => (
                <option key={key} value={key}>
                  {copy.topicLabels[key]}
                </option>
              ))}
            </select>
            <input
              type="search"
              placeholder={copy.filters.placeholder}
              aria-label="Search the library"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <section className="et-band" aria-labelledby="h-lib">
        <div className="wrap">
          <div className="et-libhead">
            <h2 id="h-lib">{copy.library.title}</h2>
            <p aria-live="polite">
              {filteredVideos.length}
              {copy.library.text}
              {copy.expertVideos.length}
              {copy.library.text2}
              {speakerFilter ? ` · ${speakerFilter}` : ""}
            </p>
          </div>

          <ul className="et-grid">
            {filteredVideos.length ? (
              filteredVideos.map((entry) => (
                <li
                  key={`${entry.yt ?? entry.li}-${entry.title}`}
                  className="et-card"
                >
                  <a
                    className="et-v"
                    href={getVideoUrl(entry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleOpenVideo(e, entry)}
                  >
                    {renderThumbnail(entry)}
                  </a>
                  <div className="et-card__body">
                    <span className="et-card__tag">
                      {copy.seriesLabels[entry.series]}
                      {entry.topics.length
                        ? ` · ${copy.topicLabels[entry.topics[0]]}`
                        : ""}
                    </span>
                    <h3>{entry.title}</h3>
                    <p className="et-card__who">
                      {entry.who.length
                        ? entry.who.map(({ name, role }, idx) => (
                            <span key={name}>
                              {idx > 0 ? <br /> : null}
                              <b>{name}</b>
                              {role ? `, ${role}` : ""}
                            </span>
                          ))
                        : (entry.org ?? "")}
                    </p>
                    <p className="et-card__when">
                      {formatDate(entry.date)}
                      {entry.restricted ? (
                        <span className="et-card__yt">
                          {copy.library.text3}
                        </span>
                      ) : null}
                    </p>
                  </div>
                </li>
              ))
            ) : (
              <li className="et-empty">
                {copy.library.listItem}{" "}
                <button type="button" onClick={clearFilters}>
                  {copy.library.linkLabel}
                </button>
              </li>
            )}
          </ul>
        </div>
      </section>

      <section
        className="et-band"
        style={{ paddingTop: 0 }}
        aria-labelledby="h-spk"
      >
        <div className="wrap">
          <h2 id="h-spk">{copy.speakers.title}</h2>
          <ul className="et-spk">
            {speakers.map(([name, info]) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => {
                    setSpeakerFilter(name);
                    setSeriesFilter("all");
                    setTopicFilter("");
                    setSearchQuery("");
                    libraryRef.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <span className="et-spk__av">{getInitials(name)}</span>
                  <span>
                    <b>{name}</b>
                    <span>{info.role}</span>
                  </span>
                  <span className="et-spk__cnt">
                    {info.count}
                    {copy.speakers.text}
                    {info.count > 1 ? "s" : ""}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="et-band et-follow" aria-label="Follow IRILLIC">
        <div className="wrap et-follow__wrap">
          <div>
            <h2>{copy.follow.title}</h2>
            <p style={{ marginTop: 8 }}>{copy.follow.text}</p>
          </div>
          <div className="et-follow__btns">
            <a
              className="et-btn et-btn--ink"
              href={copy.follow.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <YouTubeIcon />
              {copy.follow.linkLabel}
            </a>
            <a
              className="et-btn et-btn--ink"
              href={copy.follow.href2}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
              {copy.follow.linkLabel2}
            </a>
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="et-dialog"
        aria-label="Video"
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveVideo(null);
        }}
        onClose={() => setActiveVideo(null)}
      >
        <div className="et-vd">
          {activeVideo ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(activeVideo.yt)}?autoplay=1&rel=0`}
              title={activeVideo.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : null}
          <div className="et-vd__bar">
            <span>{activeVideo?.title ?? ""}</span>
            <button type="button" onClick={() => setActiveVideo(null)}>
              {copy.player.linkLabel}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
