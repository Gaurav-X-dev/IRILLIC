/**
 * Human names, help text and a sensible order for the fields inside a section.
 *
 * The editor renders whatever keys the content holds, so without this the
 * panel showed "Href", "Tab", "Text" in storage order. Editors think in terms
 * of what appears on the page: title first, then the body, then the image, then
 * the link.
 */

export interface FieldMeta {
  label: string;
  hint?: string;
  /** Lower sorts first. */
  weight: number;
  /** Renders as a long text area regardless of the current length. */
  long?: boolean;
}

const FIELDS: Record<string, FieldMeta> = {
  openingsUrl: {
    label: "See current openings URL",
    hint: "Enter the full HTTPS link for the button in the Careers hero.",
    weight: 52,
  },
  ifu: { label: "Instructions for Use (PDF)", weight: 46 },
  brochure: {
    label: "Product brochure (PDF)",
    hint: "Choose the PDF that the Download brochure button should open.",
    weight: 10,
  },
  widgetCode: {
    label: "Zoho SalesIQ widget code",
    hint: "Paste the code after wc= from the SalesIQ embed link to enable live chat across the public website.",
    weight: 10,
  },
  autoOpen: {
    label: "Open chat immediately on the QR Chat page",
    hint: "The website opens live chat once per browser tab. Enable this to skip the delay on the QR Chat page.",
    weight: 12,
  },
  chatButtonLabel: { label: "Chat button text", weight: 20 },
  chatLoadingMessage: { label: "Chat loading message", weight: 25 },
  chatUnavailableMessage: { label: "Chat unavailable message", weight: 26 },
  whatsappNumber: {
    label: "WhatsApp business number",
    hint: "Include + and the country code, for example +919900086946.",
    weight: 20,
  },
  whatsappMessage: {
    label: "Prefilled WhatsApp message",
    weight: 30,
    long: true,
  },
  whatsappButtonLabel: { label: "WhatsApp button text", weight: 35 },
  showFloatingWhatsapp: {
    label: "Show floating WhatsApp shortcut",
    hint: "Show the WhatsApp button across the public website.",
    weight: 40,
  },
  chatTopics: { label: "Chat topics", weight: 20 },
  // Identity and headings
  label: {
    label: "Eyebrow",
    hint: "The small line above the title.",
    weight: 10,
  },
  eyebrow: { label: "Eyebrow", weight: 10 },
  tab: {
    label: "Tab name",
    hint: "Shown on the slide or tab button.",
    weight: 11,
  },
  title: { label: "Title", weight: 20 },
  heading: { label: "Heading", weight: 20 },
  subtitle: { label: "Subtitle", weight: 25 },
  name: {
    label: "Person name",
    hint: "The person's full name shown as the main card heading.",
    weight: 20,
  },
  role: {
    label: "Designation / role",
    hint: "Job title, for example Chief Executive Officer or Product Manager.",
    weight: 22,
  },
  focusLine: {
    label: "Short responsibility line",
    hint: "Optional short summary shown inside the full profile.",
    weight: 24,
  },
  mono: {
    label: "Role abbreviation",
    hint: "Short badge text, for example CEO, CTO or QRA.",
    weight: 25,
  },
  group: { label: "Team / group", weight: 26 },
  organisation: { label: "Organisation / location", weight: 24 },

  // Body copy
  text: { label: "Body text", weight: 30, long: true },
  description: { label: "Description", weight: 30, long: true },
  intro: { label: "Intro", weight: 31, long: true },
  body: { label: "Body text", weight: 31, long: true },
  summary: { label: "Summary", weight: 32, long: true },
  bio: { label: "Biography", weight: 33, long: true },
  copy: { label: "Copy", weight: 33, long: true },
  quote: { label: "Quote", weight: 34, long: true },

  // Media
  image: {
    label: "Image",
    hint: "Path to an image in the media library, for example /images/theme/hero.svg",
    weight: 40,
  },
  imageAlt: {
    label: "Image description",
    hint: "Describes the image for screen readers and when it fails to load.",
    weight: 41,
  },
  yt: {
    label: "YouTube video ID",
    hint: "The 11-character ID from the YouTube link.",
    weight: 43,
  },
  li: {
    label: "External video URL",
    hint: "Use a full HTTPS link, for example a LinkedIn video.",
    weight: 44,
  },
  who: { label: "Speakers", weight: 28 },
  portalUrl: {
    label: "Learning portal URL",
    hint: "A full HTTPS address. Leave empty to direct visitors to Request access.",
    weight: 50,
  },
  len: { label: "Duration in seconds", weight: 62 },
  cat: { label: "Gallery category", weight: 64 },
  alt: { label: "Image description", weight: 41 },
  icon: { label: "Icon", weight: 42 },
  video: { label: "Video", weight: 43 },

  // Links and actions
  href: {
    label: "Link address",
    hint: "A page path such as /products, an anchor such as #contact, or a full https:// address.",
    weight: 50,
  },
  linkedInUrl: {
    label: "LinkedIn profile",
    hint: "Optional full LinkedIn profile URL shown over the portrait on hover.",
    weight: 51,
  },
  link: { label: "Link", weight: 50 },
  linkLabel: { label: "Link text", weight: 51 },
  cta: { label: "Button", weight: 52 },
  ctaLabel: { label: "Button text", weight: 52 },
  itemLinkLabel: {
    label: "Per-card link text",
    hint: "Repeated on every card in this block.",
    weight: 53,
  },
  itemLinkHref: { label: "Per-card link address", weight: 54 },
  file: {
    label: "File",
    hint: "The document a visitor downloads. Upload it to the media library first.",
    weight: 55,
  },
  external: { label: "Opens in a new tab", weight: 56 },

  // Values
  value: { label: "Value", weight: 60 },
  prefix: {
    label: "Prefix",
    hint: 'Shown before the number, for example "<", "~" or "up to". Leave empty for none.',
    weight: 59,
  },
  suffix: { label: "Suffix", weight: 62 },
  unit: { label: "Unit", weight: 62 },
  year: { label: "Year", weight: 63 },
  type: { label: "Type", weight: 64 },
  status: { label: "Status", weight: 65 },
  isActive: {
    label: "Active on website",
    hint: "Turn this off to keep the testimonial in admin without showing it publicly.",
    weight: 66,
  },
  autoPlay: {
    label: "Automatic sliding",
    hint: "Move to the next testimonial group automatically.",
    weight: 67,
  },
  intervalSeconds: {
    label: "Slide interval (seconds)",
    hint: "Choose a value from 3 to 15 seconds.",
    weight: 68,
  },

  // Accessibility and plumbing
  ariaLabel: {
    label: "Accessibility label",
    hint: "Read out by screen readers; not shown on the page.",
    weight: 90,
  },
  key: {
    label: "Key",
    hint: "Internal identifier — change with care.",
    weight: 95,
  },
  slug: {
    label: "Slug",
    hint: "Internal identifier — change with care.",
    weight: 95,
  },
  match: { label: "Matching paths", weight: 96 },
};

function titleise(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/^./, (letter) => letter.toUpperCase());
}

export function fieldMeta(key: string): FieldMeta {
  const numbered = key.match(
    /^(text|heading|fieldLabel|listItem|href|linkLabel)(\d+)$/,
  );
  if (numbered) {
    const base = fieldMeta(numbered[1]);
    return {
      ...base,
      label: `${base.label} ${numbered[2]}`,
      weight: base.weight + Number(numbered[2]) / 100,
    };
  }
  return FIELDS[key] ?? { label: titleise(key), weight: 70 };
}

/** Sorts a section's keys into the order they read on the page. */
export function orderFields(keys: string[]): string[] {
  return [...keys].sort((a, b) => {
    const diff = fieldMeta(a).weight - fieldMeta(b).weight;
    return diff !== 0 ? diff : a.localeCompare(b);
  });
}

/** True when the field holds a document for the visitor to download. */
export function isDocumentField(key: string, value: unknown): boolean {
  if (typeof value !== "string") return false;
  if (/^(file|document|pdf|brochure|ifu|attachment|asset)$/i.test(key)) return true;
  return /\.(pdf|docx?|xlsx?|pptx?|zip)$/i.test(value.trim());
}

/** True when the value is an image path the editor should preview. */
export function isImageField(key: string, value: unknown): boolean {
  if (typeof value !== "string") return false;
  if (/^(image|photo|logo|thumbnail|cover|banner)\d*$/i.test(key)) return true;
  return /\.(png|jpe?g|webp|svg|gif|avif)$/i.test(value.trim());
}

/** True when the field holds an MP4 selected from the media library. */
export function isVideoField(key: string, value: unknown): boolean {
  if (typeof value !== "string") return false;
  const path = value.trim();
  if (/^(video|videoUrl|videoSrc|videoFile)\d*$/i.test(key))
    return !path || /^(\/|https?:\/\/)/i.test(path);
  return /\.(mp4|webm|mov)(?:[?#].*)?$/i.test(path);
}
