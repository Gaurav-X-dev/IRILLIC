"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Eye,
  Link2,
  MapPin,
  Sparkles,
  TrendingUp,
} from "lucide-react";

type MilestoneIcon = "grow" | "badge" | "link" | "eye" | "spark";

interface StoryEntry {
  type: "news" | "mile";
  when: string;
  title: string;
  text: string;
  outlet?: string;
  icon?: MilestoneIcon;
  links?: [string, string][];
}

interface EventEntry {
  year: number;
  mon: string;
  name: string;
  full?: string;
  where?: string;
  text?: string;
  tags: string[];
  li?: string;
}

const STORY: StoryEntry[] = [
  {
    type: "mile",
    when: "2026",
    title: "100+ installations",
    text: "More than a hundred IRILLIC systems installed.",
    icon: "grow",
  },
  {
    type: "mile",
    when: "2025",
    title: "IRILLIC .nm certified by CE & ANVISA Brazil",
    text: "CE and ANVISA certification open Europe and Brazil to our fluorescence imaging system for open surgery.",
    icon: "badge",
  },
  {
    type: "news",
    when: "December 2024",
    outlet: "The Statesman",
    title:
      "Laparoscopic diagnostic surgery device which promises to enhance surgeon\u2019s colour vision",
    text: "The Statesman on IRILLIC L.nm, the path-breaking True 4K NIR laparoscopic imaging system: extensively evaluated in clinical use, and already approved by India\u2019s CDSCO. Sachin Nene, CEO of Motherson Health & Medical, explains the fluorescence technology behind it.",
    links: [
      [
        "Read on The Statesman",
        "https://www.thestatesman.com/supplements/miscellany/laparoscopic-diagnostic-surgery-device-which-promises-to-enhance-surgeons-colour-vision-1503367646.html",
      ],
    ],
  },
  {
    type: "news",
    when: "26 November 2024",
    outlet: "PR Newswire \u00b7 ANI",
    title:
      "Revolutionizing MIS Surgeries with L.nm: Irillic Introducing India\u2019s First True 4K NIR Laparoscopic Imaging System",
    text: "The L.nm launch: True 4K resolution, ICG fluorescence overlay, AMVI, IntelliQuant real-time quantification and a modular design that is easy to upgrade, all developed in India.",
    links: [
      [
        "PR Newswire",
        "https://www.prnewswire.com/in/news-releases/revolutionizing-mis-surgeries-with-lnm-irillic-introducing-indias-first-true-4k-nir-laparoscopic-imaging-system-302316176.html",
      ],
      [
        "ThePrint",
        "https://theprint.in/ani-press-releases/revolutionizing-mis-surgeries-with-l-nm-irillic-introducing-indias-first-true-4k-nir-laparoscopic-imaging-system/2374237/",
      ],
      [
        "Devdiscourse",
        "https://www.devdiscourse.com/article/technology/3171149-irillic-unveils-indias-first-true-4k-nir-laparoscopic-system",
      ],
    ],
  },
  {
    type: "mile",
    when: "27 April 2024",
    title: "Acquisition by Motherson",
    text: "Samvardhana Motherson International completes its acquisition of a 73.05% stake, and IRILLIC joins the Motherson Health & Medical family.",
    icon: "link",
    links: [
      [
        "Motherson filing",
        "https://www.motherson.com/storage/Corporate%20Announcements/FY2024-25/Disclosure_Irillic.pdf",
      ],
    ],
  },
  {
    type: "news",
    when: "October 2023",
    outlet: "Mobility Outlook",
    title: "Motherson Strengthens Non-Automotive Businesses with Acquisitions",
    text: "Motherson announces it will acquire IRILLIC, the Indian company that designs, develops, makes and distributes real-time fluorescence imaging and 4K laparoscopy systems, with two patents granted in India and the USA and products in use at major corporate, government and private hospitals.",
    links: [
      [
        "Mobility Outlook",
        "https://www.mobilityoutlook.com/news/motherson-strengthens-non-automotive-businesses-with-acquisitions/",
      ],
      [
        "Autocar Pro",
        "https://www.autocarpro.in/news/motherson-signs-a-series-of-acquisitions-in-aerospace-health-and-medical-businesses--117426",
      ],
    ],
  },
  {
    type: "mile",
    when: "2023",
    title: "50+ installations",
    text: "IRILLIC systems pass fifty installations.",
    icon: "grow",
  },
  {
    type: "news",
    when: "27 July 2022",
    outlet: "BioSpectrum India",
    title:
      "Goitre patient treated using Made in India Near-Infrared Imaging tech",
    text: "At CK Birla Hospital, near-infrared imaging made by Bengaluru-based IRILLIC helped surgeons find and preserve the parathyroid glands while removing a large goitre.",
    links: [
      [
        "Read on BioSpectrum",
        "https://www.biospectrumindia.com/article/pdf/21711",
      ],
    ],
  },
  {
    type: "news",
    when: "August 2020",
    outlet: "CIO TechOutlook",
    title:
      "Irillic: Delivering World Class and Affordable Fluorescence Imaging Systems",
    text: "A profile of IRILLIC .nm for open surgery: hand-held, set up in under three minutes, and showing blood and lymph flow in real time with ICG, with no radioactive isotopes needed.",
    links: [
      [
        "Read on CIO TechOutlook",
        "https://www.ciotechoutlook.com/industry/healthcare/vendor/2020/irillic",
      ],
    ],
  },
  {
    type: "news",
    when: "January 2020",
    outlet: "YourStory",
    title:
      "15 Indian startups working in AI, IoT, and EV space showcased to Helsinki Business Hub and startup leaders",
    text: "IRILLIC .nm is one of 15 Indian start-ups chosen to present to a jury of investors and ecosystem leaders, with the chance to find customers in Nordic and EU markets.",
    links: [
      [
        "Read on YourStory",
        "https://yourstory.com/2020/01/indian-startups-ai-iot-ev-helsinki-business-hub",
      ],
    ],
  },
  {
    type: "mile",
    when: "2019",
    title: "Launch of IRILLIC .nm",
    text: "India\u2019s first real-time ICG fluorescence imaging technology reaches operating rooms, showing blood perfusion and lymphatics as surgeons work.",
    icon: "eye",
  },
  {
    type: "mile",
    when: "2017",
    title: "Inception of IRILLIC",
    text: "IRILLIC begins, with a vision of a world where every surgical procedure is empowered by precision and clarity.",
    icon: "spark",
  },
];

const EVENTS: EventEntry[] = [
  {
    year: 2026,
    mon: "Apr",
    name: "ARIS 2026",
    text: "We were proud to be part of ARIS 2026.",
    tags: ["Conference"],
  },
  { year: 2026, mon: "Apr", name: "OBSCG 2026", tags: ["Conference"] },
  { year: 2026, mon: "Apr", name: "JAKASICON 2026", tags: ["Conference"] },
  {
    year: 2025,
    mon: "Apr",
    name: "DFSI Mid-Term Conference",
    full: "4\u20136 April",
    where: "Chennai",
    text: "We showcased IRILLIC .nm for real-time blood-flow visualisation in diabetic foot management.",
    tags: [".nm", "Diabetic foot"],
    li: "https://www.linkedin.com/feed/update/urn:li:activity:7313070404745474048/",
  },
  {
    year: 2025,
    mon: "Mar",
    name: "AWR DI Surge 2025",
    full: "6\u20138 March",
    where: "Chennai",
    text: "IRILLIC L.nm, India\u2019s first True 4K NIR/ICG laparoscopic system, in the Live Surgery Workshop.",
    tags: ["L.nm", "Live surgery"],
  },
  {
    year: 2025,
    mon: "Mar",
    name: "Webinar: Role of Fluorescence Imaging in Breast Reconstruction",
    full: "With Dr Ashutosh Mishra, Associate Professor, Surgical Oncology, AIIMS New Delhi",
    where: "Online",
    text: "Chest wall perforator flaps, SLNB in breast surgery, nipple-areola sparing mastectomy, and autologous and implant-based reconstruction.",
    tags: ["Webinar", "Breast"],
  },
  {
    year: 2025,
    mon: "Jan",
    name: "Arab Health 2025",
    full: "27\u201330 January \u00b7 Booth OS.A50",
    where: "Dubai World Trade Centre",
    text: "Our fluorescence imaging for open and minimally invasive surgery. Thank you to everyone who visited our booth!",
    tags: ["International"],
  },
  {
    year: 2024,
    mon: "Dec",
    name: "ASICON 2024",
    full: "84th Annual Conference of the Association of Surgeons of India",
    tags: ["Conference"],
  },
  {
    year: 2024,
    mon: "Nov",
    name: "PUNSURGICON 2024",
    where: "Amritsar",
    tags: ["Conference"],
  },
  {
    year: 2024,
    mon: "Nov",
    name: "MinimallyInvasive360\u00b0 Workshop",
    where: "Nagpur",
    tags: ["Workshop"],
  },
  {
    year: 2024,
    mon: "Nov",
    name: "Unveiling IRILLIC L.nm",
    text: "India\u2019s first True 4K NIR laparoscopic imaging system, unveiled with surgeons including Prof. Dr Subhash Khanna, Prof. Dr Barry Salky and Prof. Dr Eduardo Targarona.",
    tags: ["L.nm", "Launch"],
  },
  {
    year: 2024,
    mon: "",
    name: "WCES & IAGES Congress",
    full: "20th WCES and 22nd Annual Congress of IAGES",
    where: "Biswa Bangla Convention Centre, Kolkata",
    text: "Leading the way in fluorescence imaging in India, with a live surgery workshop in Hall 7 on 23 October.",
    tags: ["Live surgery"],
  },
  {
    year: 2024,
    mon: "",
    name: "CPHI South East Asia",
    where: "Bangkok",
    tags: ["International"],
  },
  {
    year: 2024,
    mon: "",
    name: "NATCON 2024",
    full: "Emerge, Evolve, Excel",
    where: "Bengaluru",
    tags: ["Conference"],
  },
  {
    year: 2024,
    mon: "",
    name: "APSICON",
    where: "Coimbatore",
    tags: ["Conference"],
  },
  {
    year: 2024,
    mon: "Aug",
    name: "BRASCON 2024",
    full: "12th Breast Reconstructive and Aesthetic Surgery Conference",
    where: "Patna",
    tags: ["Breast"],
    li: "https://www.linkedin.com/feed/update/urn:li:activity:7225836366599741440/",
  },
  {
    year: 2024,
    mon: "Aug",
    name: "ABSICON 2024",
    full: "2\u20134 August",
    where: "Lucknow",
    text: "IRILLIC .nm for sentinel lymph node biopsy.",
    tags: [".nm", "SLNB"],
    li: "https://www.linkedin.com/feed/update/urn:li:activity:7225036124879011840/",
  },
  {
    year: 2024,
    mon: "Jun",
    name: "ISTS Annual Conference",
    full: "Indian Society of Thyroid Surgeons",
    tags: ["Thyroid"],
  },
];

const milestoneIconMap: Record<MilestoneIcon, typeof Sparkles> = {
  grow: TrendingUp,
  badge: Award,
  link: Link2,
  eye: Eye,
  spark: Sparkles,
};

/**
 * Interactive timeline and year-filterable events grid for /news-events.
 */
export function NewsEventsView() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const [selectedYear, setSelectedYear] = useState<string>("all");

  const years = useMemo(
    () =>
      Array.from(new Set(EVENTS.map((event) => event.year))).sort(
        (a, b) => b - a,
      ),
    [],
  );

  const visibleEvents = useMemo(
    () =>
      selectedYear === "all"
        ? EVENTS
        : EVENTS.filter((event) => event.year === Number(selectedYear)),
    [selectedYear],
  );

  useEffect(() => {
    const timelineEl = timelineRef.current;
    if (!timelineEl) return;

    const media = window.matchMedia("(min-width: 761px)");
    let frameId = 0;

    const layoutTimeline = () => {
      const items = Array.from(timelineEl.children) as HTMLElement[];
      if (!media.matches) {
        timelineEl.classList.remove("stag");
        timelineEl.style.height = "";
        items.forEach((item) => {
          item.style.top = "";
        });
        return;
      }

      timelineEl.classList.add("stag");
      const gap = 24;
      const step = 56;
      const bottom = [0, 0];
      let prev = -step;

      items.forEach((item, index) => {
        const side = index % 2;
        const top = Math.max(bottom[side] ? bottom[side] + gap : 0, prev + step);
        item.style.top = `${top}px`;
        bottom[side] = top + item.offsetHeight;
        prev = top;
      });

      timelineEl.style.height = `${Math.max(bottom[0], bottom[1])}px`;
    };

    const scheduleLayout = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(layoutTimeline);
    };

    layoutTimeline();
    window.addEventListener("resize", scheduleLayout);
    media.addEventListener("change", scheduleLayout);
    document.fonts?.ready.then(layoutTimeline);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", scheduleLayout);
      media.removeEventListener("change", scheduleLayout);
    };
  }, []);

  return (
    <>
      <section
        className="ne-band ne-band--canvas"
        id="news"
        aria-labelledby="h-news"
      >
        <div className="wrap">
          <div className="ne-tl-head">
            <div>
              <span className="label">In the news</span>
              <h2 id="h-news" style={{ marginTop: 12 }}>
                Our story, headline by headline
                <span className="dot">.</span>
              </h2>
            </div>
            <p style={{ maxWidth: "44ch", fontSize: 15 }}>
              Newest first. Each story opens on the publisher&rsquo;s own site.
            </p>
          </div>

          <ol className="ne-timeline" ref={timelineRef}>
            {STORY.map((entry, index) => {
              const Icon =
                milestoneIconMap[entry.icon ?? "spark"] ?? Sparkles;
              return (
                <li
                  key={`${entry.when}-${entry.title}`}
                  className={`ne-tl ${index % 2 ? "r" : "l"}`}
                >
                  <span className="ne-tl__node" aria-hidden="true" />
                  <div className="item">
                    <span className="ne-tl__when">{entry.when}</span>
                    {entry.type === "news" ? (
                      <article className="ne-news">
                        <span className="ne-outlet">{entry.outlet}</span>
                        <h3>{entry.title}</h3>
                        <p>{entry.text}</p>
                        {entry.links?.length ? (
                          <span className="ne-news__links">
                            {entry.links.map(([label, href]) => (
                              <a
                                key={href}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {label}
                                <ArrowUpRight
                                  size={15}
                                  aria-hidden="true"
                                />
                              </a>
                            ))}
                          </span>
                        ) : null}
                      </article>
                    ) : (
                      <div className="ne-mile">
                        <span className="ne-mile__ic">
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <span>
                          <small>Milestone</small>
                          <b>{entry.title}</b>
                          <span>{entry.text}</span>
                          {entry.links?.length ? (
                            <span
                              className="ne-news__links"
                              style={{ marginTop: 8 }}
                            >
                              {entry.links.map(([label, href]) => (
                                <a
                                  key={href}
                                  href={href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{ color: "#8fd3ff", fontSize: 14 }}
                                >
                                  {label}
                                  <ArrowUpRight
                                    size={14}
                                    aria-hidden="true"
                                  />
                                </a>
                              ))}
                            </span>
                          ) : null}
                        </span>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="ne-band" id="participation" aria-labelledby="h-part">
        <div className="wrap">
          <div className="ne-tl-head">
            <div>
              <span className="label">Participation</span>
              <h2 id="h-part" style={{ marginTop: 12 }}>
                Where surgeons have met IRILLIC
                <span className="dot">.</span>
              </h2>
              <p
                className="ne-lead"
                style={{ marginTop: 12, fontSize: 17 }}
              >
                Conferences, live-surgery workshops and webinars we&rsquo;ve
                taken part in.
              </p>
            </div>
            <div
              className="ne-chips"
              role="group"
              aria-label="Filter by year"
            >
              <button
                type="button"
                aria-pressed={selectedYear === "all"}
                onClick={() => setSelectedYear("all")}
              >
                All
              </button>
              {years.map((year) => (
                <button
                  key={year}
                  type="button"
                  aria-pressed={selectedYear === String(year)}
                  onClick={() => setSelectedYear(String(year))}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          <ul className="ne-events">
            {visibleEvents.map((event) => (
              <li
                key={`${event.year}-${event.mon}-${event.name}`}
                className="ne-ev"
              >
                <span className={`ne-ev__date${event.mon ? "" : " y"}`}>
                  {event.mon ? <b>{event.mon}</b> : null}
                  <span>{event.year}</span>
                </span>
                <div>
                  <h3>{event.name}</h3>
                  {event.full ? (
                    <span className="ne-ev__full">{event.full}</span>
                  ) : null}
                  {event.where ? (
                    <span className="ne-ev__where">
                      <MapPin size={15} aria-hidden="true" />
                      {event.where}
                    </span>
                  ) : null}
                  {event.text ? <p>{event.text}</p> : null}
                  {event.tags.length ? (
                    <span className="ne-ev__tags">
                      {event.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </span>
                  ) : null}
                  {event.li ? (
                    <a
                      className="ne-ev__more"
                      href={event.li}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      See the LinkedIn post
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>

          <div className="ne-follow">
            <div>
              <h3>Meet us at the next conference</h3>
              <p>
                Follow us on LinkedIn for our upcoming events. Media enquiries:{" "}
                <a href="mailto:info@irillic.com" style={{ color: "#8fd3ff" }}>
                  info@irillic.com
                </a>
              </p>
            </div>
            <div className="ne-follow__btns">
              <a
                className="ne-btn ne-btn--red"
                href="https://www.linkedin.com/company/irillicindia/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow us on LinkedIn
              </a>
              <a
                className="ne-btn ne-btn--line"
                href="https://www.youtube.com/@irillicindia"
                target="_blank"
                rel="noopener noreferrer"
              >
                Subscribe on YouTube
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
