import { isSafePublicUrl } from "@/lib/safe-url";

export const nmProduct = {
  name: "IRILLIC .nm",
  route: "/products/irillic-nm",
  brochure: "/docs/irillic-nm-brochure.pdf",
};

export const lnmProduct = {
  name: "IRILLIC L.nm",
  route: "/products/irillic-l-nm",
  brochure: "/docs/irillic-l-nm-brochure.pdf",
};

export function getProductDetails(slug: string, anchor: unknown) {
  if (slug === "irillic-nm" || anchor === "nm") return nmProduct;
  if (slug === "irillic-l-nm" || anchor === "lnm") return lnmProduct;
  return null;
}

export function isProductBrochure(href: unknown): href is string {
  return (
    typeof href === "string" &&
    /^(?:\/|https?:\/\/)/i.test(href) &&
    /\.pdf$/i.test(href.split(/[?#]/, 1)[0]) &&
    isSafePublicUrl(href)
  );
}

export function productBrochureHref(
  product: { brochure: string },
  ...configured: unknown[]
) {
  return configured.find(isProductBrochure) ?? product.brochure;
}
