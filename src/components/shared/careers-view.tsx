"use client";

import type { NewRouteContent } from "@/validations/new-route-content";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Cpu,
  FlaskConical,
  Settings,
  ShoppingCart,
  TrendingUp,
  Upload,
} from "lucide-react";

const teamIcons = { TrendingUp, FlaskConical, Cpu, Settings, ShoppingCart };
const MAX_RESUME_BYTES = 5 * 1024 * 1024;

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return (
    digits.length >= 10 &&
    digits.length <= 15 &&
    /^[+\d\s()-]+$/.test(value.trim())
  );
}

function isValidResume(file: File | null): boolean {
  if (!file) return false;
  return (
    /\.pdf$/i.test(file.name) && file.size > 0 && file.size <= MAX_RESUME_BYTES
  );
}

/**
 * Interactive video player, hiring teams selector, and application form for /careers.
 */
export function CareersView({
  copy,
}: {
  copy: Pick<
    NewRouteContent<"careers">,
    "application" | "experience" | "film" | "hiring" | "teams"
  >;
}) {
  const [playingVideo, setPlayingVideo] = useState(false);
  const [posterHidden, setPosterHidden] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [experience, setExperience] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [dragOver, setDragOver] = useState(false);

  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedFirstName, setSubmittedFirstName] = useState<string | null>(
    null,
  );

  const nameInputRef = useRef<HTMLInputElement>(null);
  const applySectionRef = useRef<HTMLElement>(null);

  const handleSelectTeam = (teamKey: string) => {
    setArea(teamKey);
    setErrors((prev) => ({ ...prev, area: false }));
    applySectionRef.current?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 450);
  };

  const handleFileChange = (file: File | null) => {
    setResume(file);
    if (file) {
      setErrors((prev) => ({ ...prev, resume: !isValidResume(file) }));
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError("");

    const nextErrors = {
      name: name.trim().length <= 1,
      email: !isValidEmail(email),
      phone: !isValidPhone(phone),
      area: !area,
      resume: !isValidResume(resume),
      consent: !consent,
    };

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    if (honeypot) return;

    setSubmitting(true);
    const firstName = name.trim().split(/\s+/)[0] ?? "there";

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("city", city.trim());
      formData.append("area", area);
      formData.append("experience", experience);
      if (resume) formData.append("resume", resume);
      formData.append("consent", String(consent));
      formData.append("website", honeypot);

      const response = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        setSubmitError(result?.error ?? copy.application.submitError);
        return;
      }

      setSubmittedFirstName(firstName);
    } catch {
      setSubmitError(copy.application.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section
        className="cr-band cr-band--canvas"
        id="film"
        aria-labelledby="h-film"
      >
        <div className="wrap cr-film">
          <div>
            <span className="label">{copy.film.label}</span>
            <h2 id="h-film" style={{ marginTop: 12 }}>
              {copy.film.title}
              <span className="dot">.</span>
            </h2>
            <p className="cr-lead">{copy.film.text}</p>
            <p className="cr-film__meta">{copy.film.text2}</p>
          </div>

          <div className="cr-player">
            {copy.film.video ? (
              <video
                src={copy.film.video}
                poster={copy.film.image}
                controls
                playsInline
                preload="metadata"
              />
            ) : playingVideo ? (
              <iframe
                src={`https://player.vimeo.com/video/${copy.film.vimeoId}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`}
                title="IRILLIC video"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                aria-label="Play the IRILLIC video, 3 minutes"
                onClick={() => setPlayingVideo(true)}
              >
                <span className="cr-player__fallback">
                  <b>{copy.film.text3}</b>
                  <span>{copy.film.text4}</span>
                </span>
                {!posterHidden ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="cr-player__poster"
                    src={copy.film.image}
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
                <span className="cr-player__tag">{copy.film.text5}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="cr-band" aria-labelledby="h-teams">
        <div className="wrap">
          <span className="label">{copy.hiring.label}</span>
          <h2 id="h-teams" style={{ marginTop: 12 }}>
            {copy.hiring.title}
            <span className="dot">.</span>
          </h2>
          <ul className="cr-teams">
            {copy.teams.map((team) => {
              const Icon = teamIcons[team.icon];
              return (
                <li key={team.key}>
                  <div className="cr-teams__head">
                    <span>
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <h3>{team.key}</h3>
                  </div>
                  <p>{team.text}</p>
                  <button
                    type="button"
                    onClick={() => handleSelectTeam(team.key)}
                  >
                    {copy.hiring.linkLabel}
                    {team.key}
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section
        className="cr-band cr-band--canvas"
        id="apply"
        ref={applySectionRef}
        aria-labelledby="h-apply"
      >
        <div className="wrap cr-apply">
          <div>
            <span className="label">{copy.application.label}</span>
            <h2 id="h-apply" style={{ marginTop: 12 }}>
              {copy.application.title}
              <span className="dot">.</span>
            </h2>
            <p className="cr-lead">{copy.application.text}</p>
            <ol className="cr-steps">
              <li>
                <b>1</b>
                <span>
                  <strong>{copy.application.text2}</strong>
                  {copy.application.text3}
                </span>
              </li>
              <li>
                <b>2</b>
                <span>
                  <strong>{copy.application.text4}</strong>
                  {copy.application.text5}
                </span>
              </li>
              <li>
                <b>3</b>
                <span>
                  <strong>{copy.application.text6}</strong>
                  {copy.application.text7}
                </span>
              </li>
            </ol>
          </div>

          <div className="cr-card">
            {submittedFirstName ? (
              <div className="cr-thanks">
                <span className="cr-thanks__ic" aria-hidden="true">
                  <Check size={32} />
                </span>
                <h3>
                  {copy.application.heading}
                  {submittedFirstName}.
                </h3>
                <p>{copy.application.text8}</p>
              </div>
            ) : (
              <form className="cr-form" onSubmit={handleSubmit} noValidate>
                <div className={`cr-f${errors.name ? " cr-f--bad" : ""}`}>
                  <label htmlFor="cr-name">{copy.application.fieldLabel}</label>
                  <input
                    ref={nameInputRef}
                    id="cr-name"
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setName(val);
                      if (errors.name && val.trim().length > 1)
                        setErrors((prev) => ({ ...prev, name: false }));
                    }}
                    required
                  />
                  {errors.name ? (
                    <span className="cr-f__err">{copy.application.text12}</span>
                  ) : null}
                </div>

                <div className={`cr-f${errors.email ? " cr-f--bad" : ""}`}>
                  <label htmlFor="cr-email">
                    {copy.application.fieldLabel2}
                  </label>
                  <input
                    id="cr-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEmail(val);
                      if (errors.email && isValidEmail(val))
                        setErrors((prev) => ({ ...prev, email: false }));
                    }}
                    required
                  />
                  {errors.email ? (
                    <span className="cr-f__err">{copy.application.text13}</span>
                  ) : null}
                </div>

                <div className={`cr-f${errors.phone ? " cr-f--bad" : ""}`}>
                  <label htmlFor="cr-phone">
                    {copy.application.fieldLabel3}
                  </label>
                  <input
                    id="cr-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder={copy.application.placeholder}
                    value={phone}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPhone(val);
                      if (errors.phone && isValidPhone(val))
                        setErrors((prev) => ({ ...prev, phone: false }));
                    }}
                    required
                  />
                  {errors.phone ? (
                    <span className="cr-f__err">{copy.application.text14}</span>
                  ) : null}
                </div>

                <div className="cr-f">
                  <label htmlFor="cr-city">
                    {copy.application.fieldLabel4}
                    <i>{copy.application.text15}</i>
                  </label>
                  <input
                    id="cr-city"
                    name="city"
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>

                <div className={`cr-f${errors.area ? " cr-f--bad" : ""}`}>
                  <label htmlFor="cr-area">
                    {copy.application.fieldLabel5}
                  </label>
                  <select
                    id="cr-area"
                    name="area"
                    value={area}
                    onChange={(e) => {
                      setArea(e.target.value);
                      if (e.target.value)
                        setErrors((prev) => ({ ...prev, area: false }));
                    }}
                    required
                  >
                    <option value="">{copy.application.text16}</option>
                    {copy.teams.map((team) => (
                      <option key={team.key} value={team.key}>
                        {team.option}
                      </option>
                    ))}
                  </select>
                  {errors.area ? (
                    <span className="cr-f__err">{copy.application.text17}</span>
                  ) : null}
                </div>

                <div className="cr-f">
                  <label htmlFor="cr-exp">
                    {copy.application.fieldLabel6}
                    <i>{copy.application.text18}</i>
                  </label>
                  <select
                    id="cr-exp"
                    name="experience"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  >
                    <option value="">{copy.application.text19}</option>
                    {copy.experience.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div
                  className={`cr-f cr-f--full${errors.resume ? " cr-f--bad" : ""}`}
                >
                  <span className="cr-f__lbl" id="cr-cv-label">
                    {copy.application.text20}
                  </span>
                  <label
                    className={`cr-drop${dragOver ? " cr-drop--over" : ""}${resume ? " cr-drop--has" : ""}`}
                    onDragEnter={(e) => {
                      e.preventDefault();
                      setDragOver(true);
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragOver(false);
                      const dropped = e.dataTransfer.files?.[0] ?? null;
                      handleFileChange(dropped);
                    }}
                  >
                    <input
                      id="cr-cv"
                      name="resume"
                      type="file"
                      accept=".pdf,application/pdf"
                      aria-labelledby="cr-cv-label"
                      onChange={(e) =>
                        handleFileChange(e.target.files?.[0] ?? null)
                      }
                      required
                    />
                    <span className="cr-drop__ic" aria-hidden="true">
                      <Upload size={22} />
                    </span>
                    <span>
                      <b>{resume ? resume.name : "Upload your résumé"}</b>
                      <span>
                        {resume
                          ? `${(resume.size / 1048576).toFixed(1)} MB · click to change`
                          : copy.application.uploadPrompt}
                      </span>
                    </span>
                  </label>
                  {errors.resume ? (
                    <span className="cr-f__err">{copy.application.text21}</span>
                  ) : null}
                </div>

                <label
                  className={`cr-consent${errors.consent ? " cr-consent--bad" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (e.target.checked)
                        setErrors((prev) => ({ ...prev, consent: false }));
                    }}
                    required
                  />
                  <span>
                    {copy.application.text22}{" "}
                    <Link href={copy.application.href}>
                      {copy.application.text23}
                    </Link>
                    .
                  </span>
                </label>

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
                  <label htmlFor="cr-website">
                    {copy.application.fieldLabel7}
                  </label>
                  <input
                    id="cr-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {submitError ? (
                  <p className="cr-status" role="alert">
                    {submitError}
                  </p>
                ) : null}

                <div className="cr-submit">
                  <button
                    className="cr-btn cr-btn--red"
                    type="submit"
                    disabled={submitting}
                  >
                    {submitting
                      ? copy.application.sendingLabel
                      : copy.application.submitLabel}
                  </button>
                  <span className="cr-submit__note">
                    {copy.application.text24}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
