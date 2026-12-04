import type { Metadata } from "next";
import Image from "next/image";
import {
  GallerySection,
  HeroLensToggle,
  LymphedemaVideoRow,
  VoicesAndScreeningSection,
} from "@/components/shared/lymphedema-corner-view";

export const metadata: Metadata = {
  title: "Lymphedema Corner | IRILLIC",
  description:
    "Arm swelling after breast cancer (lymphedema): the early signs, how the ICG test shows lymph flow, the ways ICG is used in lymphedema care, and how IRILLIC is helping.",
};

/**
 * Frontend Lymphedema Corner page (/lymphedema-corner) for patients,
 * caregivers, and clinicians.
 */
export default function LymphedemaCornerPage() {
  return (
    <main id="main" className="lc-page">
      <section className="lc-band lc-hero" aria-labelledby="h1">
        <div className="wrap lc-hero__grid">
          <div className="lc-h-left">
            <h1 id="h1">Lymphedema Corner</h1>
            <p className="lc-h-sub">Caring for the arm after breast cancer</p>
            <p className="lc-h-intro">
              About 1 in 5 women develop swelling in the arm after breast cancer
              treatment.
              <sup>
                <a href="#s1">1</a>
              </sup>{" "}
              It is called lymphedema, and it can start months or even years
              later.
              <sup>
                <a href="#s2">2</a>
              </sup>{" "}
              Found early, it is easier to manage, and a simple light-based test
              can show changes in lymph flow before the arm looks swollen.
              <sup>
                <a href="#s8">8</a>
              </sup>
            </p>
            <div className="lc-cta">
              <a className="lc-btn lc-btn--red" href="#signs">
                Know the early signs
              </a>
              <a className="lc-btn lc-btn--ink" href="#ask">
                Ask about screening
              </a>
            </div>
            <p className="lc-doc-link">
              Doctor or therapist?{" "}
              <a href="#methods">See how ICG is used in lymphedema care</a>
            </p>
          </div>
          <HeroLensToggle />
        </div>
      </section>

      <section className="lc-band" aria-label="Key facts">
        <div className="wrap lc-facts">
          <div className="lc-fact">
            <b>1 in 5</b>
            <p>
              women develop arm lymphedema after breast cancer treatment.
              <sup>
                <a href="#s1">1</a>
              </sup>
            </p>
          </div>
          <div className="lc-fact">
            <b>Months or years</b>
            <p>
              after treatment is when it can appear, and the risk stays for
              life. Keep watching.
              <sup>
                <a href="#s2">2</a>
              </sup>
            </p>
          </div>
          <div className="lc-fact">
            <b>1,92,020</b>
            <p>
              women in India were diagnosed with breast cancer in 2022.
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
            <h2 id="h-what">What is lymphedema?</h2>
            <p className="lc-lead">
              Your body has a network of thin channels that carries a clear
              fluid called lymph away from your tissues. On its way, lymph
              passes through small glands called lymph nodes. Many of the nodes
              that drain your arm sit in your armpit.
            </p>
            <p style={{ marginTop: 14 }}>
              Breast cancer surgery often removes some of these nodes to check
              for cancer, and radiation can scar the area.
              <sup>
                <a href="#s2">2</a>
              </sup>{" "}
              With fewer working pathways, lymph from the arm can back up. The
              fluid collects, and the arm, hand, breast or chest swells. That
              swelling is lymphedema.
            </p>
            <p style={{ marginTop: 14 }}>
              It is a known side effect of treatment, not something you did
              wrong. It cannot be cured yet, but it can be managed, and
              treatment works better when it starts early.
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
              <h3>Before treatment</h3>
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
                  Hand and arm
                  <br />
                  collect lymph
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
                  Armpit lymph
                  <br />
                  nodes filter it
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
                  Back into the
                  <br />
                  blood stream
                </div>
              </div>
            </div>

            <div className="lc-flowrow lc-flowrow--after">
              <h3>After surgery or radiation to the armpit</h3>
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
                  Fluid collects:
                  <br />
                  the arm swells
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
                  Fewer nodes
                  <br />
                  and channels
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
                  Less lymph
                  <br />
                  gets through
                </div>
              </div>
              <p>
                The ICG test shows exactly where lymph is still flowing and
                where it is backing up.
              </p>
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
            <h2 id="h-signs">Early signs to watch for</h2>
            <p className="lc-lead">
              Changes are often small at first, and you may notice them before
              anyone else can see them. Check the arm on the side of your
              surgery.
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
                  <b>Bangles, rings or a watch feel tighter</b>
                  <span>on one side, or leave marks on the skin.</span>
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
                  <b>A heavy, full or tight feeling</b>
                  <span>in the arm, hand, breast, chest or back.</span>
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
                  <b>A sleeve or blouse feels tight</b>
                  <span>on one arm only.</span>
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
                  <b>Skin feels tight or thicker</b>
                  <span>than on the other arm.</span>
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
                  <b>Aching, or the arm moves less easily</b>
                  <span>than it used to.</span>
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
                  <b>Pain, redness or warmth</b>
                  <span>
                    in the arm or hand. With fever, see a doctor the same day.
                  </span>
                </div>
              </li>
            </ul>

            <aside className="lc-risk">
              <h3>Who is at higher risk?</h3>
              <ul>
                <li>
                  Women who had lymph nodes removed from the armpit (axillary
                  dissection) are about four times more likely to get it than
                  women who had a sentinel node biopsy.
                  <sup>
                    <a href="#s1">1</a>
                  </sup>
                </li>
                <li>
                  Radiation to the armpit lymph nodes.
                  <sup>
                    <a href="#s2">2</a>
                  </sup>
                </li>
                <li>
                  Infection or injury in the arm on the treated side.
                  <sup>
                    <a href="#s5">5</a>
                  </sup>
                </li>
                <li>
                  Higher body weight. Staying active and at a healthy weight may
                  lower the risk.
                  <sup>
                    <a href="#s5">5</a>
                  </sup>
                </li>
              </ul>
            </aside>
          </div>
          <div className="lc-callout">
            <span>
              <b>Noticed any of these?</b> Tell your breast surgeon or
              oncologist. Any swelling should be checked by a doctor right away.
              <sup>
                <a href="#s5">5</a>
              </sup>
            </span>
            <a className="lc-btn lc-btn--red" href="#ask">
              Ask about screening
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
            <h2 id="h-test">The ICG test: seeing lymph flow with light</h2>
            <p className="lc-lead" style={{ color: "#cfc6c7" }}>
              ICG lymphography is a quick, safe way to map the lymph channels,
              with no radioactive exposure.
              <sup>
                <a href="#s9">9</a>
              </sup>{" "}
              This is how it works.
            </p>
          </div>
          <div className="lc-test-grid">
            <div>
              <div className="lc-vid">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster="/images/lymphedema-corner/ly-screening.jpg"
                >
                  <source
                    src="/images/lymphedema-corner/ly-screening.mp4"
                    type="video/mp4"
                  />
                  Your browser cannot play this video.
                </video>
              </div>
              <p className="lc-vcap">
                Early lymphedema screening with IRILLIC .nm: stages 0 to 3 in
                women after breast cancer surgery. Video: Dr. Ashok B. C.,
                Manipal Lymphoedema Clinic, Manipal Hospital Bangalore.
              </p>
              <LymphedemaVideoRow
                videos={[
                  {
                    yt: "PoTOEWBX6wE",
                    title: "A normal arm and an affected arm, scanned with ICG",
                    meta: "IRILLIC .nm · 1:20",
                  },
                  {
                    yt: "ncUN94aMmjY",
                    title: "New to fluorescence imaging? Our video for patients",
                    meta: "IRILLIC · 1:47",
                  },
                ]}
              />
            </div>

            <div>
              <ol className="lc-steps">
                <li>
                  <div>
                    <b>A few tiny injections</b>
                    <span>
                      A small amount of ICG, a green dye used in medicine since
                      1959, goes just under the skin between your fingers and at
                      the wrist. You feel small pinpricks.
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
                    <b>Lymph carries the dye</b>
                    <span>
                      Your lymph channels pick up the dye and carry it up the
                      arm, the same way they carry lymph.
                    </span>
                  </div>
                </li>
                <li>
                  <div>
                    <b>The camera shows the pathways</b>
                    <span>
                      In a dimly lit room, a near-infrared camera held above your
                      arm shows the channels glowing on a screen. There is no
                      radiation.
                      <sup>
                        <a href="#s9">9</a>
                      </sup>
                    </span>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Your doctor reads the pattern</b>
                    <span>
                      Healthy channels look like clear lines. Backflow patterns
                      show where lymph is getting stuck, often before the arm
                      looks swollen.
                      <sup>
                        <a href="#s8">8</a>
                      </sup>
                    </span>
                  </div>
                </li>
              </ol>
              <p className="lc-safe">
                <b>Is it safe?</b> Reactions to ICG are very rare.
                <sup>
                  <a href="#s11">11</a>
                </sup>{" "}
                ICG contains a small amount of iodide, so tell your doctor if
                you have ever reacted to a dye or have an iodine allergy.
                <sup>
                  <a href="#s12">12</a>
                </sup>
              </p>
            </div>
          </div>

          <div className="lc-pat-head" id="patterns">
            <div>
              <h2>What the patterns mean</h2>
              <p className="lc-lead" style={{ color: "#cfc6c7" }}>
                As lymphedema progresses, the picture changes from clear lines
                to spreading backflow.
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
                  src="/images/lymphedema-corner/ly-linear.jpg"
                  alt="Linear pattern: clear, straight glowing lymph channels"
                  width={420}
                  height={420}
                  unoptimized
                />
              </div>
              <span className="lc-pats__lvl">Healthy</span>
              <h3>Linear</h3>
              <p>Clear, straight channels carrying lymph up the arm.</p>
            </li>
            <li>
              <div className="lc-pats__pl">
                <Image
                  src="/images/lymphedema-corner/ly-splash.jpg"
                  alt="Splash pattern: twisted channels with lymph starting to spill into the skin"
                  width={420}
                  height={420}
                  unoptimized
                />
              </div>
              <span className="lc-pats__lvl">Early sign</span>
              <h3>Splash</h3>
              <p>
                Channels twist and lymph starts to spill back into the skin. At
                this stage, the change can often be reversed.
                <sup>
                  <a href="#s6">6</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-pats__pl">
                <Image
                  src="/images/lymphedema-corner/ly-stardust.jpg"
                  alt="Stardust pattern: scattered bright spots of lymph backflow"
                  width={420}
                  height={420}
                  unoptimized
                />
              </div>
              <span className="lc-pats__lvl">Valve damage</span>
              <h3>Stardust</h3>
              <p>
                Scattered spots where lymph is flowing backwards. Harder to
                reverse.
                <sup>
                  <a href="#s6">6</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-pats__pl">
                <Image
                  src="/images/lymphedema-corner/ly-diffuse.jpg"
                  alt="Diffuse pattern: lymph spread widely through the skin"
                  width={420}
                  height={420}
                  unoptimized
                />
              </div>
              <span className="lc-pats__lvl">Severe</span>
              <h3>Diffuse</h3>
              <p>
                Lymph has spread widely through the skin, with damaged valves
                and channels.
              </p>
            </li>
          </ol>
          <p className="lc-clin">
            <b>For clinicians:</b> these dermal backflow patterns underpin the
            Arm Dermal Backflow (ADB) and MD Anderson staging systems, both
            graded 0 to 5.
            <sup>
              <a href="#s7">7</a>
            </sup>{" "}
            Images: IRILLIC .nm HD.
          </p>
        </div>
      </section>

      <section className="lc-band" id="methods" aria-labelledby="h-methods">
        <div className="wrap">
          <div className="lc-sec-head">
            <h2 id="h-methods">How ICG helps, from first check to follow-up</h2>
            <p className="lc-lead">
              Six ways doctors and therapists use ICG in lymphedema care. Each
              one is explained in simple words, with a note for clinicians.
            </p>
          </div>
          <ol className="lc-methods">
            <li>
              <div className="lc-methods__num">
                <span className="lc-methods__when">After surgery</span>
              </div>
              <h3>Screening before swelling shows</h3>
              <p>
                A check of lymph flow in the months after breast cancer surgery
                can pick up changes before the arm swells, when care is
                simplest.
              </p>
              <p className="lc-methods__forc">
                <b>For clinicians:</b> ICG lymphography detects lymphatic
                disorder before circumference change. In one cohort,
                ICG-positive patients went on to develop lymphedema far more
                often (19.1% vs 2.4%).
                <sup>
                  <a href="#s8">8</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-methods__num">
                <span className="lc-methods__when">Diagnosis</span>
              </div>
              <h3>Finding the stage</h3>
              <p>
                The pattern shows how far lymphedema has progressed, which helps
                your doctor choose the right care for you.
              </p>
              <p className="lc-methods__forc">
                <b>For clinicians:</b> linear, splash, stardust and diffuse
                patterns; ADB and MD Anderson stages 0 to 5.
                <sup>
                  <a href="#s7">7</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-methods__num">
                <span className="lc-methods__when">Before surgery</span>
              </div>
              <h3>Planning lymphatic surgery</h3>
              <p>
                If an operation could help, ICG maps the channels that still
                work, so the surgeon knows where to make small cuts.
              </p>
              <p className="lc-methods__forc">
                <b>For clinicians:</b> pre-operative mapping of functional
                linear channels for lymphovenous anastomosis (LVA); ICG
                lymphography is the reference standard for target lymphatics.
                <sup>
                  <a href="#s13">13</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-methods__num">
                <span className="lc-methods__when">In the operating room</span>
              </div>
              <h3>Guiding the surgeon</h3>
              <p>
                During surgery, the camera helps the surgeon find working
                channels, and protect healthy drainage when lymph nodes are moved
                from elsewhere in the body.
              </p>
              <p className="lc-methods__forc">
                <b>For clinicians:</b> intra-operative navigation for LVA;
                reverse lymphatic mapping to preserve donor-site drainage in
                vascularised lymph node transfer (VLNT).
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
                <span className="lc-methods__when">Therapy</span>
              </div>
              <h3>Guiding lymphatic massage</h3>
              <p>
                Some lymphedema therapists use the ICG map to guide a special
                massage, manual lymph drainage, along the routes that still
                drain.
              </p>
              <p className="lc-methods__forc">
                <b>For clinicians:</b> fluoroscopy-guided MLD (&ldquo;fill and
                flush&rdquo;) maps working and alternative routes and needs
                specific training.
                <sup>
                  <a href="#s15">15</a>
                </sup>{" "}
                Evidence of added benefit over standard MLD is still mixed.
                <sup>
                  <a href="#s16">16</a>
                </sup>
              </p>
            </li>
            <li>
              <div className="lc-methods__num">
                <span className="lc-methods__when">Follow-up</span>
              </div>
              <h3>Checking how treatment is working</h3>
              <p>
                Repeat scans show how lymph flow changes after treatment, and
                the same report can travel with you between clinics.
              </p>
              <p className="lc-methods__forc">
                <b>For clinicians:</b> post-operative evaluation of LVA results;
                <sup>
                  <a href="#s17">17</a>
                </sup>{" "}
                a standardised ICG reporting format avoids repeat testing when
                patients change centres.
                <sup>
                  <a href="#s9">9</a>
                </sup>
              </p>
            </li>
          </ol>
          <div className="lc-supports">
            <b>IRILLIC .nm HD supports</b>
            <span className="lc-chip">Lymphedema screening</span>
            <span className="lc-chip">Early detection and management</span>
            <span className="lc-chip">Lymphography patterns</span>
            <span className="lc-chip">
              Surgical navigation and treatment planning
            </span>
            <span className="lc-chip">Mapping for LVA and VLNT</span>
          </div>
          <p className="lc-ythead">For clinicians, on our YouTube channel</p>
          <LymphedemaVideoRow
            videos={[
              {
                yt: "4EMkv67wL9M",
                title: "Surgical management of post-mastectomy lymphedema",
                meta: "Webinar · Dr. Ashok B. C. · 17:54",
                restricted: true,
                light: true,
              },
              {
                yt: "qd8bJLrzeoA",
                title: "Use of ICG in oncoplastic breast surgeries",
                meta: "Webinar · 44:36",
                light: true,
              },
            ]}
          />
        </div>
      </section>

      <section
        className="lc-band lc-band--blue"
        id="irillic"
        aria-labelledby="h-irillic"
      >
        <div className="wrap lc-help-grid">
          <div>
            <h2 id="h-irillic">How IRILLIC is helping</h2>
            <p className="lc-lead" style={{ color: "#eaf7fd" }}>
              Lymphedema can stay with a woman for the rest of her life. We want
              an early check to be a routine part of life after breast cancer,
              in every city, not only in a few big hospitals.
            </p>
            <p className="lc-quote">
              See Her, Not the Disease.
              <small>
                From Beyond the Patient, IRILLIC&rsquo;s breast cancer awareness
                campaign
              </small>
            </p>
            <p className="lc-ythead">Watch the Beyond the Patient videos</p>
            <LymphedemaVideoRow
              singleColumn
              videos={[
                {
                  yt: "iugF9UbbOXc",
                  title: "What every family should know about breast cancer",
                  meta: "Prof. Chintamani, Sir Ganga Ram Hospital, New Delhi · 12:51",
                },
                {
                  yt: "V7tl36ugdZc",
                  title:
                    "Fluorescence imaging in breast surgery and reconstruction",
                  meta: "Dr. Ashutosh Mishra, AIIMS New Delhi · 3:19",
                },
              ]}
            />
          </div>
          <ul className="lc-help">
            <li>
              <h3>Imaging made in India</h3>
              <p>
                IRILLIC .nm HD fluorescence imaging is designed and made in
                India. It shows lymphatic damage in real time and helps doctors
                detect and manage lymphedema early.
              </p>
            </li>
            <li>
              <h3>An affordable, radiation-free test</h3>
              <p>
                ICG is safe, economical and widely available, and the test needs
                no radioactive tracer or nuclear medicine set-up.
              </p>
            </li>
            <li>
              <h3>One way to read every scan</h3>
              <p>
                Surgeons at Manipal Hospital, Bangalore, built a standard ICG
                reporting format using the IRILLIC .nm system. Three clinicians
                agreed on 98.7% of findings, and patients carry the report to
                every review.
                <sup>
                  <a href="#s9" style={{ color: "#fff" }}>
                    9
                  </a>
                </sup>
              </p>
            </li>
            <li>
              <h3>Screening camps and clinics</h3>
              <p>
                With hospital partners, we take lymphedema screening and patient
                clinics to more women. See the photos below.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <GallerySection />
      <VoicesAndScreeningSection />

      <section className="lc-band lc-src" id="sources" aria-labelledby="h-src">
        <div className="wrap">
          <h2
            id="h-src"
            style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.01em" }}
          >
            Sources
          </h2>
          <ol>
            <li id="s1">
              DiSipio T, et al. Incidence of unilateral arm lymphoedema after
              breast cancer: a systematic review and meta-analysis. Lancet Oncol
              2013.{" "}
              <a href="https://doi.org/10.1016/S1470-2045(13)70076-7">
                doi.org/10.1016/S1470-2045(13)70076-7
              </a>
            </li>
            <li id="s2">
              Johns Hopkins Medicine. Breast cancer: lymphedema after treatment.{" "}
              <a href="https://www.hopkinsmedicine.org/health/conditions-and-diseases/breast-cancer/breast-cancer-lymphedema-after-treatment">
                hopkinsmedicine.org
              </a>
            </li>
            <li id="s3">
              World Cancer Research Fund. Breast cancer statistics, GLOBOCAN
              2022.{" "}
              <a href="https://www.wcrf.org/preventing-cancer/cancer-statistics/breast-cancer-statistics/">
                wcrf.org
              </a>
            </li>
            <li id="s4">
              Susan G. Komen. Lymphedema: signs and symptoms.{" "}
              <a href="https://www.komen.org/breast-cancer/survivorship/health-concerns/lymphedema/">
                komen.org
              </a>
            </li>
            <li id="s5">
              University Hospitals. Breast cancer: lymphedema after treatment.{" "}
              <a href="https://www.uhhospitals.org/health-information/health-and-wellness-library/article/adult-diseases-and-conditions-v0/lymphedema-following-a-mastectomy">
                uhhospitals.org
              </a>
            </li>
            <li id="s6">
              Yamamoto T. Near-infrared fluorescent lymphography. Springer, 2017.{" "}
              <a href="https://rd.springer.com/chapter/10.1007/978-3-319-52423-8_26">
                springer.com
              </a>
            </li>
            <li id="s7">
              Prospective validation of indocyanine green lymphangiography
              staging of breast cancer-related lymphedema. Cancers 2021.{" "}
              <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8063087">
                PMC8063087
              </a>
            </li>
            <li id="s8">
              Using ICG lymphography to screen breast cancer patients at high
              risk for lymphedema. Diagnostics 2022.{" "}
              <a href="https://pubmed.ncbi.nlm.nih.gov/35454031/">
                PubMed 35454031
              </a>
            </li>
            <li id="s9">
              Chandrappa AB, et al. A novel way of standardization of ICG
              lymphangiography reporting. Indian J Plast Surg
              2020;53(3):377&ndash;380. Manipal Hospital, Bangalore, using the
              IRILLIC .nm fluorescence imaging system.{" "}
              <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7775219">
                PMC7775219
              </a>
            </li>
            <li id="s10">
              IC-Green (indocyanine green) prescribing information. US FDA.{" "}
              <a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/011525Orig1s042lbl.pdf">
                accessdata.fda.gov
              </a>
            </li>
            <li id="s11">
              Safety of indocyanine green for sentinel lymph node mapping in
              endometrial cancer. Int J Gynecol Cancer 2024.{" "}
              <a href="https://pubmed.ncbi.nlm.nih.gov/38088181/">
                PubMed 38088181
              </a>
            </li>
            <li id="s12">
              Papadia A. Are allergic reactions to indocyanine green really that
              uncommon? Obstet Gynecol Rep 2017.{" "}
              <a href="https://boris.unibe.ch/111339/1/OGR-1-111.pdf">
                boris.unibe.ch
              </a>
            </li>
            <li id="s13">
              Preoperative imaging for lymphaticovenous anastomosis. Radiology
              2022.{" "}
              <a href="https://pubs.rsna.org/doi/10.1148/radiol.212351">
                pubs.rsna.org
              </a>
            </li>
            <li id="s14">
              Reverse lymphatic mapping in vascularised lymph node transfer. J
              Vasc Surg Venous Lymphat Disord 2024.{" "}
              <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11523469">
                PMC11523469
              </a>
            </li>
            <li id="s15">
              Cancer Research UK. Fluoroscopy guided manual lymphatic drainage.{" "}
              <a href="https://www.cancerresearchuk.org/about-cancer/coping/physically/lymphoedema-and-cancer/treating/massage-manual-lymphatic-drainage/fluoroscopy-guided">
                cancerresearchuk.org
              </a>
            </li>
            <li id="s16">
              Devoogdt N, et al. The effectiveness of fluoroscopy-guided manual
              lymph drainage as part of decongestive lymphatic therapy in breast
              cancer-related lymphoedema: a randomised controlled trial. Cancers
              2023.{" "}
              <a href="https://www.mdpi.com/2072-6694/15/5/1545">mdpi.com</a>
            </li>
            <li id="s17">
              Application of imaging in lymphedema surgical therapies. Gland
              Surg 2020.{" "}
              <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7225487">
                PMC7225487
              </a>
            </li>
            <li id="s18">
              Yamamoto T, et al. Indocyanine green lymphography: pre- and
              intra-operative navigation for lymphatic supermicrosurgery.
              Springer.{" "}
              <a href="https://link.springer.com/chapter/10.1007/978-4-431-55528-5_41">
                springer.com
              </a>
            </li>
          </ol>
          <p className="lc-disc">
            This page is for awareness. It is not medical advice. Please talk
            to your doctor about your own care.
          </p>
        </div>
      </section>
    </main>
  );
}
