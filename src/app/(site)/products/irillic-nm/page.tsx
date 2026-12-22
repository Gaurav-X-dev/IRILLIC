import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ProductBrochureLink } from "@/components/shared/product-brochure-link";
import { ProductDetailHero } from "@/components/shared/product-detail-hero";
import { ProductIfuLink } from "@/components/shared/product-ifu-link";
import { cmsMetadata } from "@/lib/cms-metadata";
import { nmProduct, productBrochureHref, productIfuHref } from "@/lib/product-card";
import { getPublishedEntry } from "@/services/cms.service";
import { productCardContentSchema } from "@/validations/public-content.validation";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(await getPublishedEntry("product", "irillic-nm"));
}

export default async function NmProductPage() {
  const entry = await getPublishedEntry("product", "irillic-nm");
  if (!entry) notFound();

  const { ifu, ...cardContent } = entry.content;
  const product = productCardContentSchema.parse(cardContent);
  const brochureHref = productBrochureHref(nmProduct, product.secondary.href);

  return (
    <main id="main">
      <ProductDetailHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: nmProduct.name },
        ]}
        views={[
          {
            src: product.image,
            alt: product.imageAlt,
            label: nmProduct.name,
            width: 600,
            height: 450,
          },
        ]}
        tag={product.approach}
        title={entry.title}
        summary={entry.summary}
        badges={product.chips}
        badgesLabel="Product highlights"
        actions={
          <>
            <ProductBrochureLink
              className="pill pill--lg"
              name={nmProduct.name}
              href={brochureHref}
            />
            <ProductIfuLink className="pill pill--lg" href={productIfuHref(ifu)} />
          </>
        }
      />
      {product.features.length > 0 && (
        <section
          className="section"
          id="features"
          aria-labelledby="features-title"
        >
          <div className="wrap">
            <h2 className="h2" id="features-title">
              Key features
            </h2>
            <ul className="ticks">
              {product.features.map((feature) => (
                <li key={feature}>
                  <Check className="i" aria-hidden="true" /> {feature}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
