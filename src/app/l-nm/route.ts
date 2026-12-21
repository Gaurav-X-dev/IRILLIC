import template from "./template.json";
import { getPublishedEntry } from "@/services/cms.service";
import { editableLnmProduct } from "@/validations/lnm-landing.validation";

export const dynamic = "force-dynamic";

function html(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function scriptData(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export async function GET() {
  const product = await getPublishedEntry("product", "irillic-l-nm");
  if (!product) return new Response("L.nm product not found", { status: 404 });
  const { lnmLanding } = editableLnmProduct(product.content);
  const videos = Object.fromEntries(
    Object.entries(lnmLanding.videoSlots).map(([key, item]) => [
      key,
      item.video
        ? {
            src: item.video,
            poster: item.image,
            title: item.title,
            note: item.note,
          }
        : null,
    ]),
  );
  const reel = lnmLanding.featureReel.map(
    ({ slot, title, description, whiteLight }) => ({
      id: slot,
      slot,
      t: title,
      d: description,
      sy: whiteLight ? ["nir", "wl"] : ["nir"],
    }),
  );
  const values: Record<string, string> = {
    ...Object.fromEntries(
      Object.entries(lnmLanding.copy).map(([key, value]) => [key, html(value)]),
    ),
    VIDEOS: scriptData(videos),
    REEL: scriptData(reel),
    SCHEDULE: scriptData(lnmLanding.liveSchedule),
    SURG: scriptData(lnmLanding.procedures),
    GROUPS: scriptData(lnmLanding.featureGroups),
    FAQ: lnmLanding.faq.map(({ question, answer }) =>
      `<details><summary>${html(question)}</summary><p>${html(answer)}</p></details>`,
    ).join("\n"),
  };
  return new Response(
    template
      .join("\n")
      .replace(/__CMS_([A-Za-z]+)__/g, (_, key: string) => values[key] ?? ""),
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    },
  );
}
