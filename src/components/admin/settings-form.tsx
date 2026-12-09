"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Globe,
  ImageIcon,
  Mail,
  Palette,
  Search,
  Send,
  ServerCog,
  Settings2,
  Upload,
  AlertCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useToast } from "@/components/admin/toast";
import {
  SettingValidationError,
  settingLabel,
  validateSettingValues,
} from "@/validations/setting.validation";
import { firstProblem } from "@/components/admin/form-validation";
import { Req, RequiredNote } from "@/components/admin/ui";

type FieldType =
  | "text"
  | "email"
  | "number"
  | "password"
  | "textarea"
  | "asset"
  | "color"
  | "phone";

interface Field {
  name: string;
  label: string;
  placeholder?: string;
  type: FieldType;
  /** Browser-side constraints; the server enforces the same rules again. */
  pattern?: string;
  title?: string;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  required?: boolean;
  hint?: string;
  /** Where on the live site this value appears. */
  usedOn?: string;
  full?: boolean;
}

interface FieldGroup {
  title: string;
  description: string;
  icon: LucideIcon;
  fields: Field[];
}

export interface MediaOption {
  id: string;
  name: string;
  url: string;
  mimeType: string;
}

const SMTP_GROUPS: FieldGroup[] = [
  {
    title: "Mail server",
    description:
      "The SMTP account used for enquiry notifications and password recovery.",
    icon: ServerCog,
    fields: [
      {
        name: "host",
        label: "SMTP host",
        placeholder: "smtp.example.com",
        type: "text",
        minLength: 3,
        maxLength: 255,
        required: true,
      },
      {
        name: "port",
        label: "Port",
        placeholder: "587",
        type: "number",
        min: 1,
        max: 65535,
        required: true,
      },
      {
        name: "username",
        label: "Username",
        placeholder: "mailer@irillic.com",
        type: "text",
      },
      {
        name: "password",
        label: "Password",
        placeholder: "••••••••",
        type: "password",
        hint: "Stored encrypted. Leave it untouched to keep the current password.",
      },
    ],
  },
  {
    title: "Sender and recipients",
    description:
      "How outgoing email identifies itself, and where alerts arrive.",
    icon: Mail,
    fields: [
      {
        name: "fromName",
        label: "From name",
        placeholder: "IRILLIC",
        type: "text",
        minLength: 2,
        maxLength: 120,
      },
      {
        name: "fromEmail",
        label: "From email",
        placeholder: "no-reply@irillic.com",
        type: "email",
        required: true,
      },
      {
        name: "notificationEmail",
        label: "Enquiry notification email",
        placeholder: "info@irillic.com",
        type: "email",
        hint: "Every website enquiry is copied to this address.",
        full: true,
      },
      {
        name: "careersApplicationEmail",
        label: "Careers application email",
        type: "email",
        required: true,
        maxLength: 255,
        hint: "Applications and attached PDF résumés are sent to this address.",
        full: true,
      },
    ],
  },
];

/**
 * Every value below is read by the public website through `lib/branding.ts`,
 * so a change here reaches the live pages without a deployment. `usedOn` says
 * where, because these are the values that repeat across the whole site.
 */
const GENERAL_GROUPS: FieldGroup[] = [
  {
    title: "Brand identity",
    description: "The name and words that repeat on every page of the website.",
    icon: Settings2,
    fields: [
      {
        name: "siteName",
        label: "Website name",
        placeholder: "IRILLIC",
        type: "text",
        minLength: 2,
        maxLength: 120,
        required: true,
        usedOn: "Browser tab, admin panel, sign-in screen, footer",
      },
      {
        name: "legalName",
        label: "Legal entity name",
        placeholder: "Irillic Private Limited",
        type: "text",
        minLength: 2,
        maxLength: 160,
        required: true,
        usedOn: "Footer copyright line",
      },
      {
        name: "tagline",
        label: "Tagline",
        placeholder: "A Global Pioneer in Optical Surgical Imaging",
        type: "text",
        minLength: 2,
        maxLength: 200,
        required: true,
        full: true,
      },
      {
        name: "brandDescription",
        label: "Footer brand description",
        placeholder: "Pioneering real-time ICG fluorescence imaging…",
        type: "textarea",
        minLength: 10,
        maxLength: 600,
        required: true,
        usedOn: "The paragraph beside the footer logo",
        full: true,
      },
    ],
  },
  {
    title: "Logos and icon",
    description:
      "Used in the header, the footer, the sign-in screen and the browser tab.",
    icon: ImageIcon,
    fields: [
      {
        name: "logo",
        label: "Primary logo",
        type: "asset",
        required: true,
        usedOn: "Website header, admin sidebar, sign-in screen",
      },
      {
        name: "logoWhite",
        label: "Logo for dark backgrounds",
        type: "asset",
        required: true,
        usedOn: "The dark panel on the sign-in screen",
      },
      {
        name: "logoFooter",
        label: "Footer logo",
        type: "asset",
        required: true,
        usedOn: "Website footer — clear it to reuse the primary logo",
      },
      {
        name: "favicon",
        label: "Browser icon (favicon)",
        type: "asset",
        required: true,
        usedOn: "The browser tab and bookmarks",
      },
    ],
  },
  {
    title: "Appearance",
    description: "How the browser frames the site on mobile devices.",
    icon: Palette,
    fields: [
      {
        name: "themeColor",
        label: "Browser theme colour",
        type: "color",
        required: true,
        hint: "Tints the browser chrome on Android and iOS.",
      },
    ],
  },
  {
    title: "Search engine defaults",
    description:
      "Applied to any page that does not define its own SEO title or description.",
    icon: Search,
    fields: [
      {
        name: "seoTitle",
        label: "Default SEO title",
        type: "text",
        minLength: 5,
        maxLength: 200,
        required: true,
        usedOn: "Search results and link previews",
        full: true,
      },
      {
        name: "seoDescription",
        label: "Default meta description",
        type: "textarea",
        minLength: 20,
        maxLength: 320,
        required: true,
        usedOn: "The grey text under your link in search results",
        full: true,
      },
      {
        name: "seoKeywords",
        label: "Keywords",
        placeholder: "ICG fluorescence imaging, laparoscopic imaging",
        type: "text",
        minLength: 3,
        maxLength: 500,
        required: true,
        hint: "Separate keywords with commas.",
        full: true,
      },
    ],
  },
  {
    title: "Public contact details",
    description: "Where visitors and enquiry notifications are directed.",
    icon: Globe,
    fields: [
      {
        name: "supportEmail",
        label: "Support email",
        placeholder: "info@irillic.com",
        type: "email",
        required: true,
        usedOn: "Homepage, contact page, footer and enquiry notifications",
      },
      {
        name: "phone",
        label: "Contact phone",
        type: "phone",
        hint: "The +91 country code is fixed. Enter the ten digits that follow it.",
        usedOn: "Homepage, contact page and global footer",
      },
    ],
  },
];

const INPUT_CLASS =
  "h-11 w-full rounded-xl bg-ad-surface px-3.5 text-sm text-ad-ink outline-none placeholder:text-ad-faint";

export function SettingsForm({
  group,
  initial,
  media = [],
}: {
  group: "general" | "smtp";
  initial: Record<string, unknown>;
  media?: MediaOption[];
}) {
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [savedAt, setSavedAt] = useState(0);
  // A toast alone was not enough: it fades, and on a long form the field it
  // refers to is usually off screen, so saving looked like it simply did
  // nothing. The offending field is now named, marked and scrolled to.
  const [fieldError, setFieldError] = useState<{
    name: string;
    message: string;
  } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const toast = useToast();
  // Saving scrolls nothing into view, so the outcome is announced where the
  // eye already is rather than under the button that caused it.
  useEffect(() => {
    if (message) toast(failed ? "error" : "success", message);
  }, [message, failed, savedAt, toast]);
  const groups = group === "smtp" ? SMTP_GROUPS : GENERAL_GROUPS;

  // The section holding the field expands first, so this waits a frame before
  // scrolling — a field in a collapsed panel has no position to scroll to.
  useEffect(() => {
    if (!fieldError) return;
    const frame = window.requestAnimationFrame(() => {
      const field = formRef.current?.querySelector<HTMLElement>(
        `[name="${CSS.escape(fieldError.name)}"]`,
      );
      field?.scrollIntoView({ block: "center", behavior: "smooth" });
      field?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [fieldError]);

  function reportField(name: string, message: string) {
    setFieldError({ name, message });
    setFailed(true);
    setSavedAt(Date.now());
    setMessage(`${settingLabel(name)}: ${message}`);
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // The asterisks now promise these fields are checked, so they are checked
    // here rather than only by the server.
    const problem = firstProblem(event.currentTarget);
    if (problem) return reportField(problem.el.name, problem.message);
    setBusy(true);
    setMessage("");
    setFailed(false);
    setFieldError(null);
    const entries = Object.fromEntries(
      new FormData(event.currentTarget).entries(),
    );
    const values: Record<string, string | number | boolean> =
      Object.fromEntries(
        Object.entries(entries).map(([key, value]) => [key, String(value)]),
      );
    if (group === "general") {
      // The box holds only the national number; the stored value carries the
      // country code and the grouping the website prints.
      const digits = String(values.phone ?? "").replace(/[^0-9]/g, "");
      values.phone = digits
        ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`
        : "";
    }
    if (group === "smtp") {
      values.port = Number(values.port || 587);
      values.requireTls = values.requireTls === "on";
      values.secure = values.secure === "on";
    }
    // The same rules the API applies, so the browser says what the server
    // would have said rather than its own guess at it.
    try {
      validateSettingValues(group, values);
    } catch (cause) {
      setBusy(false);
      if (cause instanceof SettingValidationError)
        return reportField(cause.field, cause.reason);
      setFailed(true);
      setSavedAt(Date.now());
      return setMessage(
        cause instanceof Error ? cause.message : "Check the values and retry.",
      );
    }
    try {
      const response = await fetch(`/api/admin/settings/${group}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ values }),
      });
      const result = await response.json();
      // The API names the field it rejected, so a rule the browser does not
      // know about still lands on the right box.
      if (!response.ok && typeof result.field === "string") {
        setBusy(false);
        return reportField(
          result.field,
          String(result.error ?? "").replace(
            new RegExp(`^${settingLabel(result.field)}:\s*`),
            "",
          ) || "This value is not valid",
        );
      }
      setFailed(!response.ok);
      setMessage(
        response.ok
          ? "Saved. The website picks these up immediately."
          : result.error || "Unable to save settings",
      );
      setSavedAt(Date.now());
    } catch {
      setFailed(true);
      setMessage("Unable to reach the settings service.");
    } finally {
      setBusy(false);
    }
  }

  async function testSmtp(verifyOnly = false) {
    setBusy(true);
    setMessage("");
    setFailed(false);
    try {
      const response = await fetch("/api/admin/smtp/test", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ verifyOnly }),
      });
      const result = await response.json();
      setFailed(!response.ok);
      setMessage(
        response.ok
          ? verifyOnly
            ? "SMTP connection and login verified. No email was sent."
            : "Test email sent to the administrator."
          : result.error || "Test email failed.",
      );
      setSavedAt(Date.now());
    } catch {
      setFailed(true);
      setMessage("Unable to reach the email service.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={save}
      className="max-w-5xl space-y-4 pb-4"
    >
      {group === "general" ? <BrandPreview initial={initial} /> : null}
      <RequiredNote />

      <div className="stagger space-y-4">
        {groups.map((fieldGroup) => (
          <SettingsSection
            key={fieldGroup.title}
            fieldGroup={fieldGroup}
            initial={initial}
            media={media}
            fieldError={fieldError}
          />
        ))}
      </div>

      {group === "smtp" ? (
        <div className="flex flex-wrap gap-6 rounded-2xl bg-ad-surface p-4 ring-1 ring-ad-line">
          <label className="flex items-center gap-2 text-xs">
            <input
              name="requireTls"
              type="checkbox"
              defaultChecked={initial.requireTls !== false}
              className="h-4 w-4 accent-sky-500"
            />
            Require TLS
          </label>
          <label className="flex items-center gap-2 text-xs">
            <input
              name="secure"
              type="checkbox"
              defaultChecked={Boolean(initial.secure)}
              className="h-4 w-4 accent-sky-500"
            />
            Implicit SSL
          </label>
        </div>
      ) : null}

      {/* The save bar follows the editor down a long form. */}
      <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-ad-surface/90 px-4 py-3 shadow-ad-lg ring-1 ring-ad-line backdrop-blur-xl">
        <span className="text-xs text-ad-faint">
          Changes apply to the live website as soon as they are saved.
        </span>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          {group === "smtp" ? (
            <>
              <button
                type="button"
                onClick={() => void testSmtp(true)}
                disabled={busy}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold text-ad-muted ring-1 ring-ad-line transition-colors hover:text-ad-accent hover:ring-ad-accent/60 disabled:opacity-50 sm:flex-none"
              >
                Check SMTP connection
              </button>
              <button
                type="button"
                onClick={() => void testSmtp()}
                disabled={busy}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold text-ad-muted ring-1 ring-ad-line transition-colors hover:text-ad-accent hover:ring-ad-accent/60 disabled:opacity-50 sm:flex-none"
              >
                <Send size={14} aria-hidden="true" /> Send test email
              </button>
            </>
          ) : null}
          <button
            disabled={busy}
            className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl px-5 text-xs font-bold text-white transition-colors disabled:opacity-50 sm:flex-none ${busy ? "is-busy bg-ad-accent" : "bg-ad-accent hover:brightness-110"}`}
          >
            {busy ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>
    </form>
  );
}

/** A collapsible group of related settings. */
function SettingsSection({
  fieldGroup,
  initial,
  media,
  fieldError,
}: {
  fieldGroup: FieldGroup;
  initial: Record<string, unknown>;
  media: MediaOption[];
  fieldError: { name: string; message: string } | null;
}) {
  const [open, setOpen] = useState(true);
  const Icon = fieldGroup.icon;
  const ownsError = Boolean(
    fieldError &&
    fieldGroup.fields.some((field) => field.name === fieldError.name),
  );

  // A rejected field inside a section the editor had collapsed is a field they
  // cannot see, so the section opens itself.
  useEffect(() => {
    if (ownsError) setOpen(true);
  }, [ownsError, fieldError]);

  return (
    <section className="ad-card overflow-hidden rounded-2xl bg-ad-surface shadow-ad-sm ring-1 ring-ad-line">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center gap-3.5 px-5 py-4 text-left transition-colors hover:bg-ad-sunken"
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ad-accent-soft text-ad-accent">
          <Icon size={18} aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-ad-ink">
            {fieldGroup.title}
          </span>
          <span className="mt-0.5 block text-xs text-ad-muted">
            {fieldGroup.description}
          </span>
        </span>
        <ChevronDown
          size={17}
          aria-hidden="true"
          className={`shrink-0 text-ad-faint transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div className="collapse-panel" data-open={open}>
        <div>
          <div className="grid gap-5 border-t border-ad-hairline p-5 sm:grid-cols-2">
            {fieldGroup.fields.map((field) => (
              <SettingField
                key={field.name}
                field={field}
                value={initial[field.name]}
                media={media}
                error={
                  fieldError?.name === field.name ? fieldError.message : null
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Shows the brand as a visitor sees it, before any field is touched. */
function BrandPreview({ initial }: { initial: Record<string, unknown> }) {
  const logo = String(initial.logo ?? "");
  const logoWhite = String(initial.logoWhite ?? "");
  const name = String(initial.siteName ?? "IRILLIC");
  const tagline = String(initial.tagline ?? "");

  return (
    <section className="ad-card overflow-hidden rounded-2xl bg-ad-surface shadow-ad-sm ring-1 ring-ad-line">
      <div className="border-b border-ad-hairline px-5 py-3.5">
        <p className="text-[10px] font-bold uppercase tracking-[.16em] text-ad-faint">
          Live preview
        </p>
        <h2 className="mt-0.5 text-sm font-semibold text-ad-ink">
          How the brand appears today
        </h2>
      </div>
      <div className="grid gap-px bg-ad-hairline sm:grid-cols-2">
        <div className="bg-white p-5">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">
            On a light background
          </p>
          <div className="flex items-center gap-3">
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo} alt="" className="h-8 w-auto object-contain" />
            ) : (
              <span className="text-xs text-slate-400">No logo set</span>
            )}
            <span className="text-sm font-semibold text-slate-900">{name}</span>
          </div>
          {tagline ? (
            <p className="mt-3 text-xs text-slate-500">{tagline}</p>
          ) : null}
        </div>
        <div className="bg-slate-950 p-5">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[.14em] text-slate-500">
            On a dark background
          </p>
          <div className="flex items-center gap-3">
            {logoWhite ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoWhite}
                alt=""
                className="h-8 w-auto object-contain"
              />
            ) : (
              <span className="text-xs text-slate-500">No white logo set</span>
            )}
            <span className="text-sm font-semibold text-white">{name}</span>
          </div>
          {tagline ? (
            <p className="mt-3 text-xs text-slate-400">{tagline}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function SettingField({
  field,
  value,
  media,
  error,
}: {
  field: Field;
  value: unknown;
  media: MediaOption[];
  error: string | null;
}) {
  const initialValue = String(value ?? "");
  const errorId = error ? `${field.name}-error` : undefined;
  // The ring is the only thing that marks the field once the page has scrolled
  // to it, so it replaces the usual hairline rather than sitting beside it.
  const ring = error
    ? "ring-2 ring-rose-500 focus:ring-rose-500"
    : "ring-1 ring-ad-line focus:ring-ad-accent";

  return (
    <label className={field.full ? "sm:col-span-2" : undefined}>
      <span className="mb-1.5 block text-xs font-semibold text-ad-muted">
        {field.label} {field.required ? <Req /> : null}
      </span>
      {field.type === "textarea" ? (
        <textarea
          name={field.name}
          aria-label={field.label}
          rows={3}
          required={field.required}
          minLength={field.minLength}
          maxLength={field.maxLength}
          defaultValue={initialValue}
          placeholder={field.placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={`w-full rounded-xl bg-ad-surface p-3.5 text-sm leading-6 text-ad-ink outline-none placeholder:text-ad-faint ${ring}`}
        />
      ) : field.type === "asset" ? (
        <AssetField
          name={field.name}
          label={field.label}
          required={field.required}
          initialValue={initialValue}
          media={media}
          error={error}
          errorId={errorId}
        />
      ) : field.type === "color" ? (
        <span className="flex items-center gap-3">
          <input
            name={field.name}
            type="color"
            defaultValue={initialValue || "#ffffff"}
            className="h-11 w-20 cursor-pointer rounded-xl bg-ad-surface p-1 ring-1 ring-ad-line"
          />
          <span className="font-mono text-xs text-ad-faint">
            {initialValue || "#ffffff"}
          </span>
        </span>
      ) : field.type === "phone" ? (
        <PhoneField
          name={field.name}
          label={field.label}
          initialValue={initialValue}
          error={error}
          errorId={errorId}
        />
      ) : (
        <input
          name={field.name}
          type={field.type}
          aria-label={field.label}
          defaultValue={initialValue}
          placeholder={field.placeholder}
          pattern={field.pattern}
          title={field.title}
          minLength={field.minLength}
          maxLength={field.maxLength}
          min={field.min}
          max={field.max}
          required={field.required}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={`${INPUT_CLASS} ${ring}`}
        />
      )}
      {error ? (
        <span
          id={errorId}
          role="alert"
          className="mt-1.5 flex items-start gap-1.5 text-[11px] font-semibold leading-5 text-rose-500"
        >
          <AlertCircle size={12} className="mt-[3px] shrink-0" />
          {error}
        </span>
      ) : null}
      {field.hint ? (
        <span className="mt-1.5 block text-[11px] leading-5 text-ad-faint">
          {field.hint}
        </span>
      ) : null}
      {field.usedOn ? (
        <span className="mt-1.5 flex items-start gap-1.5 text-[11px] leading-5 text-ad-faint">
          <Globe size={11} className="mt-[3px] shrink-0" aria-hidden="true" />
          {field.usedOn}
        </span>
      ) : null}
    </label>
  );
}

/** The ten national digits inside a stored number such as "+91 76520 68867". */
function nationalDigits(stored: string): string {
  const digits = stored.replace(/[^0-9]/g, "");
  return digits.length > 10 ? digits.slice(-10) : digits;
}

/**
 * An Indian mobile number, as a fixed +91 and ten editable digits.
 *
 * A free text box invited "+91-765 206 8867", "0765 206 8867" and
 * "917652068867", all of which reach the website's tel: link differently.
 * Fixing the country code and taking only the ten digits after it means there
 * is one shape to validate and one shape to print.
 */
function PhoneField({
  name,
  label,
  initialValue,
  error,
  errorId,
}: {
  name: string;
  label: string;
  initialValue: string;
  error: string | null;
  errorId?: string;
}) {
  const [digits, setDigits] = useState(() => nationalDigits(initialValue));
  const incomplete = digits.length > 0 && digits.length < 10;

  return (
    <>
      <span
        className={`flex items-stretch overflow-hidden rounded-xl bg-ad-surface ${
          error
            ? "ring-2 ring-rose-500"
            : "ring-1 ring-ad-line focus-within:ring-ad-accent"
        }`}
      >
        <span className="grid shrink-0 place-items-center border-r border-ad-line bg-ad-sunken px-3.5 text-sm font-semibold text-ad-muted">
          +91
        </span>
        <input
          name={name}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          aria-label={label}
          value={digits}
          onChange={(event) =>
            setDigits(event.target.value.replace(/[^0-9]/g, "").slice(0, 10))
          }
          placeholder="76520 68867"
          pattern="[6-9][0-9]{9}"
          title="Enter the ten digits that follow +91, starting with 6, 7, 8 or 9."
          maxLength={10}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className="h-11 w-full bg-transparent px-3.5 text-sm text-ad-ink outline-none placeholder:text-ad-faint"
        />
      </span>
      <span
        className={`mt-1.5 block text-[11px] leading-5 ${incomplete ? "text-amber-600" : "text-ad-faint"}`}
      >
        {digits.length}/10 digits
        {digits.length === 0 ? " — leave empty to hide the phone number" : ""}
      </span>
    </>
  );
}

/**
 * An image path with a live thumbnail. Uploaded assets are offered through a
 * datalist, so the path can either be chosen or typed by hand.
 */
function AssetField({
  name,
  label,
  required,
  initialValue,
  media,
  error,
  errorId,
}: {
  name: string;
  label: string;
  required?: boolean;
  initialValue: string;
  media: MediaOption[];
  error: string | null;
  errorId?: string;
}) {
  const [value, setValue] = useState(initialValue);
  const listId = `${name}-assets`;
  const images = media.filter((asset) => asset.mimeType.startsWith("image/"));

  return (
    <>
      <span className="flex items-center gap-3">
        <span className="grid h-11 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-ad-sunken ring-1 ring-ad-line">
          {value ? (
            // The asset is served from the CMS at its original URL.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt=""
              className="h-full w-full object-contain p-1"
            />
          ) : (
            <ImageIcon size={15} className="text-ad-faint" aria-hidden="true" />
          )}
        </span>
        <input
          name={name}
          type="text"
          // The surrounding <label> also wraps the library picker and the
          // hints, so the field names itself rather than letting the panel's
          // validator read all of that back as the field name.
          aria-label={label}
          required={required}
          list={images.length ? listId : undefined}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="/images/logo/irillic-logo-blue.png"
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={`${INPUT_CLASS} ${error ? "ring-2 ring-rose-500 focus:ring-rose-500" : "ring-1 ring-ad-line focus:ring-ad-accent"}`}
        />
      </span>
      {images.length ? (
        <>
          <datalist id={listId}>
            {images.map((asset) => (
              <option key={asset.id} value={asset.url}>
                {asset.name}
              </option>
            ))}
          </datalist>
          {/* Typing into the field filters the datalist, but an administrator
              who does not know the file name needs the whole library in view. */}
          <select
            aria-label="Choose from the media library"
            value={images.some((asset) => asset.url === value) ? value : ""}
            onChange={(event) => setValue(event.target.value)}
            className="mt-1.5 h-9 w-full rounded-lg bg-ad-surface px-2 text-xs ring-1 ring-ad-line"
          >
            <option value="">Choose from the media library…</option>
            {images.map((asset) => (
              <option key={asset.id} value={asset.url}>
                {asset.name}
              </option>
            ))}
          </select>
        </>
      ) : null}
      {/* Opened in a new tab so an unsaved form is never navigated away from. */}
      <span className="mt-1.5 flex items-center gap-1.5 text-[11px] text-ad-faint">
        <Upload size={11} aria-hidden="true" />
        <Link
          href="/dashboard/media"
          target="_blank"
          rel="noopener"
          className="text-ad-accent underline"
        >
          {images.length
            ? "Manage the media library"
            : "Upload to the media library"}
        </Link>
        <span className="sr-only">(opens in a new tab)</span>
      </span>
    </>
  );
}
