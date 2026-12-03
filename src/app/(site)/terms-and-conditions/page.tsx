import type { Metadata } from "next";
import {
  getNewRouteContent,
  getNewRouteMetadata,
} from "@/lib/new-route-content";

export async function generateMetadata(): Promise<Metadata> {
  return getNewRouteMetadata("terms-and-conditions");
}

/**
 * Static legal reading page for IRILLIC's Terms & Conditions.
 * Inherits the global site Header, Footer, and .policy-doc styling.
 */
export default async function TermsAndConditionsPage() {
  const copy = await getNewRouteContent("terms-and-conditions");
  return (
    <main id="main">
      <section className="section" aria-labelledby="policy-title">
        <div className="wrap">
          <article className="policy-doc">
            <span className="label">{copy.policyIntro.label}</span>
            <h1 className="policy-doc__title" id="policy-title">
              {copy.policyIntro.title}
            </h1>
            <p className="policy-doc__updated">
              {copy.policyIntro.lastUpdated}
            </p>

            <div className="policy-doc__body">
              <h2 id="acceptance">{copy.policyAcceptance.title}</h2>
              <p>{copy.policyAcceptance.text}</p>

              <h2 id="restrictions">{copy.policyRestrictions.title}</h2>
              <p>{copy.policyRestrictions.text}</p>
              <ul>
                <li>{copy.policyRestrictions.listItem}</li>
                <li>{copy.policyRestrictions.listItem2}</li>
              </ul>

              <h2 id="ip">{copy.policyIp.title}</h2>
              <p>{copy.policyIp.text}</p>

              <h2 id="third-party">{copy.policyThirdParty.title}</h2>
              <p>{copy.policyThirdParty.text}</p>

              <h2 id="termination">{copy.policyTermination.title}</h2>
              <p>{copy.policyTermination.text}</p>

              <h2 id="law">{copy.policyLaw.title}</h2>
              <p>{copy.policyLaw.text}</p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
