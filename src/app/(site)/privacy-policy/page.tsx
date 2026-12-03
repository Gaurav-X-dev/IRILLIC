import type { Metadata } from "next";
import {
  getNewRouteContent,
  getNewRouteMetadata,
} from "@/lib/new-route-content";

export async function generateMetadata(): Promise<Metadata> {
  return getNewRouteMetadata("privacy-policy");
}

/**
 * Static legal reading page for IRILLIC's Privacy Policy.
 * Inherits the global site Header, Footer, and .policy-doc styling.
 */
export default async function PrivacyPolicyPage() {
  const copy = await getNewRouteContent("privacy-policy");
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
              <p>{copy.policyIntro.text}</p>
              <p>{copy.policyIntro.text2}</p>

              <h2 id="scope">{copy.policyScope.title}</h2>
              <p>{copy.policyScope.text}</p>
              <p>{copy.policyScope.text2}</p>
              <p>{copy.policyScope.text3}</p>

              <h2 id="not-stored">{copy.policyNotStored.title}</h2>
              <p>{copy.policyNotStored.text}</p>
              <ul>
                <li>{copy.policyNotStored.listItem}</li>
                <li>{copy.policyNotStored.listItem2}</li>
                <li>{copy.policyNotStored.listItem3}</li>
                <li>{copy.policyNotStored.listItem4}</li>
              </ul>
              <p>{copy.policyNotStored.text2}</p>

              <h2 id="purpose">{copy.policyPurpose.title}</h2>
              <p>{copy.policyPurpose.text}</p>
              <ul>
                <li>{copy.policyPurpose.listItem}</li>
                <li>{copy.policyPurpose.listItem2}</li>
                <li>{copy.policyPurpose.listItem3}</li>
              </ul>

              <h2 id="sharing">{copy.policySharing.title}</h2>
              <p>{copy.policySharing.text}</p>

              <h2 id="cookies">{copy.policyCookies.title}</h2>
              <p>{copy.policyCookies.text}</p>

              <h2 id="retention">{copy.policyRetention.title}</h2>
              <p>{copy.policyRetention.text}</p>

              <h2 id="security">{copy.policySecurity.title}</h2>
              <p>{copy.policySecurity.text}</p>

              <h2 id="rights">{copy.policyRights.title}</h2>
              <p>{copy.policyRights.text}</p>

              <h2 id="children">{copy.policyChildren.title}</h2>
              <p>{copy.policyChildren.text}</p>

              <h2 id="changes">{copy.policyChanges.title}</h2>
              <p>{copy.policyChanges.text}</p>

              <h2 id="contact">{copy.policyContact.title}</h2>
              <address>
                {copy.policyContact.text}
                <br />
                {copy.policyContact.text2}
                <br />
                {copy.policyContact.text3}
                <br />
                {copy.policyContact.text4}
                <a href={copy.policyContact.href}>
                  {copy.policyContact.linkLabel}
                </a>{" "}
                {copy.policyContact.text5}
                <a href={copy.policyContact.href2}>7624973228</a>
              </address>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
