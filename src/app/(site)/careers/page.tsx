import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Careers at IRILLIC",
  description:
    "Careers at IRILLIC, part of Motherson Health & Medical. Apply for roles in sales, clinical applications, R&D (including software), operations and purchase in Bengaluru.",
};

const REASONS = [
  {
    title: "Made in India",
    text: "Our optics, imaging and software are designed and built in Bengaluru, under an EN ISO 13485:2016 certified quality system.",
    icon: Eye,
  },
  {
    title: "Close to surgeons",
    text: "Our teams work alongside surgeons and theatre staff, and see first-hand how IRILLIC imaging is used in surgery.",
    icon: Monitor,
  },
  {
    title: "Part of Motherson",
    text: "As an enterprise of Motherson Health & Medical, we draw on the engineering and manufacturing depth of a global group.",
    icon: Globe,
  },
  {
    title: "Keep learning",
    text: "Product and clinical training for every team member through IRILLIC Care, our learning portal.",
    icon: GraduationCap,
  },
];

/**
 * Frontend Careers page (/careers) matching the IRILLIC careers layout.
 */
export default function CareersPage() {
  return (
    <main id="main" className="cr-page">
      <section className="cr-band cr-hero" aria-labelledby="h1">
        <div className="wrap">
          <div className="cr-hero__top">
            <div>
              <span className="label">Careers at IRILLIC</span>
              <h1 id="h1">
                Build the imaging that helps surgeons see more
                <span className="dot">.</span>
              </h1>
              <p className="cr-lead">
                IRILLIC designs and makes fluorescence and laparoscopic imaging
                systems in Bengaluru, as part of Motherson Health &amp; Medical.
                If you want your work to reach operating rooms, we&rsquo;d like
                to hear from you.
              </p>
            </div>
            <div>
              <ul className="cr-facts">
                <li>
                  <MapPin size={22} aria-hidden="true" />
                  <span>
                    Head office in Bengaluru, with teams in the field across
                    India
                  </span>
                </li>
                <li>
                  <Building2 size={22} aria-hidden="true" />
                  <span>Part of Motherson Health &amp; Medical</span>
                </li>
              </ul>
              <div className="cr-hero__acts">
                <a className="cr-btn cr-btn--red" href="#apply">
                  Apply now
                </a>
                <a className="cr-btn cr-btn--line" href="#openings">
                  See current openings
                </a>
              </div>
            </div>
          </div>

          <figure className="cr-team">
            <Image
              src="/images/careers/team-photo.jpg"
              alt="The IRILLIC team, about forty people, standing together on a rooftop on a sunny day"
              width={1280}
              height={519}
              unoptimized
            />
            <figcaption>
              <i aria-hidden="true" />
              The IRILLIC team
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="cr-band" aria-labelledby="h-why">
        <div className="wrap">
          <span className="label">Why IRILLIC</span>
          <h2 id="h-why" style={{ marginTop: 12 }}>
            Work that ends up in the operating room
            <span className="dot">.</span>
          </h2>
          <ul className="cr-reasons">
            {REASONS.map((reason) => {
              const Icon = reason.icon;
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

      <CareersView />

      <section className="cr-band" id="openings" aria-labelledby="h-open">
        <div className="wrap">
          <div className="cr-open-head">
            <div>
              <span className="label">Opportunities across the group</span>
              <h2 id="h-open" style={{ marginTop: 12 }}>
                Openings at Motherson Health &amp; Medical
                <span className="dot">.</span>
              </h2>
              <p className="cr-lead">
                IRILLIC is part of Motherson Health &amp; Medical. See the roles
                open across the group in India.
              </p>
            </div>
          </div>
          <div className="cr-jobs-foot">
            <a
              className="cr-btn cr-btn--red"
              href="https://healthandmedical.motherson.com/?p=1712"
              target="_blank"
              rel="noopener noreferrer"
            >
              View openings at Motherson Health &amp; Medical
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              className="cr-btn cr-btn--ink"
              href="https://careers.motherson.com/en/jobs?country=India"
              target="_blank"
              rel="noopener noreferrer"
            >
              See all openings on Motherson Careers
            </a>
          </div>
          <p className="cr-jobs-note">
            Listed on the Motherson Health &amp; Medical careers page, December
            2026.
          </p>
        </div>
      </section>
    </main>
  );
}
