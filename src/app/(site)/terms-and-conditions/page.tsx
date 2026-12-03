import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | IRILLIC",
  description:
    "Terms of Use and Terms of Service for accessing IRILLIC's website and services.",
};

/**
 * Static legal reading page for IRILLIC's Terms & Conditions.
 * Inherits the global site Header, Footer, and .policy-doc styling.
 */
export default function TermsAndConditionsPage() {
  return (
    <main id="main">
      <section className="section" aria-labelledby="policy-title">
        <div className="wrap">
          <article className="policy-doc">
            <span className="label">Legal</span>
            <h1 className="policy-doc__title" id="policy-title">
              Terms of Use / Terms of Service
            </h1>
            <p className="policy-doc__updated">
              Last updated: 12 December 2025
            </p>

            <div className="policy-doc__body">
              <h2 id="acceptance">1. Acceptance of Terms</h2>
              <p>
                By accessing this website, you agree to these Terms of Use.
              </p>

              <h2 id="restrictions">2. Use Restrictions</h2>
              <p>Users may not:</p>
              <ul>
                <li>Misuse content or attempt unauthorized access.</li>
                <li>Copy, distribute, or reproduce material without permission.</li>
              </ul>

              <h2 id="ip">3. Intellectual Property</h2>
              <p>
                All content belongs to IRILLIC and may not be reused without
                consent.
              </p>

              <h2 id="third-party">4. Third-Party Integrations</h2>
              <p>
                The website may use Zoho or other platforms for communication,
                lead collection, or chatbot functionality.
              </p>

              <h2 id="termination">5. Termination</h2>
              <p>IRILLIC may restrict access for policy violations.</p>

              <h2 id="law">6. Governing Law</h2>
              <p>These terms are governed under Indian law.</p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
