import {
  getNewRouteContent,
  getNewRouteMetadata,
} from "@/lib/new-route-content";
import Image from "next/image";
import {
  GallerySection,
  HeroLensToggle,
  LymphedemaVideoRow,
  VoicesAndScreeningSection,
} from "@/components/shared/lymphedema-corner-view";

export function generateMetadata() {
  return getNewRouteMetadata("lymphedema-corner");
}

/**
 * Frontend Lymphedema Corner page (/lymphedema-corner) for patients,
 * caregivers, and clinicians.
 */
export default async function LymphedemaCornerPage() {
  const copy = await getNewRouteContent("lymphedema-corner");
  return (
    <main id="main" className="lc-page">
      <section className="lc-band lc-hero" aria-labelledby="h1">
        <div className="wrap lc-hero__grid">
          <div className="lc-h-left">
            <h1 id="h1">{copy.hero.title}</h1>
            <p className="lc-h-sub">{copy.hero.text}</p>
            <p className="lc-h-intro">
              {copy.hero.text2}
              <sup>
                <a href="#s1">1</a>
              </sup>{" "}
              {copy.hero.text3}
              <sup>
                <a href="#s2">2</a>
              </sup>{" "}
              {copy.hero.text4}
              <sup>
                <a href="#s8">8</a>
              </sup>
            </p>
            <div className="lc-cta">
              <a className="lc-btn lc-btn--red" href="#signs">
                {copy.hero.linkLabel}
              </a>
              <a className="lc-btn lc-btn--ink" href="#ask">
                {copy.hero.linkLabel2}
              </a>
            </div>
            <p className="lc-doc-link">
              {copy.hero.text5} <a href="#methods">{copy.hero.linkLabel3}</a>
            </p>
          </div>
          <HeroLensToggle copy={copy} />
        </div>
      </section>

      <section className="lc-band" aria-label="Key facts">
        <div className="wrap lc-facts">
          <div className="lc-fact">
            <b>{copy.keyFacts.text}</b>
            <p>
              {copy.keyFacts.text2}
              <sup>
                <a href="#s1">1</a>
              </sup>
            </p>
          </div>
          <div className="lc-fact">
            <b>{copy.keyFacts.text3}</b>
            <p>
              {copy.keyFacts.text4}
              <sup>
                <a href="#s2">2</a>
              </sup>
            </p>
          </div>
          <div className="lc-fact">
            <b>1,92,020</b>
            <p>
              {copy.keyFacts.text5}
              <sup>
                <a href="#s3">3</a>
              </sup>
            </p>
          </div>
        </div>
      </section>

      <section
        className="lc-band lc-band--canvas"
        id="what"
        aria-labelledby="h-what"
      >
        <div className="wrap lc-what">
          <div>
            <h2 id="h-what">{copy.what.title}</h2>
            <p className="lc-lead">{copy.what.text}</p>
            <p style={{ marginTop: 14 }}>
              {copy.what.text2}
              <sup>
                <a href="#s2">2</a>
              </sup>{" "}
              {copy.what.text3}
            </p>
            <p style={{ marginTop: 14 }}>
              {copy.what.text4}
              <sup>
                <a href="#s5">5</a>
              </sup>
            </p>
          </div>

          <div
            className="lc-flow"
            aria-label="How lymph drains from the arm, before and after treatment"
          >
            <div className="lc-flowrow">
              <h3>{copy.what.heading}</h3>
              <div className="lc-route">
                <div className="lc-stn">
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="32" cy="32" r="30" fill="#e9f6fc" />
                    <path
                      d="M24 50V30c0-3 4-3 4 0v-8c0-3 4-3 4 0v-3c0-3 4-3 4 0v5c0-3 4-3 4 0v14c0 8-4 12-10 12h-6z"
                      fill="#fff"
                      stroke="#120304"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M30 46c1-6 2-12 6-18"
                      stroke="#0091d0"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                  {copy.what.text5}
                  <br />
                  {copy.what.text6}
                </div>
                <div className="lc-link" aria-hidden="true" />
                <div className="lc-stn">
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="32" cy="32" r="30" fill="#e9f6fc" />
                    <g fill="#fff" stroke="#120304" strokeWidth="1.8">
                      <ellipse cx="24" cy="28" rx="6" ry="4.5" />
                      <ellipse cx="38" cy="24" rx="6" ry="4.5" />
                      <ellipse cx="34" cy="38" rx="6" ry="4.5" />
                    </g>
                    <path
                      d="M24 28l14-4M38 24l-4 14M24 28l10 10"
                      stroke="#0091d0"
                      strokeWidth="1.6"
                    />
                  </svg>
                  {copy.what.text7}
                  <br />
                  {copy.what.text8}
                </div>
                <div className="lc-link" aria-hidden="true" />
                <div className="lc-stn">
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="32" cy="32" r="30" fill="#e9f6fc" />
                    <path
                      d="M32 46s-14-8-14-18a7 7 0 0 1 14-3 7 7 0 0 1 14 3c0 10-14 18-14 18z"
                      fill="#fff"
                      stroke="#120304"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {copy.what.text9}
                  <br />
                  {copy.what.text10}
                </div>
              </div>
            </div>

            <div className="lc-flowrow lc-flowrow--after">
              <h3>{copy.what.heading2}</h3>
              <div className="lc-route">
                <div className="lc-stn">
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="32" cy="32" r="30" fill="#fde7ef" />
                    <path
                      d="M21 51V31c0-4 5-4 5 0v-9c0-4 5-4 5 0v-3c0-4 5-4 5 0v5c0-4 5-4 5 0v14c0 9-5 13-11 13h-9z"
                      fill="#cfe9f7"
                      stroke="#120304"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {copy.what.text11}
                  <br />
                  {copy.what.text12}
                </div>
                <div className="lc-link lc-link--broken" aria-hidden="true" />
                <div className="lc-stn">
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="32" cy="32" r="30" fill="#fde7ef" />
                    <ellipse
                      cx="24"
                      cy="28"
                      rx="6"
                      ry="4.5"
                      fill="#fff"
                      stroke="#120304"
                      strokeWidth="1.8"
                    />
                    <g
                      fill="none"
                      stroke="#b4235a"
                      strokeWidth="1.8"
                      strokeDasharray="3 3"
                    >
                      <ellipse cx="38" cy="24" rx="6" ry="4.5" />
                      <ellipse cx="34" cy="38" rx="6" ry="4.5" />
                    </g>
                    <path
                      d="M35 21l6 6M41 21l-6 6M31 35l6 6M37 35l-6 6"
                      stroke="#b4235a"
                      strokeWidth="1.6"
                    />
                  </svg>
                  {copy.what.text13}
                  <br />
                  {copy.what.text14}
                </div>
                <div className="lc-link lc-link--broken" aria-hidden="true" />
                <div className="lc-stn">
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="32" cy="32" r="30" fill="#fde7ef" />
                    <path
                      d="M32 46s-14-8-14-18a7 7 0 0 1 14-3 7 7 0 0 1 14 3c0 10-14 18-14 18z"
                      fill="#fff"
                      stroke="#120304"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {copy.what.text15}
                  <br />
                  {copy.what.text16}
                </div>
              </div>
              <p>{copy.what.text17}</p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="lc-band lc-band--blush"
        id="signs"
        aria-labelledby="h-signs"
      >
        <div className="wrap">
          <div className="lc-sec-head">
            <h2 id="h-signs">{copy.signs.title}</h2>
            <p className="lc-lead">
              {copy.signs.text}
              <sup>
                <a href="#s4">4</a>
              </sup>
            </p>
          </div>
          <div className="lc-signs-grid">
            <ul className="lc-signs">
              <li>
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="21" fill="#fff" stroke="#f1c9d7" />
                  <ellipse
                    cx="22"
                    cy="22"
                    rx="11"
                    ry="11"
                    fill="none"
                    stroke="#b4235a"
                    strokeWidth="2.4"
                  />
                  <ellipse
                    cx="22"
                    cy="22"
                    rx="7.5"
                    ry="7.5"
                    fill="none"
                    stroke="#120304"
                    strokeWidth="1.6"
                  />
                </svg>
                <div>
                  <b>{copy.signs.text2}</b>
                  <span>{copy.signs.text3}</span>
                </div>
              </li>
              <li>
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="21" fill="#fff" stroke="#f1c9d7" />
                  <path
                    d="M15 30h14l-2-11H17z"
                    fill="#fde7ef"
                    stroke="#120304"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M19 19a3 3 0 0 1 6 0"
                    fill="none"
                    stroke="#120304"
                    strokeWidth="1.6"
                  />
                </svg>
                <div>
                  <b>{copy.signs.text4}</b>
                  <span>{copy.signs.text5}</span>
                </div>
              </li>
              <li>
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="21" fill="#fff" stroke="#f1c9d7" />
                  <path
                    d="M12 16l8-4h4l8 4-3 6-3-1v11H18V21l-3 1z"
                    fill="#fde7ef"
                    stroke="#120304"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M29 22l3-1"
                    stroke="#b4235a"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
                <div>
                  <b>{copy.signs.text6}</b>
                  <span>{copy.signs.text7}</span>
                </div>
              </li>
              <li>
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="21" fill="#fff" stroke="#f1c9d7" />
                  <path
                    d="M12 26c4-3 6-3 10 0s6 3 10 0M12 19c4-3 6-3 10 0s6 3 10 0"
                    fill="none"
                    stroke="#120304"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <div>
                  <b>{copy.signs.text8}</b>
                  <span>{copy.signs.text9}</span>
                </div>
              </li>
              <li>
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="21" fill="#fff" stroke="#f1c9d7" />
                  <path
                    d="M14 30c2-8 6-14 14-16"
                    fill="none"
                    stroke="#120304"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M26 11l3 3-3 3"
                    fill="none"
                    stroke="#b4235a"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div>
                  <b>{copy.signs.text10}</b>
                  <span>{copy.signs.text11}</span>
                </div>
              </li>
              <li>
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="21" fill="#fff" stroke="#f1c9d7" />
                  <path
                    d="M22 10v16"
                    stroke="#120304"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <circle cx="22" cy="29" r="5" fill="#da2128" />
                </svg>
                <div>
                  <b>{copy.signs.text12}</b>
                  <span>{copy.signs.text13}</span>
                </div>
              </li>
            </ul>

            <aside className="lc-risk">
              <h3>{copy.signs.heading}</h3>
              <ul>
                <li>
                  {copy.signs.listItem}
                  <sup>
                    <a href="#s1">1</a>
                  </sup>
                </li>
                <li>
                  {copy.signs.listItem2}
                  <sup>
                    <a href="#s2">2</a>
                  </sup>
                </li>
                <li>
                  {copy.signs.listItem3}
                  <sup>
                    <a href="#s5">5</a>
                  </sup>
                </li>
                <li>
                  {copy.signs.listItem4}
                  <sup>
                    <a href="#s5">5</a>
                  </sup>
                </li>
              </ul>
            </aside>
          </div>
          <div className="lc-callout">
            <span>
              <b>{copy.signs.text14}</b>
              {copy.signs.text15}
              <sup>
                <a href="#s5">5</a>
              </sup>
            </span>
            <a className="lc-btn lc-btn--red" href="#ask">
              {copy.signs.linkLabel}
            </a>
          </div>
        </div>
      </section>

      <section
        className="lc-band lc-band--dark"
        id="test"
        aria-labelledby="h-test"
      >
        <div className="wrap">
          <div className="lc-sec-head">
            <h2 id="h-test">{copy.test.title}</h2>
            <p className="lc-lead" style={{ color: "#cfc6c7" }}>
              {copy.test.text}
              <sup>
                <a href="#s9">9</a>
              </sup>{" "}
              {copy.test.text2}
            </p>
          </div>
          <div className="lc-test-grid">
            <div>
              <div className="lc-vid">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={copy.test.image}
                >
                  <source src={copy.test.video} type="video/mp4" />
                  {copy.test.text3}
                </video>
              </div>
              <p className="lc-vcap">{copy.test.text4}</p>
              <LymphedemaVideoRow copy={copy} videos={copy.testVideos} />
            </div>

            <div>
              <ol className="lc-steps">
                <li>
                  <div>
                    <b>{copy.test.text5}</b>
                    <span>
                      {copy.test.text6}
                      <sup>
                        <a href="#s10">10</a>
                      </sup>
                      <sup>
                        <a href="#s9">9</a>
                      </sup>
                    </span>
                  </div>
                </li>
                <li>
                  <div>
                    <b>{copy.test.text7}</b>
                    <span>{copy.test.text8}</span>
                  </div>
                </li>
                <li>
                  <div>
                    <b>{copy.test.text9}</b>
                    <span>
                      {copy.test.text10}
                      <sup>
                        <a href="#s9">9</a>
                      </sup>
                    </span>
                  </div>
                </li>
                <li>
                  <div>
                    <b>{copy.test.text11}</b>
                    <span>
                      {copy.test.text12}
                      <sup>
                        <a href="#s8">8</a>
                      </sup>
                    </span>
                  </div>
                </li>
              </ol>
              <p className="lc-safe">
                <b>{copy.test.text13}</b>
                {copy.test.text14}
                <sup>
                  <a href="#s11">11</a>
                </sup>{" "}
                {copy.test.text15}
                <sup>
                  <a href="#s12">12</a>
                </sup>
              </p>
            </div>
          </div>

          <div className="lc-pat-head" id="patterns">
            <div>
              <h2>{copy.test.title2}</h2>
              <p className="lc-lead" style={{ color: "#cfc6c7" }}>
                {copy.test.text16}
                <sup>
                  <a href="#s6">6</a>
                </sup>
              </p>
            </div>
          </div>
          <ol className="lc-pats">
            <li>
              <div className="lc-pats__pl">
                <Image
                  src={copy.test.image2}
                  alt={copy.test.imageAlt}
                  width={420}
                  height={420}
                  unoptimized
                />
              </div>
              <span className="lc-pats__lvl">{copy.test.text17}</span>
              <h3>{copy.test.heading}</h3>
              <p>{copy.test.text18}</p>
            </li>
            <li>
              <div className="lc-pats__pl">
                <Image
                  src={copy.test.image3}
                  alt={copy.test.imageAlt2}
                  width={420}
                  height={420}
                  unoptimized
                />
              </div>
              <span className="lc-pats__lvl">{copy.test.text19}</span>
              <h3>{copy.test.heading2}</h3>
              <p>
                {copy.test.text20}
                <sup>
                  <a href="#s6">6</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-pats__pl">
                <Image
                  src={copy.test.image4}
                  alt={copy.test.imageAlt3}
                  width={420}
                  height={420}
                  unoptimized
                />
              </div>
              <span className="lc-pats__lvl">{copy.test.text21}</span>
              <h3>{copy.test.heading3}</h3>
              <p>
                {copy.test.text22}
                <sup>
                  <a href="#s6">6</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-pats__pl">
                <Image
                  src={copy.test.image5}
                  alt={copy.test.imageAlt4}
                  width={420}
                  height={420}
                  unoptimized
                />
              </div>
              <span className="lc-pats__lvl">{copy.test.text23}</span>
              <h3>{copy.test.heading4}</h3>
              <p>{copy.test.text24}</p>
            </li>
          </ol>
          <p className="lc-clin">
            <b>{copy.test.text25}</b>
            {copy.test.text26}
            <sup>
              <a href="#s7">7</a>
            </sup>{" "}
            {copy.test.text27}
          </p>
        </div>
      </section>

      <section className="lc-band" id="methods" aria-labelledby="h-methods">
        <div className="wrap">
          <div className="lc-sec-head">
            <h2 id="h-methods">{copy.methods.title}</h2>
            <p className="lc-lead">{copy.methods.text}</p>
          </div>
          <ol className="lc-methods">
            <li>
              <div className="lc-methods__num">
                <span className="lc-methods__when">{copy.methods.text2}</span>
              </div>
              <h3>{copy.methods.heading}</h3>
              <p>{copy.methods.text3}</p>
              <p className="lc-methods__forc">
                <b>{copy.methods.text4}</b>
                {copy.methods.text5}
                <sup>
                  <a href="#s8">8</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-methods__num">
                <span className="lc-methods__when">{copy.methods.text6}</span>
              </div>
              <h3>{copy.methods.heading2}</h3>
              <p>{copy.methods.text7}</p>
              <p className="lc-methods__forc">
                <b>{copy.methods.text8}</b>
                {copy.methods.text9}
                <sup>
                  <a href="#s7">7</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-methods__num">
                <span className="lc-methods__when">{copy.methods.text10}</span>
              </div>
              <h3>{copy.methods.heading3}</h3>
              <p>{copy.methods.text11}</p>
              <p className="lc-methods__forc">
                <b>{copy.methods.text12}</b>
                {copy.methods.text13}
                <sup>
                  <a href="#s13">13</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-methods__num">
                <span className="lc-methods__when">{copy.methods.text14}</span>
              </div>
              <h3>{copy.methods.heading4}</h3>
              <p>{copy.methods.text15}</p>
              <p className="lc-methods__forc">
                <b>{copy.methods.text16}</b>
                {copy.methods.text17}
                <sup>
                  <a href="#s18">18</a>
                </sup>
                <sup>
                  <a href="#s14">14</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-methods__num">
                <span className="lc-methods__when">{copy.methods.text18}</span>
              </div>
              <h3>{copy.methods.heading5}</h3>
              <p>{copy.methods.text19}</p>
              <p className="lc-methods__forc">
                <b>{copy.methods.text20}</b>
                {copy.methods.text21}
                <sup>
                  <a href="#s15">15</a>
                </sup>{" "}
                {copy.methods.text22}
                <sup>
                  <a href="#s16">16</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-methods__num">
                <span className="lc-methods__when">{copy.methods.text23}</span>
              </div>
              <h3>{copy.methods.heading6}</h3>
              <p>{copy.methods.text24}</p>
              <p className="lc-methods__forc">
                <b>{copy.methods.text25}</b>
                {copy.methods.text26}
                <sup>
                  <a href="#s17">17</a>
                </sup>{" "}
                {copy.methods.text27}
                <sup>
                  <a href="#s9">9</a>
                </sup>
              </p>
            </li>
          </ol>
          <div className="lc-supports">
            <b>{copy.methods.text28}</b>
            <span className="lc-chip">{copy.methods.text29}</span>
            <span className="lc-chip">{copy.methods.text30}</span>
            <span className="lc-chip">{copy.methods.text31}</span>
            <span className="lc-chip">{copy.methods.text32}</span>
            <span className="lc-chip">{copy.methods.text33}</span>
          </div>
          <p className="lc-ythead">{copy.methods.text34}</p>
          <LymphedemaVideoRow copy={copy} videos={copy.methodsVideos} />
        </div>
      </section>

      <section
        className="lc-band lc-band--blue"
        id="irillic"
        aria-labelledby="h-irillic"
      >
        <div className="wrap lc-help-grid">
          <div>
            <h2 id="h-irillic">{copy.irillic.title}</h2>
            <p className="lc-lead" style={{ color: "#eaf7fd" }}>
              {copy.irillic.text}
            </p>
            <p className="lc-quote">
              {copy.irillic.text2}
              <small>{copy.irillic.text3}</small>
            </p>
            <p className="lc-ythead">{copy.irillic.text4}</p>
            <LymphedemaVideoRow
              copy={copy}
              singleColumn
              videos={copy.irillicVideos}
            />
          </div>
          <ul className="lc-help">
            <li>
              <h3>{copy.irillic.heading}</h3>
              <p>{copy.irillic.text5}</p>
            </li>
            <li>
              <h3>{copy.irillic.heading2}</h3>
              <p>{copy.irillic.text6}</p>
            </li>
            <li>
              <h3>{copy.irillic.heading3}</h3>
              <p>
                {copy.irillic.text7}
                <sup>
                  <a href="#s9" style={{ color: "#fff" }}>
                    9
                  </a>
                </sup>
              </p>
            </li>
            <li>
              <h3>{copy.irillic.heading4}</h3>
              <p>{copy.irillic.text8}</p>
            </li>
          </ul>
        </div>
      </section>

      <GallerySection copy={copy} />
      <VoicesAndScreeningSection copy={copy} />

      <section className="lc-band lc-src" id="sources" aria-labelledby="h-src">
        <div className="wrap">
          <h2
            id="h-src"
            style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.01em" }}
          >
            {copy.sources.title}
          </h2>
          <ol>
            <li id="s1">
              {copy.sources.listItem}{" "}
              <a href={copy.sources.href}>{copy.sources.linkLabel}</a>
            </li>
            <li id="s2">
              {copy.sources.listItem2}{" "}
              <a href={copy.sources.href2}>{copy.sources.linkLabel2}</a>
            </li>
            <li id="s3">
              {copy.sources.listItem3}{" "}
              <a href={copy.sources.href3}>{copy.sources.linkLabel3}</a>
            </li>
            <li id="s4">
              {copy.sources.listItem4}{" "}
              <a href={copy.sources.href4}>{copy.sources.linkLabel4}</a>
            </li>
            <li id="s5">
              {copy.sources.listItem5}{" "}
              <a href={copy.sources.href5}>{copy.sources.linkLabel5}</a>
            </li>
            <li id="s6">
              {copy.sources.listItem6}{" "}
              <a href={copy.sources.href6}>{copy.sources.linkLabel6}</a>
            </li>
            <li id="s7">
              {copy.sources.listItem7}{" "}
              <a href={copy.sources.href7}>{copy.sources.linkLabel7}</a>
            </li>
            <li id="s8">
              {copy.sources.listItem8}{" "}
              <a href={copy.sources.href8}>{copy.sources.linkLabel8}</a>
            </li>
            <li id="s9">
              {copy.sources.listItem9}{" "}
              <a href={copy.sources.href9}>{copy.sources.linkLabel9}</a>
            </li>
            <li id="s10">
              {copy.sources.listItem10}{" "}
              <a href={copy.sources.href10}>{copy.sources.linkLabel10}</a>
            </li>
            <li id="s11">
              {copy.sources.listItem11}{" "}
              <a href={copy.sources.href11}>{copy.sources.linkLabel11}</a>
            </li>
            <li id="s12">
              {copy.sources.listItem12}{" "}
              <a href={copy.sources.href12}>{copy.sources.linkLabel12}</a>
            </li>
            <li id="s13">
              {copy.sources.listItem13}{" "}
              <a href={copy.sources.href13}>{copy.sources.linkLabel13}</a>
            </li>
            <li id="s14">
              {copy.sources.listItem14}{" "}
              <a href={copy.sources.href14}>{copy.sources.linkLabel14}</a>
            </li>
            <li id="s15">
              {copy.sources.listItem15}{" "}
              <a href={copy.sources.href15}>{copy.sources.linkLabel15}</a>
            </li>
            <li id="s16">
              {copy.sources.listItem16}{" "}
              <a href={copy.sources.href16}>{copy.sources.linkLabel16}</a>
            </li>
            <li id="s17">
              {copy.sources.listItem17}{" "}
              <a href={copy.sources.href17}>{copy.sources.linkLabel17}</a>
            </li>
            <li id="s18">
              {copy.sources.listItem18}{" "}
              <a href={copy.sources.href18}>{copy.sources.linkLabel18}</a>
            </li>
          </ol>
          <p className="lc-disc">{copy.sources.text}</p>
        </div>
      </section>
    </main>
  );
}
