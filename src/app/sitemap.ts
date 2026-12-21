import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://irillic.com";
  return [
    "/",
    "/about-us",
    "/products",
    "/l-nm",
    "/products/irillic-nm",
    "/clinical-applications",
    "/clinical-resources",
    "/expert-talks",
    "/lymphedema-corner",
    "/irillic-care",
    "/news-events",
    "/careers",
    "/contact",
  ].map((path) => ({ url: new URL(path, origin).href }));
}
