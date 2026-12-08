import type { ComponentProps, ReactNode } from "react";
import { Breadcrumbs } from "@/components/shared/page-sections";
import {
  ProductGallery,
  type GalleryView,
} from "@/components/shared/product-gallery";

export function ProductDetailHero({
  breadcrumbs,
  views,
  tag,
  title,
  summary,
  badges,
  badgesLabel,
  keySpecs = [],
  actions,
}: {
  breadcrumbs: ComponentProps<typeof Breadcrumbs>["items"];
  views: GalleryView[];
  tag: string;
  title: string;
  summary: string | null;
  badges: string[];
  badgesLabel: string;
  keySpecs?: { label: string; value: string }[];
  actions: ReactNode;
}) {
  return (
    <section className="phero" aria-labelledby="page-title">
      <div className="wrap">
        <Breadcrumbs items={breadcrumbs} />
        <div className="phero__grid">
          <ProductGallery views={views} />
          <div className="phero__copy">
            <p className="tag reveal">{tag}</p>
            <h1 className="subhero__title reveal" id="page-title">
              {title}
              <span className="dot">.</span>
            </h1>
            {summary && <p className="subhero__summary reveal">{summary}</p>}
            {badges.length > 0 && (
              <ul className="badges reveal" aria-label={badgesLabel}>
                {badges.map((badge) => (
                  <li key={badge}>
                    <strong>{badge}</strong>
                  </li>
                ))}
              </ul>
            )}
            {keySpecs.length > 0 && (
              <dl className="keyspecs reveal">
                {keySpecs.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="phero__ctas reveal">{actions}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
