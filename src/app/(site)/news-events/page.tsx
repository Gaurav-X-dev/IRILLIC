import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NewsEventsView } from "@/components/shared/news-events-view";

export const metadata: Metadata = {
  title: "News & Events | IRILLIC",
  description:
    "IRILLIC in the news since 2017, from a Bengaluru start-up to India's first true 4K NIR laparoscopic imaging system, and the conferences where you can meet us.",
};

/**
 * Frontend News & Events page (/news-events) matching the IRILLIC newsroom
 * timeline and conference participation design.
 */
export default function NewsEventsPage() {
  return (
    <main id="main" className="ne-page">
      <section className="ne-band ne-hero" aria-labelledby="h1">
        <div className="wrap">
          <span className="label">News &amp; Events</span>
          <h1 id="h1">
            IRILLIC in the news<span className="dot">.</span>
          </h1>
          <p className="ne-lead">
            From a start-up in Bengaluru to India&rsquo;s first true 4K NIR
            laparoscopic imaging system: our story as the press has told it, and
            the conferences where surgeons have met us.
          </p>
          <ul className="ne-figs">
            <li>
              <b>2</b>
              <span>patents granted, in India and the USA</span>
            </li>
            <li>
              <b>10+</b>
              <span>news outlets carried the IRILLIC L.nm launch</span>
            </li>
          </ul>
          <div className="ne-jump">
            <a className="ne-btn ne-btn--red" href="#news">
              Read the news
            </a>
            <a className="ne-btn ne-btn--line" href="#participation">
              See our participation
            </a>
          </div>
        </div>
      </section>

      <section
        className="ne-band ne-band--top-flush"
        aria-labelledby="h-feat"
      >
        <div className="wrap">
          <article className="ne-feature">
            <div>
              <span className="ne-feature__tag">
                Featured &middot; November 2024
              </span>
              <h2 id="h-feat">
                IRILLIC L.nm: India&rsquo;s first true 4K NIR laparoscopic
                imaging system<span className="dot">.</span>
              </h2>
              <p>
                With L.nm, announced on 26 November 2024, IRILLIC took its
                fluorescence imaging from open surgery into minimally invasive
                surgery: True 4K resolution, ICG fluorescence overlay, AMVI
                (Advanced Micro Vascular Imaging) and IntelliQuant real-time
                fluorescence quantification, on a modular architecture that is
                easy to upgrade. Developed in India.
              </p>
              <div className="ne-feature__acts">
                <a
                  className="ne-btn ne-btn--ink"
                  href="https://www.prnewswire.com/in/news-releases/revolutionizing-mis-surgeries-with-lnm-irillic-introducing-indias-first-true-4k-nir-laparoscopic-imaging-system-302316176.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read the launch story
                </a>
                <Link className="ne-btn ne-btn--line" href="/products/irillic-l-nm">
                  About L.nm
                </Link>
              </div>
              <p className="ne-feature__also">
                Also carried by ANI, ThePrint, Business Today, India Today,
                Yahoo! Finance, Devdiscourse and Lokmat Times.
              </p>
            </div>
            <figure>
              <Image
                src="/images/news-events/lnm-system.webp"
                alt="The IRILLIC L.nm system: control unit, light source, camera head and a 4K monitor showing a laparoscopic view"
                width={1100}
                height={615}
                unoptimized
              />
            </figure>
          </article>

          <figure className="ne-quote">
            <blockquote>
              The Irillic L.nm system is India&rsquo;s first indigenously
              developed True 4K NIR system.
            </blockquote>
            <figcaption>
              <a
                href="https://www.thestatesman.com/supplements/miscellany/laparoscopic-diagnostic-surgery-device-which-promises-to-enhance-surgeons-colour-vision-1503367646.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                <b>The Statesman</b>
              </a>
              , on IRILLIC L.nm
            </figcaption>
          </figure>
        </div>
      </section>

      <NewsEventsView />
    </main>
  );
}
