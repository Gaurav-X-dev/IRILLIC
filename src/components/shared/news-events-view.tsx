"use client";

import type { NewRouteContent } from "@/validations/new-route-content";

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

const milestoneIconMap = {
  grow: TrendingUp,
  badge: Award,
  link: Link2,
  eye: Eye,
  spark: Sparkles,
};

/**
 * Interactive timeline and year-filterable events grid for /news-events.
 */
export function NewsEventsView({
  copy,
}: {
  copy: NewRouteContent<"news-events">;
}) {
  const timelineRef = useRef<HTMLOListElement>(null);
  const [selectedYear, setSelectedYear] = useState<string>("all");

  const years = useMemo(
    () =>
      Array.from(new Set(copy.events.map((event) => event.year))).sort(
        (a, b) => b - a,
      ),
    [copy.events],
  );

  const visibleEvents = useMemo(
    () =>
      selectedYear === "all"
        ? copy.events
        : copy.events.filter((event) => event.year === Number(selectedYear)),
    [copy.events, selectedYear],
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
        const top = Math.max(
          bottom[side] ? bottom[side] + gap : 0,
          prev + step,
        );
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
  }, [copy.stories]);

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
              <span className="label">{copy.timeline.label}</span>
              <h2 id="h-news" style={{ marginTop: 12 }}>
                {copy.timeline.title}
                <span className="dot">.</span>
              </h2>
            </div>
            <p style={{ maxWidth: "44ch", fontSize: 15 }}>
              {copy.timeline.text}
            </p>
          </div>

          <ol className="ne-timeline" ref={timelineRef}>
            {copy.stories.map((entry, index) => {
              const Icon = milestoneIconMap[entry.icon ?? "spark"] ?? Sparkles;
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
                            {entry.links.map(({ label, href }) => (
                              <a
                                key={href}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {label}
                                <ArrowUpRight size={15} aria-hidden="true" />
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
                          <small>{copy.timeline.text2}</small>
                          <b>{entry.title}</b>
                          <span>{entry.text}</span>
                          {entry.links?.length ? (
                            <span
                              className="ne-news__links"
                              style={{ marginTop: 8 }}
                            >
                              {entry.links.map(({ label, href }) => (
                                <a
                                  key={href}
                                  href={href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{ color: "#8fd3ff", fontSize: 14 }}
                                >
                                  {label}
                                  <ArrowUpRight size={14} aria-hidden="true" />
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
              <span className="label">{copy.participation.label}</span>
              <h2 id="h-part" style={{ marginTop: 12 }}>
                {copy.participation.title}
                <span className="dot">.</span>
              </h2>
              <p className="ne-lead" style={{ marginTop: 12, fontSize: 17 }}>
                {copy.participation.text}
              </p>
            </div>
            <div className="ne-chips" role="group" aria-label="Filter by year">
              <button
                type="button"
                aria-pressed={selectedYear === "all"}
                onClick={() => setSelectedYear("all")}
              >
                {copy.participation.linkLabel}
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
                  {event.linkedInUrl ? (
                    <a
                      className="ne-ev__more"
                      href={event.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {copy.participation.linkLabel2}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>

          <div className="ne-follow">
            <div>
              <h3>{copy.participation.heading}</h3>
              <p>
                {copy.participation.text2}{" "}
                <a href={copy.participation.href} style={{ color: "#8fd3ff" }}>
                  {copy.participation.linkLabel3}
                </a>
              </p>
            </div>
            <div className="ne-follow__btns">
              <a
                className="ne-btn ne-btn--red"
                href={copy.participation.href2}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.participation.linkLabel4}
              </a>
              <a
                className="ne-btn ne-btn--line"
                href={copy.participation.href3}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.participation.linkLabel5}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
