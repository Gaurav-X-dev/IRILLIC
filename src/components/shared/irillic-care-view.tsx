"use client";

import { useRef, useState } from "react";
import { ArrowRight, Lock, LogIn, ShieldCheck } from "lucide-react";

const ROLES = [
  "IRILLIC employee",
  "Distributor",
  "Partner",
  "Biomedical engineer",
  "Technician",
  "Other",
];

const SYSTEMS = [".nm HD", "L.nm 4K NIR", "L.nm White Light"];

/**
 * Interactive Hero actions (portal login notice) and Request Access form for /irillic-care.
 */
export function IrillicCareHero() {
  const [showSoon, setShowSoon] = useState(false);

  const handleLoginClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setShowSoon(true);
    document.getElementById("access")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(
      () =>
        document
          .getElementById("c-name")
          ?.focus({ preventScroll: true } as FocusOptions),
      500,
    );
  };

  return (
    <section className="ic-band ic-hero" aria-labelledby="h1">
      <div className="wrap ic-hero__grid">
        <div>
          <h1 id="h1">IRILLIC Care</h1>
          <p className="ic-h-sub">
            Learning for the people who sell, install and look after IRILLIC
            imaging
          </p>
          <p className="ic-h-intro">
            IRILLIC Care is our education programme for the IRILLIC team, our
            distributors and partners, and the biomedical engineers and
            technicians who keep our systems running. All learning happens on
            the IRILLIC Care portal, a separate website.
          </p>
          <div className="ic-cta">
            <a
              className="ic-btn ic-btn--white"
              href="#access"
              onClick={handleLoginClick}
            >
              <LogIn size={18} aria-hidden="true" />
              Log in to IRILLIC Care
            </a>
            <a className="ic-btn ic-btn--wline" href="#access">
              Request access
            </a>
          </div>
          <p className="ic-signin">
            <Lock size={18} aria-hidden="true" />
            <span>
              You sign in on the IRILLIC Care learning portal, a separate
              application, with your work email ID and password. It opens in a
              new tab.
            </span>
          </p>
          {showSoon ? (
            <p className="ic-soon" role="status">
              The IRILLIC Care portal link is being set up. Request access below
              and we will send it to you.
            </p>
          ) : null}
        </div>

        <div className="ic-passwrap" aria-label="Example learner pass">
          <div className="ic-pass">
            <div className="ic-pass__top">
              <span className="ic-pass__brand">IRILLIC Care</span>
              <span className="ic-pass__kind">Learner pass &middot; example</span>
            </div>
            <div className="ic-pass__me">
              <span className="ic-pass__av" aria-hidden="true">
                RK
              </span>
              <div>
                <b>R. Kumar</b>
                <span>Biomedical engineer &middot; Hospital, Bengaluru</span>
              </div>
            </div>
            <div className="ic-pass__sys">
              <span>.nm HD</span>
              <span>L.nm 4K NIR</span>
              <span>L.nm White Light</span>
            </div>
            <p className="ic-pass__portal">
              Your learning lives on the IRILLIC Care portal. Sign in with your
              work email ID.
            </p>
            <div className="ic-pass__foot">
              <small>Example pass</small>
              <span className="ic-pass__go">
                Open IRILLIC Care <ArrowRight size={14} aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Request access form connected to POST /api/enquiries.
 */
export function IrillicCareAccessForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [role, setRole] = useState("");
  const [city, setCity] = useState("");
  const [selectedSystems, setSelectedSystems] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const toggleSystem = (sys: string) => {
    setSelectedSystems((prev) =>
      prev.includes(sys) ? prev.filter((item) => item !== sys) : [...prev, sys],
    );
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError("");

    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please fill this in.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      nextErrors.email = email.trim()
        ? "Please check the email ID."
        : "Please fill this in.";
    if (phone.trim() && phone.replace(/\D/g, "").length < 8)
      nextErrors.phone = "Please check the number.";
    if (!organisation.trim()) nextErrors.organisation = "Please fill this in.";
    if (!role) nextErrors.role = "Please fill this in.";
    if (!consent) nextErrors.consent = "Please tick to continue.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const fullMessage = [
      `Role: ${role}`,
      `Systems: ${selectedSystems.join(", ") || "-"}`,
      city.trim() ? `City: ${city.trim()}` : "",
      message.trim() ? `Message: ${message.trim()}` : "",
      "Page: /irillic-care",
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "contact",
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          organisation: organisation.trim(),
          subject: `IRILLIC Care access request (${role})`,
          message: fullMessage,
          website: honeypot,
        }),
      });
      const json = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(json.error || "Your request could not be sent.");
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        `${err instanceof Error ? err.message : "Something went wrong."} Please email info@irillic.com.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="ic-band" id="access" aria-labelledby="h-access">
      <div className="wrap ic-acc-grid">
        <div>
          <h2 id="h-access">Request access</h2>
          <p className="ic-lead">
            Tell us who you are and the systems you work with. We will register
            your work email and send you the sign-in details.
          </p>
          <p className="ic-safe">
            <ShieldCheck size={22} color="#0079ad" aria-hidden="true" />
            <span>
              We never ask for your password on this website. You only enter it
              on the IRILLIC Care portal.
            </span>
          </p>
        </div>

        <div className="ic-formcard">
          {submitted ? (
            <div className="ic-done">
              <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
                <circle cx="28" cy="28" r="28" fill="#e6f4fb" />
                <path
                  d="M18 29l7 7 13-15"
                  fill="none"
                  stroke="#0079ad"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <h3>Thank you. Request received.</h3>
              <p>
                We will register your work email and send you the IRILLIC Care
                sign-in details.
              </p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="ic-fgrid2">
                <div className="ic-field">
                  <label htmlFor="c-name">
                    Full name <span className="ic-req">*</span>
                  </label>
                  <input
                    id="c-name"
                    name="name"
                    autoComplete="name"
                    className={errors.name ? "ic-invalid" : undefined}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (e.target.value.trim())
                        setErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    required
                  />
                  {errors.name ? (
                    <span className="ic-err">{errors.name}</span>
                  ) : null}
                </div>

                <div className="ic-field">
                  <label htmlFor="c-email">
                    Work email ID <span className="ic-req">*</span>
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={errors.email ? "ic-invalid" : undefined}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value))
                        setErrors((prev) => ({ ...prev, email: "" }));
                    }}
                    required
                  />
                  {errors.email ? (
                    <span className="ic-err">{errors.email}</span>
                  ) : null}
                </div>

                <div className="ic-field">
                  <label htmlFor="c-phone">Mobile number</label>
                  <input
                    id="c-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className={errors.phone ? "ic-invalid" : undefined}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (
                        !e.target.value.trim() ||
                        e.target.value.replace(/\D/g, "").length >= 8
                      )
                        setErrors((prev) => ({ ...prev, phone: "" }));
                    }}
                  />
                  {errors.phone ? (
                    <span className="ic-err">{errors.phone}</span>
                  ) : null}
                </div>

                <div className="ic-field">
                  <label htmlFor="c-org">
                    Organisation <span className="ic-req">*</span>
                  </label>
                  <input
                    id="c-org"
                    name="organisation"
                    autoComplete="organization"
                    className={errors.organisation ? "ic-invalid" : undefined}
                    value={organisation}
                    onChange={(e) => {
                      setOrganisation(e.target.value);
                      if (e.target.value.trim())
                        setErrors((prev) => ({ ...prev, organisation: "" }));
                    }}
                    required
                  />
                  {errors.organisation ? (
                    <span className="ic-err">{errors.organisation}</span>
                  ) : null}
                </div>

                <div className="ic-field">
                  <label htmlFor="c-role">
                    Your role <span className="ic-req">*</span>
                  </label>
                  <select
                    id="c-role"
                    name="role"
                    className={errors.role ? "ic-invalid" : undefined}
                    value={role}
                    onChange={(e) => {
                      setRole(e.target.value);
                      if (e.target.value)
                        setErrors((prev) => ({ ...prev, role: "" }));
                    }}
                    required
                  >
                    <option value="">Choose</option>
                    {ROLES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.role ? (
                    <span className="ic-err">{errors.role}</span>
                  ) : null}
                </div>

                <div className="ic-field">
                  <label htmlFor="c-city">City</label>
                  <input
                    id="c-city"
                    name="city"
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>

                <div className="ic-field ic-field--full">
                  <fieldset>
                    <legend>Systems you work with</legend>
                    <div className="ic-checks">
                      {SYSTEMS.map((sys) => (
                        <label key={sys} className="ic-check">
                          <input
                            type="checkbox"
                            checked={selectedSystems.includes(sys)}
                            onChange={() => toggleSystem(sys)}
                          />
                          <span>{sys}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>

                <div className="ic-field ic-field--full">
                  <label htmlFor="c-msg">Anything else?</label>
                  <textarea
                    id="c-msg"
                    name="message"
                    placeholder="Your IRILLIC contact, or the training you need"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <div className="ic-field ic-field--full">
                  <label className="ic-check">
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
                      I agree to be contacted by IRILLIC about IRILLIC Care
                      access. <span className="ic-req">*</span>
                    </span>
                  </label>
                  {errors.consent ? (
                    <span className="ic-err">{errors.consent}</span>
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
                <label htmlFor="c-web">Website</label>
                <input
                  id="c-web"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <p style={{ marginTop: 18 }}>
                <button
                  className="ic-btn ic-btn--blue"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "Sending…" : "Request access"}
                </button>
              </p>
              {submitError ? (
                <p className="ic-err" role="alert" style={{ marginTop: 10 }}>
                  {submitError}
                </p>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
