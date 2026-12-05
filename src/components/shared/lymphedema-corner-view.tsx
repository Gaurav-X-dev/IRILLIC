"use client";

import type { NewRouteContent } from "@/validations/new-route-content";

type PageCopy = NewRouteContent<"lymphedema-corner">;

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { normalizeEducationPhone } from "@/lib/education-phone";

interface VideoCardItem {
  yt: string;
  title: string;
  meta: string;
  restricted?: boolean;
  light?: boolean;
}

const CAT_LABELS: Record<string, string> = {
  screening: "Lymphedema screening",
  clinic: "Patient clinic discussion",
  inclinic: "In-clinic conversation",
};

const ROLE_LABELS: Record<string, string> = {
  patient: "Woman after breast cancer treatment",
  family: "Family member or caregiver",
  doctor: "Doctor",
  therapist: "Lymphedema therapist or physiotherapist",
  hospital: "Hospital or clinic team",
};

const CLINICIAN_ROLES = new Set(["doctor", "therapist", "hospital"]);

/**
 * Interactive Colour/Mono camera view toggle for the Hero ICG lymphography lens.
 */
export function HeroLensToggle({ copy }: { copy: PageCopy }) {
  const [view, setView] = useState<"colour" | "mono">("colour");

  return (
    <figure className="lc-lensfig">
      <div className="lc-lens">
        <Image
          src={
            view === "colour"
              ? copy.lensAndPlayer.image
              : copy.lensAndPlayer.image2
          }
          width={640}
          height={640}
          alt={copy.lensAndPlayer.imageAlt}
          unoptimized
        />
        <span
          className="lc-pin"
          style={{ left: "33%", top: "71%" }}
          aria-hidden="true"
        >
          1
        </span>
        <span
          className="lc-pin"
          style={{ left: "47%", top: "37%" }}
          aria-hidden="true"
        >
          2
        </span>
      </div>
      <div className="lc-seg" aria-label="Camera view">
        <button
          type="button"
          aria-pressed={view === "colour"}
          onClick={() => setView("colour")}
        >
          {copy.lensAndPlayer.linkLabel}
        </button>
        <button
          type="button"
          aria-pressed={view === "mono"}
          onClick={() => setView("mono")}
        >
          {copy.lensAndPlayer.linkLabel2}
        </button>
      </div>
      <ol className="lc-legend">
        <li>
          <b>1</b>
          <span>{copy.lensAndPlayer.text}</span>
        </li>
        <li>
          <b>2</b>
          <span>{copy.lensAndPlayer.text2}</span>
        </li>
        <li className="lc-cam">
          <b aria-hidden="true">{copy.lensAndPlayer.text3}</b>
          <span>{copy.lensAndPlayer.text4}</span>
        </li>
      </ol>
      <figcaption className="lc-credit">
        {copy.lensAndPlayer.caption}
      </figcaption>
    </figure>
  );
}

/**
 * YouTube video cards row with an in-page modal player (restricted videos open on YouTube).
 */
export function LymphedemaVideoRow({
  videos,
  copy,
  singleColumn = false,
}: {
  videos: VideoCardItem[];
  copy: PageCopy;
  singleColumn?: boolean;
}) {
  const [activeVideo, setActiveVideo] = useState<{
    yt: string;
    title: string;
  } | null>(null);
  const [broken, setBroken] = useState<Set<string>>(() => new Set());
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeVideo) {
      if (!dialog.open && dialog.showModal) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeVideo]);

  return (
    <>
      <div className={`lc-ytrow${singleColumn ? " lc-ytrow--one" : ""}`}>
        {videos.map((v) => (
          <a
            key={v.yt}
            className={`lc-ytc${v.light ? " lc-ytc--lt" : ""}`}
            href={`https://www.youtube.com/watch?v=${encodeURIComponent(v.yt)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (v.restricted || !dialogRef.current?.showModal) return;
              e.preventDefault();
              setActiveVideo({ yt: v.yt, title: v.title });
            }}
          >
            <span className="lc-ytc__th">
              {!broken.has(v.yt) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`https://i.ytimg.com/vi/${encodeURIComponent(v.yt)}/mqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  onError={() => setBroken((prev) => new Set(prev).add(v.yt))}
                />
              ) : null}
              <svg viewBox="0 0 34 34" aria-hidden="true">
                <circle cx="17" cy="17" r="17" fill="#da2128" />
                <path d="M13.5 10.5v13l10-6.5z" fill="#fff" />
              </svg>
            </span>
            <span>
              <b>{v.title}</b>
              <span>{v.meta}</span>
            </span>
          </a>
        ))}
      </div>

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
              {copy.player.linkLabel}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

function GalleryArtwork({ cat }: { cat: string }) {
  if (cat === "screening") {
    return (
      <svg viewBox="0 0 400 300" aria-hidden="true">
        <rect width="400" height="300" fill="#fcecf1" />
        <path
          d="M40 210c60-30 140-40 230-36l70 4v52l-70-2c-80-2-160 8-230 34z"
          fill="#f3d3c7"
        />
        <circle cx="250" cy="108" r="58" fill="#120304" />
        <path
          d="M226 130c8-20 14-40 26-58M246 134c6-18 14-34 26-46"
          stroke="#3ee08a"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          opacity=".9"
        />
        <path d="M250 166v18" stroke="#120304" strokeWidth="6" />
      </svg>
    );
  }
  if (cat === "clinic") {
    return (
      <svg viewBox="0 0 400 300" aria-hidden="true">
        <rect width="400" height="300" fill="#eef7fc" />
        <g fill="#0091d0" opacity=".85">
          <circle cx="120" cy="120" r="26" />
          <path d="M78 230c4-46 80-46 84 0z" />
        </g>
        <g fill="#b4235a" opacity=".85">
          <circle cx="200" cy="110" r="28" />
          <path d="M154 230c4-50 88-50 92 0z" />
        </g>
        <g fill="#120304" opacity=".8">
          <circle cx="282" cy="120" r="26" />
          <path d="M240 230c4-46 80-46 84 0z" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true">
      <rect width="400" height="300" fill="#fff6e8" />
      <g fill="#b4235a" opacity=".85">
        <circle cx="135" cy="118" r="30" />
        <path d="M85 236c4-54 96-54 100 0z" />
      </g>
      <g fill="#0091d0" opacity=".85">
        <circle cx="265" cy="118" r="30" />
        <path d="M215 236c4-54 96-54 100 0z" />
      </g>
      <path
        d="M178 92h44a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10h-26l-12 10v-10h-6a10 10 0 0 1-10-10v-16a10 10 0 0 1 10-10z"
        fill="#fff"
        stroke="#120304"
        strokeWidth="2"
      />
    </svg>
  );
}

/**
 * Filterable screening camps & clinic photo gallery.
 */
export function GallerySection({ copy }: { copy: PageCopy }) {
  const [cat, setCat] = useState("all");
  const visible =
    cat === "all"
      ? copy.galleryItems
      : copy.galleryItems.filter((g) => g.cat === cat);

  return (
    <section className="lc-band" id="moments" aria-labelledby="h-moments">
      <div className="wrap">
        <div className="lc-sec-head">
          <h2 id="h-moments">{copy.moments.title}</h2>
          <p className="lc-lead">{copy.moments.text}</p>
        </div>
        <div className="lc-gtabs" role="group" aria-label="Filter photos">
          {[
            { id: "all", label: "All" },
            { id: "screening", label: "Lymphedema screening" },
            { id: "clinic", label: "Patient clinic discussions" },
            { id: "inclinic", label: "In-clinic conversations" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={cat === tab.id}
              onClick={() => setCat(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <ul className="lc-gal">
          {visible.map((item) => (
            <li key={item.caption}>
              <div className="lc-ph">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.imageAlt || item.caption}
                    fill
                    sizes="(max-width: 760px) 100vw, 350px"
                    unoptimized
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <>
                    <GalleryArtwork cat={item.cat} />
                    <span className="lc-ph__slot">
                      {copy.moments.text2}
                      {CAT_LABELS[item.cat]}
                    </span>
                  </>
                )}
              </div>
              <div>
                <b>{item.caption}</b>
                <span>
                  {item.place} &middot; {item.date}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <p className="lc-consentnote">{copy.moments.text3}</p>
      </div>
    </section>
  );
}

/**
 * Voices from the clinic + Share your story trigger, paired with the Screening Ask Form.
 */
export function VoicesAndScreeningSection({ copy }: { copy: PageCopy }) {
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");
  const [demo, setDemo] = useState(false);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isClinician = CLINICIAN_ROLES.has(role);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError("");

    const nextErrors: Record<string, string> = {};
    if (!role) nextErrors.role = "Please fill this in.";
    if (!name.trim()) nextErrors.name = "Please fill this in.";
    const mobile = normalizeEducationPhone(phone);
    if (!mobile)
      nextErrors.phone = phone.trim()
        ? "Please check the number."
        : "Please fill this in.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      nextErrors.email = email.trim()
        ? "Please check the email address."
        : "Please fill this in.";
    if (!city.trim()) nextErrors.city = "Please fill this in.";
    if (!consent) nextErrors.consent = "Please tick to continue.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const wantsDemo = demo && isClinician;
    const subject = wantsDemo
      ? "Lymphedema Corner: .nm HD demo request"
      : message.startsWith("I would like to share my story")
        ? "Lymphedema Corner: story to share"
        : "Lymphedema Corner: screening enquiry";

    const fullMessage = [
      `I am: ${ROLE_LABELS[role] ?? role}`,
      organisation.trim() ? `Hospital or clinic: ${organisation.trim()}` : "",
      wantsDemo ? "Wants a .nm HD demo for lymphedema screening" : "",
      message.trim() ? `Message: ${message.trim()}` : "",
      `City: ${city.trim()}`,
      "Page: /lymphedema-corner",
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "lymphedema-screening",
          name: name.trim(),
          email: email.trim(),
          phone: mobile ?? undefined,
          organisation: organisation.trim() || undefined,
          subject,
          message: fullMessage,
          website: honeypot,
          metadata: {
            page: "/lymphedema-corner",
            role,
            city: city.trim(),
            demo: String(wantsDemo),
            consent: String(consent),
          },
        }),
      });
      const json = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(json.error || "Your message could not be sent.");
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        `${err instanceof Error ? err.message : "Something went wrong."} Please call +91 76249 73228 or email info@irillic.com.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section
        className="lc-band lc-band--blush"
        id="stories"
        aria-labelledby="h-stories"
      >
        <div className="wrap">
          <div className="lc-sec-head">
            <h2 id="h-stories">{copy.clinicVoices.title}</h2>
            <p className="lc-lead">{copy.clinicVoices.text}</p>
          </div>
          <ul className="lc-stories">
            {copy.clinicStories.map((story) => (
              <li key={story.name} className="lc-story">
                <q>{story.quote}</q>
                <div className="lc-story__who">
                  <span className="lc-story__av">
                    <Image
                      src={story.photo}
                      alt=""
                      width={56}
                      height={56}
                      unoptimized
                    />
                  </span>
                  <span>
                    <b>{story.name}</b>
                    <span className="lc-story__role">{story.meta}</span>
                  </span>
                </div>
              </li>
            ))}
            <li className="lc-story lc-story--share">
              <h3>{copy.clinicVoices.heading}</h3>
              <p>{copy.clinicVoices.text2}</p>
              <p>
                <a
                  className="lc-btn lc-btn--red"
                  href="#ask"
                  onClick={() => setMessage("I would like to share my story.")}
                >
                  {copy.clinicVoices.linkLabel}
                </a>
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="lc-band" id="faq" aria-labelledby="h-faq">
        <div className="wrap lc-faq-grid">
          <div>
            <h2 id="h-faq">{copy.faq.title}</h2>
            <p className="lc-lead">
              {copy.faq.text}
              <a href="#ask">{copy.faq.linkLabel}</a>.
            </p>
          </div>
          <div>
            <details>
              <summary>{copy.faq.question}</summary>
              <p>
                {copy.faq.text2}
                <sup>
                  <a href="#s5">5</a>
                </sup>
              </p>
            </details>
            <details>
              <summary>{copy.faq.question2}</summary>
              <p>
                {copy.faq.text3}
                <sup>
                  <a href="#s5">5</a>
                </sup>
              </p>
            </details>
            <details>
              <summary>{copy.faq.question3}</summary>
              <p>{copy.faq.text4}</p>
            </details>
            <details>
              <summary>{copy.faq.question4}</summary>
              <p>
                {copy.faq.text5}
                <sup>
                  <a href="#s10">10</a>
                </sup>
                <sup>
                  <a href="#s11">11</a>
                </sup>{" "}
                {copy.faq.text6}
              </p>
            </details>
            <details>
              <summary>{copy.faq.question5}</summary>
              <p>
                {copy.faq.text7}
                <sup>
                  <a href="#s9">9</a>
                </sup>
              </p>
            </details>
            <details>
              <summary>{copy.faq.question6}</summary>
              <p>
                {copy.faq.text8}
                <sup>
                  <a href="#s5">5</a>
                </sup>
              </p>
            </details>
            <details>
              <summary>{copy.faq.question7}</summary>
              <p>{copy.faq.text9}</p>
            </details>
          </div>
        </div>
      </section>

      <section
        className="lc-band lc-band--canvas"
        id="ask"
        aria-labelledby="h-ask"
      >
        <div className="wrap lc-ask-grid">
          <div>
            <h2 id="h-ask">{copy.ask.title}</h2>
            <p className="lc-lead">{copy.ask.text}</p>
            <ul className="lc-ask-points">
              <li>
                <span>
                  <b>{copy.ask.text2}</b>
                  {copy.ask.text3}
                </span>
              </li>
              <li>
                <span>
                  <b>{copy.ask.text4}</b>
                  {copy.ask.text5}
                </span>
              </li>
              <li>
                <span>
                  <b>{copy.ask.text6}</b>
                  {copy.ask.text7}
                </span>
              </li>
            </ul>
          </div>

          <div className="lc-formcard">
            {submitted ? (
              <div className="lc-done">
                <svg
                  width="56"
                  height="56"
                  viewBox="0 0 56 56"
                  aria-hidden="true"
                >
                  <circle cx="28" cy="28" r="28" fill="#fde7ef" />
                  <path
                    d="M18 29l7 7 13-15"
                    fill="none"
                    stroke="#b4235a"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <h3>{copy.ask.heading}</h3>
                <p>{copy.ask.text8}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="lc-fgrid2">
                  <div className="lc-field lc-field--full">
                    <label htmlFor="a-role">
                      {copy.ask.fieldLabel}
                      <span className="lc-req">{copy.ask.text9}</span>
                    </label>
                    <select
                      id="a-role"
                      name="role"
                      className={errors.role ? "lc-invalid" : undefined}
                      value={role}
                      onChange={(e) => {
                        setRole(e.target.value);
                        if (e.target.value)
                          setErrors((prev) => ({ ...prev, role: "" }));
                      }}
                      required
                    >
                      <option value="">{copy.ask.text10}</option>
                      <option value="patient">{copy.ask.text11}</option>
                      <option value="family">{copy.ask.text12}</option>
                      <option value="doctor">{copy.ask.text13}</option>
                      <option value="therapist">{copy.ask.text14}</option>
                      <option value="hospital">{copy.ask.text15}</option>
                    </select>
                    {errors.role ? (
                      <span className="lc-err">{errors.role}</span>
                    ) : null}
                  </div>

                  <div className="lc-field">
                    <label htmlFor="a-name">
                      {copy.ask.fieldLabel2}
                      <span className="lc-req">{copy.ask.text16}</span>
                    </label>
                    <input
                      id="a-name"
                      name="name"
                      autoComplete="name"
                      className={errors.name ? "lc-invalid" : undefined}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (e.target.value.trim())
                          setErrors((prev) => ({ ...prev, name: "" }));
                      }}
                      required
                    />
                    {errors.name ? (
                      <span className="lc-err">{errors.name}</span>
                    ) : null}
                  </div>

                  <div className="lc-field">
                    <label htmlFor="a-phone">
                      {copy.ask.fieldLabel3}
                      <span className="lc-req">{copy.ask.text17}</span>
                    </label>
                    <input
                      id="a-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      className={errors.phone ? "lc-invalid" : undefined}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (e.target.value.replace(/\D/g, "").length >= 8)
                          setErrors((prev) => ({ ...prev, phone: "" }));
                      }}
                      required
                    />
                    {errors.phone ? (
                      <span className="lc-err">{errors.phone}</span>
                    ) : null}
                  </div>

                  <div className="lc-field">
                    <label htmlFor="a-email">
                      {copy.ask.fieldLabel4}
                      <span className="lc-req">{copy.ask.text18}</span>
                    </label>
                    <input
                      id="a-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={errors.email ? "lc-invalid" : undefined}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value))
                          setErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      required
                    />
                    {errors.email ? (
                      <span className="lc-err">{errors.email}</span>
                    ) : null}
                  </div>

                  <div className="lc-field">
                    <label htmlFor="a-city">
                      {copy.ask.fieldLabel5}
                      <span className="lc-req">{copy.ask.text19}</span>
                    </label>
                    <input
                      id="a-city"
                      name="city"
                      autoComplete="address-level2"
                      className={errors.city ? "lc-invalid" : undefined}
                      value={city}
                      onChange={(e) => {
                        setCity(e.target.value);
                        if (e.target.value.trim())
                          setErrors((prev) => ({ ...prev, city: "" }));
                      }}
                      required
                    />
                    {errors.city ? (
                      <span className="lc-err">{errors.city}</span>
                    ) : null}
                  </div>

                  {isClinician ? (
                    <div className="lc-field lc-field--full">
                      <label htmlFor="a-org">{copy.ask.fieldLabel6}</label>
                      <input
                        id="a-org"
                        name="organisation"
                        autoComplete="organization"
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                      />
                    </div>
                  ) : null}

                  <div className="lc-field lc-field--full">
                    <label htmlFor="a-msg">{copy.ask.fieldLabel7}</label>
                    <textarea
                      id="a-msg"
                      name="message"
                      placeholder={copy.ask.placeholder}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                    <span className="lc-note">{copy.ask.text20}</span>
                  </div>

                  {isClinician ? (
                    <div className="lc-field lc-field--full">
                      <label className="lc-check">
                        <input
                          type="checkbox"
                          checked={demo}
                          onChange={(e) => setDemo(e.target.checked)}
                        />
                        <span>{copy.ask.text21}</span>
                      </label>
                    </div>
                  ) : null}

                  <div className="lc-field lc-field--full">
                    <label className="lc-check">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked);
                          if (e.target.checked)
                            setErrors((prev) => ({ ...prev, consent: "" }));
                        }}
                        required
                      />
                      <span>
                        {copy.ask.text22}{" "}
                        <span className="lc-req">{copy.ask.text23}</span>
                      </span>
                    </label>
                    {errors.consent ? (
                      <span className="lc-err">{errors.consent}</span>
                    ) : null}
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: -9999,
                    width: 1,
                    height: 1,
                    overflow: "hidden",
                  }}
                >
                  <label htmlFor="a-web">{copy.ask.fieldLabel8}</label>
                  <input
                    id="a-web"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <p style={{ marginTop: 18 }}>
                  <button
                    className="lc-btn lc-btn--red"
                    type="submit"
                    disabled={submitting}
                  >
                    {submitting ? "Sending…" : "Send"}
                  </button>
                </p>
                {submitError ? (
                  <p className="lc-err" role="alert" style={{ marginTop: 10 }}>
                    {submitError}
                  </p>
                ) : null}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
