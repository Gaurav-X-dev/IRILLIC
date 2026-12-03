import type { Metadata } from "next";
import {
  getNewRouteContent,
  getNewRouteMetadata,
} from "@/lib/new-route-content";

export async function generateMetadata(): Promise<Metadata> {
  return getNewRouteMetadata("data-deletion-policy");
}

/**
 * Static legal reading page for IRILLIC's User Data Deletion Policy.
 * Inherits the global site Header, Footer, and Theme 1 tokens from (site)/layout.
 */
export default async function DataDeletionPolicyPage() {
  const copy = await getNewRouteContent("data-deletion-policy");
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
              <h2 id="purpose">{copy.policyPurpose.title}</h2>
              <p>{copy.policyPurpose.text}</p>
              <p>{copy.policyPurpose.text2}</p>

              <h2 id="scope">{copy.policyScope.title}</h2>
              <p>{copy.policyScope.text}</p>
              <ul>
                <li>{copy.policyScope.listItem}</li>
                <li>{copy.policyScope.listItem2}</li>
                <li>{copy.policyScope.listItem3}</li>
                <li>{copy.policyScope.listItem4}</li>
              </ul>
              <p>{copy.policyScope.text2}</p>
              <ul>
                <li>{copy.policyScope.listItem5}</li>
                <li>{copy.policyScope.listItem6}</li>
                <li>{copy.policyScope.listItem7}</li>
                <li>{copy.policyScope.listItem8}</li>
                <li>{copy.policyScope.listItem9}</li>
              </ul>

              <h2 id="rights">{copy.policyRights.title}</h2>
              <p>{copy.policyRights.text}</p>
              <ul>
                <li>{copy.policyRights.listItem}</li>
                <li>{copy.policyRights.listItem2}</li>
                <li>{copy.policyRights.listItem3}</li>
              </ul>
              <p>{copy.policyRights.text2}</p>
              <ol>
                <li>{copy.policyRights.listItem4}</li>
                <li>{copy.policyRights.listItem5}</li>
                <li>{copy.policyRights.listItem6}</li>
                <li>{copy.policyRights.listItem7}</li>
              </ol>

              <h2 id="not-eligible">{copy.policyNotEligible.title}</h2>
              <p>{copy.policyNotEligible.text}</p>
              <ul>
                <li>{copy.policyNotEligible.listItem}</li>
                <li>{copy.policyNotEligible.listItem2}</li>
                <li>{copy.policyNotEligible.listItem3}</li>
              </ul>
              <p>{copy.policyNotEligible.text2}</p>

              <h2 id="procedure">{copy.policyProcedure.title}</h2>
              <p>
                {copy.policyProcedure.text}{" "}
                <a href={copy.policyProcedure.href}>
                  {copy.policyProcedure.linkLabel}
                </a>
                {copy.policyProcedure.text2}
              </p>
              <ul className="policy-doc__steps">
                <li>{copy.policyProcedure.listItem}</li>
                <li>
                  {copy.policyProcedure.listItem2}
                  <ul>
                    <li>{copy.policyProcedure.listItem3}</li>
                    <li>{copy.policyProcedure.listItem4}</li>
                    <li>{copy.policyProcedure.listItem5}</li>
                    <li>{copy.policyProcedure.listItem6}</li>
                  </ul>
                </li>
                <li>{copy.policyProcedure.listItem7}</li>
                <li>{copy.policyProcedure.listItem8}</li>
              </ul>

              <h2 id="retention">{copy.policyRetention.title}</h2>
              <p>{copy.policyRetention.text}</p>
              <ul>
                <li>{copy.policyRetention.listItem}</li>
                <li>{copy.policyRetention.listItem2}</li>
                <li>{copy.policyRetention.listItem3}</li>
                <li>{copy.policyRetention.listItem4}</li>
              </ul>
              <p>{copy.policyRetention.text2}</p>

              <h2 id="third-party">{copy.policyThirdParty.title}</h2>
              <p>{copy.policyThirdParty.text}</p>
              <p>{copy.policyThirdParty.text2}</p>

              <h2 id="contact">{copy.policyContact.title}</h2>
              <p>{copy.policyContact.text}</p>
              <p>
                {copy.policyContact.text2}{" "}
                <a href={copy.policyContact.href}>
                  {copy.policyContact.linkLabel}
                </a>
                <br />
                {copy.policyContact.text3}
              </p>

              <h2 id="updates">{copy.policyUpdates.title}</h2>
              <p>{copy.policyUpdates.text}</p>
              <p>{copy.policyUpdates.text2}</p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
