"use client";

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

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const VIMEO_ID = "1028309106";

const TEAMS = [
  {
    key: "Sales",
    option: "Sales",
    text: "Bring IRILLIC imaging to hospitals and surgeons, and grow our network of partners.",
    icon: TrendingUp,
  },
  {
    key: "Clinical Applications",
    option: "Clinical Applications",
    text: "Train surgeons and theatre teams, support cases and help build the clinical evidence.",
    icon: FlaskConical,
  },
  {
    key: "R&D",
    option: "R&D (including software)",
    text: "Design the optics, electronics, imaging software and image processing behind our systems for open and minimally invasive surgery.",
    icon: Cpu,
  },
  {
    key: "Operations",
    option: "Operations",
    text: "Manufacturing, quality, service and supply chain that keep every system running.",
    icon: Settings,
  },
  {
    key: "Purchase",
    option: "Purchase",
    text: "Source components and partners, and look after the suppliers behind our products.",
    icon: ShoppingCart,
  },
] as const;

const EXPERIENCE_OPTIONS = [
  "Fresher",
  "1–3 years",
  "4–7 years",
  "8–12 years",
  "13+ years",
];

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
  return /\.(pdf|docx?)$/i.test(file.name) && file.size <= MAX_RESUME_BYTES;
}

/**
 * Interactive video player, hiring teams selector, and application form for /careers.
 */
export function CareersView() {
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
  const [previewMode, setPreviewMode] = useState(false);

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
      formData.append("page", "/careers");

      const response = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });

      if (response.status === 404) {
        setPreviewMode(true);
        setSubmittedFirstName(firstName);
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setSubmittedFirstName(firstName);
    } catch {
      setSubmitError(
        "Could not submit your application right now. Please try again or email info@irillic.com.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="cr-band cr-band--canvas" id="film" aria-labelledby="h-film">
        <div className="wrap cr-film">
          <div>
            <span className="label">Our video</span>
            <h2 id="h-film" style={{ marginTop: 12 }}>
              Get to know IRILLIC<span className="dot">.</span>
            </h2>
            <p className="cr-lead">
              A three-minute look at what we make and the surgeons who use it.
            </p>
            <p className="cr-film__meta">
              Plays with sound when you press play.
            </p>
          </div>

          <div className="cr-player">
            {playingVideo ? (
              <iframe
                src={`https://player.vimeo.com/video/${VIMEO_ID}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`}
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
                  <b>IRILLIC</b>
                  <span>Our video &middot; 3 min</span>
                </span>
                {!posterHidden ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="cr-player__poster"
                    src="https://i.vimeocdn.com/video/1948441704-b988d15cf690a32fd6f4dbfa553384d82de76f9a2b6c2cf7494bcd91bd5df9b7-d_1280x720?region=us"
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
                <span className="cr-player__tag">3:00</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="cr-band" aria-labelledby="h-teams">
        <div className="wrap">
          <span className="label">Teams we hire for</span>
          <h2 id="h-teams" style={{ marginTop: 12 }}>
            Find your place in the team<span className="dot">.</span>
          </h2>
          <ul className="cr-teams">
            {TEAMS.map((team) => {
              const Icon = team.icon;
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
                    Apply for {team.key}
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
            <span className="label">Apply</span>
            <h2 id="h-apply" style={{ marginTop: 12 }}>
              Send us your application<span className="dot">.</span>
            </h2>
            <p className="cr-lead">
              A few details and your r&eacute;sum&eacute; are all we need. Our
              HR team reads every application.
            </p>
            <ol className="cr-steps">
              <li>
                <b>1</b>
                <span>
                  <strong>Apply here</strong>
                  Choose the team you&rsquo;re interested in and attach your
                  r&eacute;sum&eacute;.
                </span>
              </li>
              <li>
                <b>2</b>
                <span>
                  <strong>HR reviews it</strong>
                  We match your profile with current and upcoming roles.
                </span>
              </li>
              <li>
                <b>3</b>
                <span>
                  <strong>We get in touch</strong>
                  If there&rsquo;s a fit, we&rsquo;ll call or email you to talk
                  next steps.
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
                <h3>Thank you, {submittedFirstName}.</h3>
                <p>
                  Your application has reached our HR team. If your profile fits
                  a current or upcoming role, we&rsquo;ll be in touch.
                </p>
                {previewMode ? (
                  <p
                    style={{
                      marginTop: 12,
                      fontSize: 13.5,
                      color: "var(--muted)",
                    }}
                  >
                    Frontend preview: connect <code>/api/careers</code> on the
                    server to email r&eacute;sum&eacute;s directly to HR.
                  </p>
                ) : null}
              </div>
            ) : (
              <form className="cr-form" onSubmit={handleSubmit} noValidate>
                <div className={`cr-f${errors.name ? " cr-f--bad" : ""}`}>
                  <label htmlFor="cr-name">Full name</label>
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
                    <span className="cr-f__err">Please enter your name.</span>
                  ) : null}
                </div>

                <div className={`cr-f${errors.email ? " cr-f--bad" : ""}`}>
                  <label htmlFor="cr-email">Email</label>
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
                    <span className="cr-f__err">
                      Please enter a valid email address.
                    </span>
                  ) : null}
                </div>

                <div className={`cr-f${errors.phone ? " cr-f--bad" : ""}`}>
                  <label htmlFor="cr-phone">Mobile number</label>
                  <input
                    id="cr-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91"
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
                    <span className="cr-f__err">
                      Please enter a valid mobile number.
                    </span>
                  ) : null}
                </div>

                <div className="cr-f">
                  <label htmlFor="cr-city">
                    Current city <i>(optional)</i>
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
                  <label htmlFor="cr-area">Area of interest</label>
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
                    <option value="">Choose a team</option>
                    {TEAMS.map((team) => (
                      <option key={team.key} value={team.key}>
                        {team.option}
                      </option>
                    ))}
                  </select>
                  {errors.area ? (
                    <span className="cr-f__err">Please choose a team.</span>
                  ) : null}
                </div>

                <div className="cr-f">
                  <label htmlFor="cr-exp">
                    Experience <i>(optional)</i>
                  </label>
                  <select
                    id="cr-exp"
                    name="experience"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  >
                    <option value="">Choose one</option>
                    {EXPERIENCE_OPTIONS.map((opt) => (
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
                    R&eacute;sum&eacute;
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
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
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
                          : "PDF or Word, up to 5 MB. Drop it here or click to choose."}
                      </span>
                    </span>
                  </label>
                  {errors.resume ? (
                    <span className="cr-f__err">
                      Please attach your r&eacute;sum&eacute; as a PDF or Word
                      file up to 5 MB.
                    </span>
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
                    I agree that IRILLIC and Motherson Health &amp; Medical may
                    keep my details and r&eacute;sum&eacute; to contact me about
                    current and future roles. See our{" "}
                    <Link href="/privacy-policy">privacy policy</Link>.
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
                  <label htmlFor="cr-website">Website</label>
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
                    {submitting ? "Sending…" : "Submit application"}
                  </button>
                  <span className="cr-submit__note">
                    Takes about two minutes.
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
