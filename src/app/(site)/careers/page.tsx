import type { Metadata } from "next";
import {
  getNewRouteContent,
  getNewRouteMetadata,
} from "@/lib/new-route-content";
import Image from "next/image";
import {
  ArrowUpRight,
  Building2,
  Eye,
  Globe,
  GraduationCap,
  MapPin,
  Monitor,
} from "lucide-react";
import { CareersView } from "@/components/shared/careers-view";

export async function generateMetadata(): Promise<Metadata> {
  return getNewRouteMetadata("careers");
}

/**
 * Frontend Careers page (/careers) matching the IRILLIC careers layout.
 */
const reasonIcons = { Eye, Monitor, Globe, GraduationCap };

export default async function CareersPage() {
  const copy = await getNewRouteContent("careers");
  return (
    <main id="main" className="cr-page">
      <section className="cr-band cr-hero" aria-labelledby="h1">
        <div className="wrap">
          <div className="cr-hero__top">
            <div>
              <span className="label">{copy.hero.label}</span>
              <h1 id="h1">
                {copy.hero.title}
                <span className="dot">.</span>
              </h1>
              <p className="cr-lead">{copy.hero.text}</p>
            </div>
            <div>
              <ul className="cr-facts">
                <li>
                  <MapPin size={22} aria-hidden="true" />
                  <span>{copy.hero.text2}</span>
                </li>
                <li>
                  <Building2 size={22} aria-hidden="true" />
                  <span>{copy.hero.text3}</span>
                </li>
              </ul>
              <div className="cr-hero__acts">
                <a className="cr-btn cr-btn--red" href="#apply">
                  {copy.hero.linkLabel}
                </a>
                <a
                  className="cr-btn cr-btn--line"
                  href={copy.hero.openingsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {copy.hero.linkLabel2}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>

          <figure className="cr-team">
            <Image
              src={copy.hero.image}
              alt={copy.hero.imageAlt}
              width={1280}
              height={519}
              unoptimized
            />
            <figcaption>
              <i aria-hidden="true" />
              {copy.hero.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="cr-band" aria-labelledby="h-why">
        <div className="wrap">
          <span className="label">{copy.benefits.label}</span>
          <h2 id="h-why" style={{ marginTop: 12 }}>
            {copy.benefits.title}
            <span className="dot">.</span>
          </h2>
          <ul className="cr-reasons">
            {copy.reasons.map((reason) => {
              const Icon = reasonIcons[reason.icon];
              return (
                <li key={reason.title}>
                  <span className="cr-reasons__ic">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CareersView copy={copy} />

      <section className="cr-band" id="openings" aria-labelledby="h-open">
        <div className="wrap">
          <div className="cr-open-head">
            <div>
              <span className="label">{copy.openings.label}</span>
              <h2 id="h-open" style={{ marginTop: 12 }}>
                {copy.openings.title}
                <span className="dot">.</span>
              </h2>
              <p className="cr-lead">{copy.openings.text}</p>
            </div>
          </div>
          <div className="cr-jobs-foot">
            <a
              className="cr-btn cr-btn--red"
              href={copy.openings.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.openings.linkLabel}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              className="cr-btn cr-btn--ink"
              href={copy.openings.href2}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.openings.linkLabel2}
            </a>
          </div>
          <p className="cr-jobs-note">{copy.openings.text2}</p>
        </div>
      </section>
    </main>
  );
}
