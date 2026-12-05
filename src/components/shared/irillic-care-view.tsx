"use client";

import type { NewRouteContent } from "@/validations/new-route-content";

type PageCopy = NewRouteContent<"irillic-care">;

import { useRef, useState } from "react";
import { ArrowRight, Lock, LogIn, ShieldCheck } from "lucide-react";
import { normalizeEducationPhone } from "@/lib/education-phone";

/**
 * Interactive Hero actions (portal login notice) and Request Access form for /irillic-care.
 */
export function IrillicCareHero({ copy }: { copy: PageCopy }) {
  const [showSoon, setShowSoon] = useState(false);

  const handleLoginClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (copy.hero.portalUrl) return;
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
          <h1 id="h1">{copy.hero.title}</h1>
          <p className="ic-h-sub">{copy.hero.text}</p>
          <p className="ic-h-intro">{copy.hero.text2}</p>
          <div className="ic-cta">
            <a
              className="ic-btn ic-btn--white"
              href={copy.hero.portalUrl || "#access"}
              target={copy.hero.portalUrl ? "_blank" : undefined}
              rel={copy.hero.portalUrl ? "noopener noreferrer" : undefined}
              onClick={handleLoginClick}
            >
              <LogIn size={18} aria-hidden="true" />
              {copy.hero.linkLabel}
            </a>
            <a className="ic-btn ic-btn--wline" href="#access">
              {copy.hero.linkLabel2}
            </a>
          </div>
          <p className="ic-signin">
            <Lock size={18} aria-hidden="true" />
            <span>{copy.hero.text3}</span>
          </p>
          {showSoon ? (
            <p className="ic-soon" role="status">
              {copy.hero.text4}
            </p>
          ) : null}
        </div>

        <div className="ic-passwrap" aria-label="Example learner pass">
          <div className="ic-pass">
            <div className="ic-pass__top">
              <span className="ic-pass__brand">{copy.hero.text5}</span>
              <span className="ic-pass__kind">{copy.hero.text6}</span>
            </div>
            <div className="ic-pass__me">
              <span className="ic-pass__av" aria-hidden="true">
                {copy.hero.text7}
              </span>
              <div>
                <b>{copy.hero.text8}</b>
                <span>{copy.hero.text9}</span>
              </div>
            </div>
            <div className="ic-pass__sys">
              <span>{copy.hero.text10}</span>
              <span>{copy.hero.text11}</span>
              <span>{copy.hero.text12}</span>
            </div>
            <p className="ic-pass__portal">{copy.hero.text13}</p>
            <div className="ic-pass__foot">
              <small>{copy.hero.text14}</small>
              <span className="ic-pass__go">
                {copy.hero.text15}
                <ArrowRight size={14} aria-hidden="true" />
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
export function IrillicCareAccessForm({ copy }: { copy: PageCopy }) {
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
    const mobile = normalizeEducationPhone(phone);
    if (phone.trim() && !mobile) nextErrors.phone = "Please check the number.";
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
          kind: "irillic-care-access",
          name: name.trim(),
          email: email.trim(),
          phone: mobile ?? undefined,
          organisation: organisation.trim(),
          subject: "IRILLIC Care access request",
          message: fullMessage,
          website: honeypot,
          systems: selectedSystems,
          metadata: {
            page: "/irillic-care",
            role,
            city: city.trim(),
            consent: String(consent),
          },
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
          <h2 id="h-access">{copy.access.title}</h2>
          <p className="ic-lead">{copy.access.text}</p>
          <p className="ic-safe">
            <ShieldCheck size={22} color="#0079ad" aria-hidden="true" />
            <span>{copy.access.text2}</span>
          </p>
        </div>

        <div className="ic-formcard">
          {submitted ? (
            <div className="ic-done">
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                aria-hidden="true"
              >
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
              <h3>{copy.access.heading}</h3>
              <p>{copy.access.text3}</p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="ic-fgrid2">
                <div className="ic-field">
                  <label htmlFor="c-name">
                    {copy.access.fieldLabel}
                    <span className="ic-req">{copy.access.text4}</span>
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
                    {copy.access.fieldLabel2}
                    <span className="ic-req">{copy.access.text5}</span>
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
                  <label htmlFor="c-phone">{copy.access.fieldLabel3}</label>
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
                    {copy.access.fieldLabel4}
                    <span className="ic-req">{copy.access.text6}</span>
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
                    {copy.access.fieldLabel5}
                    <span className="ic-req">{copy.access.text7}</span>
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
                    <option value="">{copy.access.text8}</option>
                    {copy.accessRoles.map((item) => (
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
                  <label htmlFor="c-city">{copy.access.fieldLabel6}</label>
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
                    <legend>{copy.access.text9}</legend>
                    <div className="ic-checks">
                      {copy.accessSystems.map((sys) => (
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
                  <label htmlFor="c-msg">{copy.access.fieldLabel7}</label>
                  <textarea
                    id="c-msg"
                    name="message"
                    placeholder={copy.access.placeholder}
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
                      {copy.access.text10}
                      <span className="ic-req">{copy.access.text11}</span>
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
                <label htmlFor="c-web">{copy.access.fieldLabel8}</label>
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
