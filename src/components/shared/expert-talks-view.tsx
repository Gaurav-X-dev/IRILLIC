"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type SeriesKey =
  | "spotlight"
  | "webinar"
  | "btp"
  | "speaks"
  | "workshop"
  | "linkedin";

type TopicKey =
  | "breast"
  | "thyroid"
  | "headneck"
  | "slnb"
  | "reconstruction"
  | "lymphedema";

interface VideoEntry {
  yt?: string;
  li?: string;
  series: SeriesKey;
  title: string;
  who: [string, string][];
  org?: string;
  date: string;
  len: number;
  topics: TopicKey[];
  restricted?: boolean;
}

const SERIES_LABELS: Record<SeriesKey, string> = {
  spotlight: "IRILLIC Spotlight",
  webinar: "Webinars & talks",
  btp: "Beyond the Patient",
  speaks: "Surgeon Speaks",
  workshop: "Workshops",
  linkedin: "LinkedIn",
};

const TOPIC_LABELS: Record<TopicKey, string> = {
  breast: "Breast cancer",
  thyroid: "Thyroid",
  headneck: "Head & neck",
  slnb: "Sentinel node biopsy",
  reconstruction: "Breast reconstruction",
  lymphedema: "Lymphedema",
};

const FEATURED_YT = "iugF9UbbOXc";

const LIB: VideoEntry[] = [
  {
    yt: "iugF9UbbOXc",
    series: "btp",
    title: "What every family should know about breast cancer",
    who: [
      [
        "Prof. Chintamani",
        "Chairman, Surgical Oncology, Sir Ganga Ram Hospital, New Delhi",
      ],
    ],
    date: "2026-10-15",
    len: 771,
    topics: ["breast"],
  },
  {
    yt: "V7tl36ugdZc",
    series: "btp",
    title: "Fluorescence imaging in breast surgery and reconstruction",
    who: [
      [
        "Dr. Ashutosh Mishra",
        "Associate Professor, Surgical Oncology, AIIMS New Delhi",
      ],
    ],
    date: "2026-10-22",
    len: 199,
    topics: ["breast", "reconstruction"],
  },
  {
    yt: "h5Mzwnrv8Ug",
    series: "spotlight",
    title: "Preserving the parathyroid glands in thyroid surgery",
    who: [
      [
        "Dr. Mandeep Singh Malhotra",
        "Director, Surgical & Molecular Oncology, CK Birla Hospital, New Delhi",
      ],
    ],
    date: "2026-10-22",
    len: 209,
    topics: ["thyroid"],
  },
  {
    yt: "PjUp7uo96hE",
    series: "spotlight",
    title: "ICG imaging in breast onco-surgery",
    who: [
      [
        "Dr. Abhishek Sharma",
        "Senior Consultant, Breast Oncosurgery, Tata Medical Center, Kolkata",
      ],
    ],
    date: "2026-07-02",
    len: 362,
    topics: ["breast"],
  },
  {
    yt: "bG8PoveczbI",
    series: "speaks",
    title: "A day in a breast cancer surgeon\u2019s life",
    who: [
      [
        "Dr. Neha Choudhary",
        "Head, Breast Oncology & Oncoplastic Surgery, Manipal Hospital, Kolkata",
      ],
    ],
    date: "2025-11-12",
    len: 102,
    topics: ["breast"],
  },
  {
    yt: "yPQ0CkLAm4I",
    series: "workshop",
    title: "Head and neck surgery live workshop with IRILLIC .nm",
    who: [["Dr. Harsh Dhar", "Manipal Hospitals EM Bypass, Kolkata"]],
    date: "2025-11-12",
    len: 29,
    topics: ["headneck"],
  },
  {
    yt: "dOSF6jk3D7A",
    series: "speaks",
    title: "Fluorescence imaging in thyroid cancer surgery",
    who: [
      [
        "Dr. Bhavin Vadodariya",
        "Surgical Oncologist, Head & Neck Cancer Surgeon, Epic Multispeciality Hospital, Ahmedabad",
      ],
    ],
    date: "2025-09-22",
    len: 83,
    topics: ["thyroid"],
  },
  {
    yt: "qg6c1amKgfk",
    series: "spotlight",
    title: "Fluorescence-guided thyroid surgery, part 2",
    who: [
      [
        "Dr. Bhavin Vadodariya",
        "Surgical Oncologist, Head & Neck Cancer Surgeon, Epic Multispeciality Hospital, Ahmedabad",
      ],
    ],
    date: "2025-04-22",
    len: 262,
    topics: ["thyroid"],
  },
  {
    yt: "LrQMx7XgZjU",
    series: "spotlight",
    title: "Autofluorescence and ICG fluorescence in thyroid surgery, part 1",
    who: [
      [
        "Dr. Bhavin Vadodariya",
        "Surgical Oncologist, Head & Neck Cancer Surgeon, Epic Multispeciality Hospital, Ahmedabad",
      ],
    ],
    date: "2025-04-02",
    len: 524,
    topics: ["thyroid"],
  },
  {
    yt: "JrjzRHmnIbA",
    series: "speaks",
    title: "Women\u2019s Day: taking charge of your health",
    who: [
      [
        "Dr. Seema Singh",
        "Principal Consultant, Surgical Oncology, Yashoda Hospitals; Founder, Astitva Foundation",
      ],
    ],
    date: "2025-04-02",
    len: 254,
    topics: ["breast"],
  },
  {
    yt: "rRCNJ2lh-Cw",
    series: "webinar",
    title: "Current guidelines for sentinel lymph node biopsy",
    who: [
      [
        "Prof. Dr. S. P. Somashekhar",
        "Chairman, Medical Advisory Board, Aster DM Healthcare",
      ],
    ],
    date: "2025-04-02",
    len: 1511,
    topics: ["slnb", "breast"],
  },
  {
    yt: "Q4RDqmBv-gQ",
    series: "webinar",
    title: "Applications of ICG in surgery",
    who: [
      [
        "Prof. Dr. S. P. Somashekhar",
        "Chairman, Medical Advisory Board, Aster DM Healthcare",
      ],
    ],
    date: "2025-04-02",
    len: 544,
    topics: ["slnb"],
  },
  {
    yt: "OkhJZeuPZJM",
    series: "webinar",
    title: "Breast-conserving surgery with ICG-guided SLNB",
    who: [
      ["Dr. Ashwin K. R.", ""],
      [
        "Prof. Dr. S. P. Somashekhar",
        "Chairman, Medical Advisory Board, Aster DM Healthcare",
      ],
    ],
    date: "2025-04-02",
    len: 549,
    topics: ["slnb", "breast"],
  },
  {
    yt: "lR_SwjjGuuQ",
    series: "webinar",
    title: "Address to the Association of Breast Surgeons of India",
    who: [],
    org: "Association of Breast Surgeons of India",
    date: "2025-04-02",
    len: 422,
    topics: ["breast"],
  },
  {
    yt: "OvliyXVEw9o",
    series: "speaks",
    title: "World Cancer Day message",
    who: [
      [
        "Dr. Kanyadhara Lohita Krishna",
        "Consultant Oncoplastic Breast Surgeon, Sri Shankara Cancer Hospital & Research Centre",
      ],
    ],
    date: "2025-02-10",
    len: 70,
    topics: ["breast"],
  },
  {
    yt: "apNpVGaZfQA",
    series: "spotlight",
    title: "In conversation with Dr. Mandeep Singh Malhotra, part 1",
    who: [
      [
        "Dr. Mandeep Singh Malhotra",
        "Director, Surgical & Molecular Oncology, CK Birla Hospital, New Delhi",
      ],
    ],
    date: "2024-09-30",
    len: 472,
    topics: ["thyroid"],
  },
  {
    yt: "4EMkv67wL9M",
    series: "webinar",
    title: "Surgical management of post-mastectomy lymphedema",
    who: [
      [
        "Dr. Ashok B. C.",
        "HOD, Plastic, Reconstructive & Aesthetic Surgery, Aster Whitefield Hospital, Bangalore",
      ],
    ],
    date: "2024-09-04",
    len: 1074,
    topics: ["lymphedema", "breast"],
    restricted: true,
  },
  {
    yt: "WD9Wk_dl5BI",
    series: "webinar",
    title:
      "ICG in breast reconstruction: Chest Wall Perforator Webinar Series",
    who: [["Dr. Paloma", ""]],
    date: "2024-09-04",
    len: 3760,
    topics: ["reconstruction", "breast"],
  },
  {
    yt: "BLJ62rKbIiE",
    series: "webinar",
    title:
      "Indian solutions for Indian problems in breast cancer (ASICON 2020)",
    who: [
      [
        "Prof. Dr. S. P. Somashekhar",
        "Chairman, Medical Advisory Board, Aster DM Healthcare",
      ],
    ],
    date: "2024-09-04",
    len: 1369,
    topics: ["breast", "slnb"],
  },
  {
    yt: "KkOjMccKBHg",
    series: "speaks",
    title: "A message from Dr. Narayana Subramaniam",
    who: [
      [
        "Dr. Narayana Subramaniam",
        "Director, Head & Neck Surgery, SPARSH Hospital, Bengaluru",
      ],
    ],
    date: "2024-09-04",
    len: 33,
    topics: ["headneck"],
  },
  {
    yt: "AOHNlkDlEBw",
    series: "spotlight",
    title: "ICG-based SLNB as a standard of care, part 2",
    who: [
      [
        "Dr. Sanjit Agrawal",
        "Senior Consultant, Breast Oncosurgery, Tata Medical Center, Kolkata",
      ],
    ],
    date: "2024-08-23",
    len: 531,
    topics: ["slnb", "breast"],
  },
  {
    yt: "qd8bJLrzeoA",
    series: "webinar",
    title: "Use of ICG in oncoplastic breast surgeries",
    who: [
      [
        "Dr. Sanjit Agrawal",
        "Senior Consultant, Breast Oncosurgery, Tata Medical Center, Kolkata",
      ],
    ],
    date: "2024-08-23",
    len: 2676,
    topics: ["breast", "slnb", "reconstruction", "lymphedema"],
  },
  {
    yt: "P7RrlMTfCVU",
    series: "spotlight",
    title: "ICG fluorescence in breast oncoplastic surgery, part 1",
    who: [
      [
        "Dr. Sanjit Agrawal",
        "Senior Consultant, Breast Oncosurgery, Tata Medical Center, Kolkata",
      ],
    ],
    date: "2024-06-13",
    len: 401,
    topics: ["breast", "slnb"],
  },
];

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
    ? entry.who.map((w) => w[0]).join(" and ")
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
export function ExpertTalksView() {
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
      (Object.keys(SERIES_LABELS) as SeriesKey[]).filter((key) =>
        LIB.some((entry) => entry.series === key),
      ),
    [],
  );

  const activeTopicKeys = useMemo(
    () =>
      (Object.keys(TOPIC_LABELS) as TopicKey[]).filter((key) =>
        LIB.some((entry) => entry.topics.includes(key)),
      ),
    [],
  );

  const speakers = useMemo(() => {
    const map = new Map<string, { role: string; count: number }>();
    LIB.forEach((entry) => {
      entry.who.forEach(([name, role]) => {
        const current = map.get(name) ?? { role, count: 0 };
        current.count += 1;
        if (!current.role && role) current.role = role;
        map.set(name, current);
      });
    });
    return Array.from(map.entries()).sort(
      (a, b) => b[1].count - a[1].count || a[0].localeCompare(b[0]),
    );
  }, []);

  const featured = useMemo(
    () => LIB.find((entry) => entry.yt === FEATURED_YT) ?? LIB[0],
    [],
  );

  const filteredVideos = useMemo(() => {
    const words = searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return LIB.filter((entry) => {
      if (seriesFilter !== "all" && entry.series !== seriesFilter) return false;
      if (topicFilter && !entry.topics.includes(topicFilter as TopicKey))
        return false;
      if (speakerFilter && !entry.who.some((w) => w[0] === speakerFilter))
        return false;
      if (words.length) {
        const haystack = [
          entry.title,
          entry.who.map((w) => w.join(" ")).join(" "),
          entry.org ?? "",
          entry.topics.map((t) => TOPIC_LABELS[t]).join(" "),
          SERIES_LABELS[entry.series],
        ]
          .join(" ")
          .toLowerCase();
        if (!words.every((w) => haystack.includes(w))) return false;
      }
      return true;
    }).sort((a, b) => b.date.localeCompare(a.date));
  }, [seriesFilter, topicFilter, speakerFilter, searchQuery]);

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
    const firstSpeaker = entry.who[0]?.[0] ?? entry.org ?? "IRILLIC";
    const showImage = Boolean(entry.yt && !brokenThumbs.has(entry.yt));
    return (
      <span className={`et-th et-c-${entry.series}`}>
        <span className="et-th__poster">
          <span className="et-th__ser">{SERIES_LABELS[entry.series]}</span>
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
            <h1 id="h1">Expert Talks</h1>
            <p className="et-hero__sub">
              IRILLIC Spotlight conversations, webinars, Beyond the Patient
              videos and short messages from surgeons across India.
            </p>
            <div className="et-stats">
              <div>
                <b>{LIB.length}</b>
                <span>videos</span>
              </div>
              <div>
                <b>{speakers.length}</b>
                <span>surgeons</span>
              </div>
              <div>
                <b>{activeSeriesKeys.length}</b>
                <span>series</span>
              </div>
            </div>
            <div className="et-hero__acts">
              <a className="et-btn et-btn--red" href="#library">
                Browse the library
              </a>
              <span className="et-hero__soc">
                <a
                  className="et-btn et-btn--line"
                  href="https://www.youtube.com/@irillicindia"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <YouTubeIcon />
                  Subscribe on YouTube
                </a>
                <a
                  className="et-btn et-btn--line"
                  href="https://www.linkedin.com/company/irillicindia/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon />
                  Follow us on LinkedIn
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
                  {SERIES_LABELS[featured.series]} &middot;{" "}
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
              All <span className="et-n">{LIB.length}</span>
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
                {SERIES_LABELS[key]}{" "}
                <span className="et-n">
                  {LIB.filter((entry) => entry.series === key).length}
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
              <option value="">All topics</option>
              {activeTopicKeys.map((key) => (
                <option key={key} value={key}>
                  {TOPIC_LABELS[key]}
                </option>
              ))}
            </select>
            <input
              type="search"
              placeholder="Search a surgeon, hospital or topic"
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
            <h2 id="h-lib">The library</h2>
            <p aria-live="polite">
              {filteredVideos.length} of {LIB.length} videos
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
                      {SERIES_LABELS[entry.series]}
                      {entry.topics.length
                        ? ` · ${TOPIC_LABELS[entry.topics[0]]}`
                        : ""}
                    </span>
                    <h3>{entry.title}</h3>
                    <p className="et-card__who">
                      {entry.who.length
                        ? entry.who.map(([name, role], idx) => (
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
                        <span className="et-card__yt">Opens on YouTube</span>
                      ) : null}
                    </p>
                  </div>
                </li>
              ))
            ) : (
              <li className="et-empty">
                No videos match.{" "}
                <button type="button" onClick={clearFilters}>
                  Clear the filters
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
          <h2 id="h-spk">Speakers</h2>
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
                    {info.count} video{info.count > 1 ? "s" : ""}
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
            <h2>New videos every month</h2>
            <p style={{ marginTop: 8 }}>
              Follow IRILLIC for the next Spotlight, webinar and surgeon story.
            </p>
          </div>
          <div className="et-follow__btns">
            <a
              className="et-btn et-btn--ink"
              href="https://www.youtube.com/@irillicindia"
              target="_blank"
              rel="noopener noreferrer"
            >
              <YouTubeIcon />
              Subscribe on YouTube
            </a>
            <a
              className="et-btn et-btn--ink"
              href="https://www.linkedin.com/company/irillicindia/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
              Follow us on LinkedIn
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
              Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
