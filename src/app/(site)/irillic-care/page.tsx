import {
  getNewRouteContent,
  getNewRouteMetadata,
} from "@/lib/new-route-content";
import Link from "next/link";
import { Building2, Handshake, Info, UserCheck, Wrench } from "lucide-react";
import {
  IrillicCareAccessForm,
  IrillicCareHero,
} from "@/components/shared/irillic-care-view";

export function generateMetadata() {
  return getNewRouteMetadata("irillic-care");
}

/**
 * Frontend IRILLIC Care page (/irillic-care) for internal teams, distributors,
 * partners, and biomedical engineers.
 */
export default async function IrillicCarePage() {
  const copy = await getNewRouteContent("irillic-care");
  return (
    <main id="main" className="ic-page">
      <IrillicCareHero copy={copy} />

      <section className="ic-band" id="who" aria-labelledby="h-who">
        <div className="wrap">
          <div className="ic-sec-head">
            <h2 id="h-who">{copy.who.title}</h2>
            <p className="ic-lead">{copy.who.text}</p>
          </div>
          <ul className="ic-aud">
            <li>
              <span className="ic-aud__ic">
                <UserCheck size={28} aria-hidden="true" />
              </span>
              <h3>{copy.who.heading}</h3>
              <p>{copy.who.text2}</p>
            </li>
            <li>
              <span className="ic-aud__ic">
                <Building2 size={28} aria-hidden="true" />
              </span>
              <h3>{copy.who.heading2}</h3>
              <p>{copy.who.text3}</p>
            </li>
            <li>
              <span className="ic-aud__ic">
                <Handshake size={28} aria-hidden="true" />
              </span>
              <h3>{copy.who.heading3}</h3>
              <p>{copy.who.text4}</p>
            </li>
            <li>
              <span className="ic-aud__ic">
                <Wrench size={28} aria-hidden="true" />
              </span>
              <h3>{copy.who.heading4}</h3>
              <p>{copy.who.text5}</p>
            </li>
          </ul>
          <div className="ic-surgeon">
            <span className="ic-surgeon__ic" aria-hidden="true">
              <Info size={22} color="#120304" />
            </span>
            <p>
              <b>{copy.who.text6}</b>
              {copy.who.text7}
            </p>
            <Link className="ic-btn ic-btn--ink" href={copy.who.href}>
              {copy.who.text8}
            </Link>
          </div>
        </div>
      </section>

      <section
        className="ic-band ic-band--canvas"
        id="how"
        aria-labelledby="h-how"
      >
        <div className="wrap">
          <div className="ic-sec-head">
            <h2 id="h-how">{copy.how.title}</h2>
            <p className="ic-lead">{copy.how.text}</p>
          </div>
          <ol className="ic-steps">
            <li>
              <h3>{copy.how.heading}</h3>
              <p>{copy.how.text2}</p>
              <a className="ic-btn ic-btn--blue" href="#access">
                {copy.how.linkLabel}
              </a>
            </li>
            <li>
              <h3>{copy.how.heading2}</h3>
              <p>{copy.how.text3}</p>
              <a
                className="ic-btn ic-btn--ink"
                href={copy.hero.portalUrl || "#access"}
                target={copy.hero.portalUrl ? "_blank" : undefined}
                rel={copy.hero.portalUrl ? "noopener noreferrer" : undefined}
              >
                {copy.how.linkLabel2}
              </a>
            </li>
            <li>
              <h3>{copy.how.heading3}</h3>
              <p>{copy.how.text4}</p>
            </li>
          </ol>
        </div>
      </section>

      <IrillicCareAccessForm copy={copy} />

      <section
        className="ic-band ic-band--canvas"
        id="help"
        aria-labelledby="h-help"
      >
        <div className="wrap ic-faq-grid">
          <div>
            <h2 id="h-help">{copy.help.title}</h2>
            <p className="ic-lead">
              {copy.help.text}{" "}
              <a href={copy.help.href}>{copy.help.linkLabel}</a>.
            </p>
          </div>
          <div>
            <details>
              <summary>{copy.help.question}</summary>
              <p>{copy.help.text2}</p>
            </details>
            <details>
              <summary>{copy.help.question2}</summary>
              <p>{copy.help.text3}</p>
            </details>
            <details>
              <summary>{copy.help.question3}</summary>
              <p>{copy.help.text4}</p>
            </details>
            <details>
              <summary>{copy.help.question4}</summary>
              <p>{copy.help.text5}</p>
            </details>
            <details>
              <summary>{copy.help.question5}</summary>
              <p>{copy.help.text6}</p>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}
