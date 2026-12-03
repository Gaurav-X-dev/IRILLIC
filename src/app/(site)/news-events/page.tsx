import type { Metadata } from "next";
import {
  getNewRouteContent,
  getNewRouteMetadata,
} from "@/lib/new-route-content";
import Image from "next/image";
import Link from "next/link";
import { NewsEventsView } from "@/components/shared/news-events-view";

export async function generateMetadata(): Promise<Metadata> {
  return getNewRouteMetadata("news-events");
}

/**
 * Frontend News & Events page (/news-events) matching the IRILLIC newsroom
 * timeline and conference participation design.
 */
export default async function NewsEventsPage() {
  const copy = await getNewRouteContent("news-events");
  return (
    <main id="main" className="ne-page">
      <section className="ne-band ne-hero" aria-labelledby="h1">
        <div className="wrap">
          <span className="label">{copy.hero.label}</span>
          <h1 id="h1">
            {copy.hero.title}
            <span className="dot">.</span>
          </h1>
          <p className="ne-lead">{copy.hero.text}</p>
          <ul className="ne-figs">
            <li>
              <b>2</b>
              <span>{copy.hero.text2}</span>
            </li>
            <li>
              <b>{copy.hero.text3}</b>
              <span>{copy.hero.text4}</span>
            </li>
          </ul>
          <div className="ne-jump">
            <a className="ne-btn ne-btn--red" href="#news">
              {copy.hero.linkLabel}
            </a>
            <a className="ne-btn ne-btn--line" href="#participation">
              {copy.hero.linkLabel2}
            </a>
          </div>
        </div>
      </section>

      <section className="ne-band ne-band--top-flush" aria-labelledby="h-feat">
        <div className="wrap">
          <article className="ne-feature">
            <div>
              <span className="ne-feature__tag">{copy.featured.text}</span>
              <h2 id="h-feat">
                {copy.featured.title}
                <span className="dot">.</span>
              </h2>
              <p>{copy.featured.text2}</p>
              <div className="ne-feature__acts">
                <a
                  className="ne-btn ne-btn--ink"
                  href={copy.featured.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {copy.featured.linkLabel}
                </a>
                <Link
                  className="ne-btn ne-btn--line"
                  href={copy.featured.href2}
                >
                  {copy.featured.text3}
                </Link>
              </div>
              <p className="ne-feature__also">{copy.featured.text4}</p>
            </div>
            <figure>
              <Image
                src={copy.featured.image}
                alt={copy.featured.imageAlt}
                width={1100}
                height={615}
                unoptimized
              />
            </figure>
          </article>

          <figure className="ne-quote">
            <blockquote>{copy.featured.text5}</blockquote>
            <figcaption>
              <a
                href={copy.featured.href3}
                target="_blank"
                rel="noopener noreferrer"
              >
                <b>{copy.featured.text6}</b>
              </a>
              {copy.featured.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <NewsEventsView copy={copy} />
    </main>
  );
}
