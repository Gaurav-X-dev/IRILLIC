import { editableLnmProduct } from "@/validations/lnm-landing.validation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Download } from "lucide-react";
import { SectionHead, SubHero } from "@/components/shared/page-sections";
import { cmsService, getPublishedEntry } from "@/services/cms.service";
import { cmsMetadata } from "@/lib/cms-metadata";
import {
  getProductDetails,
  lnmProduct,
  productBrochureHref,
  productIfuHref,
} from "@/lib/product-card";
import { ProductBrochureLink } from "@/components/shared/product-brochure-link";
import {
  lnmDetailContentSchema,
  productCardContentSchema,
  productsPageContentSchema,
} from "@/validations/public-content.validation";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(await getPublishedEntry("page", "products"));
}

export default async function ProductsPage() {
  const [entries, pageEntry] = await Promise.all([
    cmsService.published("product"),
    getPublishedEntry("page", "products"),
  ]);
  if (!pageEntry)
    throw new Error("Published products page content is missing.");
  const pageContent = productsPageContentSchema.parse(pageEntry.content);
  const products = entries.map((entry) => {
    const { ifu, ...cardContent } = entry.content;
    const details = productCardContentSchema.parse(cardContent);
    const knownProduct = getProductDetails(entry.slug, details.anchor);
    const legacyBrochure =
      knownProduct === lnmProduct
        ? lnmDetailContentSchema.safeParse(entry.content).data?.pageCopy
            .secondary.href
        : undefined;
    return {
      ...entry,
      details,
      knownProduct,
      ifuHref:
        productIfuHref(ifu) ||
        (knownProduct === lnmProduct
          ? editableLnmProduct(entry.content).lnmLanding.copy.instructionsForUse
          : ""),
      brochureHref: knownProduct
        ? productBrochureHref(
            knownProduct,
            details.secondary.href,
            legacyBrochure,
          )
        : undefined,
    };
  });
  return (
    <main id="main">
      <SubHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Innovations & Systems", href: "/products" },
          { label: "Products" },
        ]}
        tag={pageContent.hero.tag}
        title={pageContent.hero.title}
        summary={pageContent.hero.summary}
      />

      <section className="section" id="compare" aria-labelledby="compare-title">
        <div className="wrap">
          <SectionHead
            label={pageContent.portfolio.label}
            title={pageContent.portfolio.title}
            id="compare-title"
          />
          <div className="systems">
            {products.map(
              ({
                id,
                title,
                summary,
                details,
                knownProduct,
                brochureHref,
                ifuHref,
              }) => (
                <article className="system reveal" id={details.anchor} key={id}>
                  <div className="system__stage">
                    <Image
                      src={details.image}
                      alt={details.imageAlt}
                      width={600}
                      height={450}
                      unoptimized
                    />
                    <span className="system__flag">{details.approach}</span>
                  </div>
                  <div className="system__body">
                    <ul className="chips">
                      {details.chips.map((chip) => (
                        <li key={chip}>{chip}</li>
                      ))}
                    </ul>
                    <h2 className="system__title">{title}</h2>
                    <p>{summary}</p>
                    <ul className="ticks">
                      {details.features.map((t) => (
                        <li key={t}>
                          <Check className="i" aria-hidden="true" /> {t}
                        </li>
                      ))}
                    </ul>
                    <div className="system__actions">
                      {knownProduct && brochureHref ? (
                        <>
                          <Link className="pill" href={knownProduct.route}>
                            Explore {knownProduct.name}{" "}
                            <ArrowRight className="i" aria-hidden="true" />
                          </Link>
                          <ProductBrochureLink
                            className="link"
                            name={knownProduct.name}
                            href={brochureHref}
                          />
                        </>
                      ) : (
                        <>
                          <Link className="pill" href={details.primary.href}>
                            {details.primary.label}{" "}
                            <ArrowRight className="i" aria-hidden="true" />
                          </Link>
                          <Link className="link" href={details.secondary.href}>
                            {details.secondary.label}{" "}
                            {details.secondary.icon === "download" ? (
                              <Download className="i" aria-hidden="true" />
                            ) : (
                              <ArrowRight className="i" aria-hidden="true" />
                            )}
                          </Link>
                        </>
                      )}
                      {ifuHref && (
                        <a
                          className="link"
                          href={ifuHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Download IFU{" "}
                          <Download className="i" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="quickbar" aria-label={pageContent.quick.ariaLabel}>
        <div className="wrap quickbar__inner">
          <p className="quickbar__label">
            <Download className="i" aria-hidden="true" />{" "}
            {pageContent.quick.label}
          </p>
          <ul>
            {pageContent.quickDownloads.map((q) => (
              <li key={q}>
                <Link href={pageContent.quick.href}>
                  {q} <span>{pageContent.quick.format}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="pill pill--sm" href={pageContent.quick.allHref}>
            {pageContent.quick.allLabel}{" "}
            <ArrowRight className="i" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
