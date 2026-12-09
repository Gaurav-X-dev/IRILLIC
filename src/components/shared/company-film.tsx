"use client";

import { useState } from "react";
import type { NewRouteContent } from "@/validations/new-route-content";

export function CompanyFilm({
  film,
}: {
  film: NewRouteContent<"careers">["film"];
}) {
  const [playing, setPlaying] = useState(false);
  const [posterHidden, setPosterHidden] = useState(false);
  const vimeoPage = `https://vimeo.com/${film.vimeoId}`;
  const vimeoEmbed = new URL(`https://player.vimeo.com/video/${film.vimeoId}`);
  if (film.vimeoId === "1028309106")
    vimeoEmbed.searchParams.set("h", "dd8424fc37");
  vimeoEmbed.searchParams.set("autoplay", "1");
  vimeoEmbed.searchParams.set("dnt", "1");

  return (
    <section
      className="section section--canvas"
      id="film"
      aria-labelledby="h-film"
    >
      <div className="wrap cr-film">
        <div>
          <span className="label">{film.label}</span>
          <h2 className="h2" id="h-film">
            {film.title}
            <span className="dot">.</span>
          </h2>
          <p className="cr-lead">{film.text}</p>
          <p className="cr-film__meta">{film.text2}</p>
          {!film.video && (
            <a
              className="link"
              href={vimeoPage}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on Vimeo{" "}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>

        <div className="cr-player">
          {film.video ? (
            <video
              src={film.video}
              poster={film.image}
              controls
              playsInline
              preload="metadata"
            />
          ) : playing ? (
            <iframe
              src={vimeoEmbed.href}
              title="IRILLIC video"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              aria-label={`Play ${film.title}`}
              onClick={() => setPlaying(true)}
            >
              <span className="cr-player__fallback">
                <b>{film.text3}</b>
                <span>{film.text4}</span>
              </span>
              {!posterHidden ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="cr-player__poster"
                  src={film.image}
                  alt=""
                  loading="lazy"
                  onError={() => setPosterHidden(true)}
                />
              ) : null}
              <svg
                className="cr-player__play"
                viewBox="0 0 84 84"
                aria-hidden="true"
              >
                <circle cx="42" cy="42" r="42" fill="#da2128" />
                <path d="M34 27v30l24-15z" fill="#fff" />
              </svg>
              <span className="cr-player__tag">{film.text5}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
