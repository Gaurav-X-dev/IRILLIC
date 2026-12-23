import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ProductRevealVideo } from "./product-reveal-video";
import { SmartLink } from "./smart-link";
import "./product-reveal.css";

const systems = [
  {
    name: ".nm HD",
    route: "/products/irillic-nm",
    image: "nm.webp",
    clip: "nm-live",
    details: ["1920 × 1080", "Hand-held NIR camera", "2× digital zoom"],
    lens: "nm-probe.webp",
  },
  {
    name: "L.nm",
    route: "/l-nm",
    image: "lnm.webp",
    clip: "lnm-live",
    details: ["True 4K", "Multi-view", "4K ICG camera head", "2 TB recording"],
    lens: "lnm-cam.webp",
  },
] as const;

type RevealProduct = {
  label: string;
  title: string;
  text: string;
  href: string;
};

export function ProductReveal({
  section,
  products,
  demo,
}: {
  section: {
    label: string;
    title: string;
    intro: string;
    finale: string;
    link: { label: string; href: string };
    itemLinkLabel: string;
  };
  products: RevealProduct[];
  demo: { label: string; href: string };
}) {
  const chapters = systems.flatMap((system, index) => {
    const product = products[index];
    if (!product) return [];
    return [{
      ...system,
      product,
      href: !product.href || product.href === "#contact" ? system.route : product.href,
    }];
  });

  return (
    <section className="product-reveal" id="divisions" aria-labelledby="div-title">
      <header className="product-reveal__intro">
        <p className="product-reveal__kicker">{section.label}</p>
        <h2 id="div-title">{section.title}</h2>
        <p>{section.intro}</p>
      </header>

      {chapters.map(({ name, product, href, image, clip, details, lens }, index) => (
        <article key={name} className="product-reveal__chapter">
          <div className="product-reveal__scene">
            <div className="product-reveal__copy">
              <p className="product-reveal__kicker">{product.label}</p>
              <h3>{product.title}</h3>
              <p>{product.text}</p>
              <SmartLink className="product-reveal__button" href={href}>
                {section.itemLinkLabel} {name} <ArrowRight size={18} aria-hidden="true" />
              </SmartLink>
            </div>
            <div className="product-reveal__visual">
              <div className={`product-reveal__frame product-reveal__frame--${index === 0 ? "nm" : "lnm"}`}>
                {index === 1 && (
                  <Image className="product-reveal__tower" src={`/showcase/${image}`} alt="" fill sizes="(max-width: 760px) 82vw, 38vw" />
                )}
                <div className="product-reveal__monitor">
                  <Image src={`/showcase/${index === 0 ? image : "lnm-front.webp"}`} alt={name} fill sizes="(max-width: 760px) 82vw, 38vw" />
                  <ProductRevealVideo clip={clip} />
                </div>
              </div>
              <ul className="product-reveal__callouts" aria-label={`${name} features`}>
                {details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
              <Image className="product-reveal__lens" alt="" src={`/showcase/${lens}`} width={96} height={96} />
            </div>
          </div>
        </article>
      ))}

      <div className="product-reveal__final">
        <h3>{section.finale}</h3>
        <div className="product-reveal__systems">
          {chapters.map(({ name, product, image, href }) => (
            <div key={name}>
              <Image src={`/showcase/${image}`} alt="" width={300} height={420} />
              <h4>{product.title}</h4>
              <SmartLink className="product-reveal__button" href={href}>
                {section.itemLinkLabel} {name}
              </SmartLink>
            </div>
          ))}
        </div>
        <div className="product-reveal__actions">
          <SmartLink href={demo.href}>{demo.label}</SmartLink>
          <SmartLink href={section.link.href}>{section.link.label}</SmartLink>
        </div>
      </div>
    </section>
  );
}
