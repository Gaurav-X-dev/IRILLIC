import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Data Deletion Policy | IRILLIC",
  description:
    "How to ask IRILLIC to delete your personal data, and what happens next.",
};

/**
 * Static legal reading page for IRILLIC's User Data Deletion Policy.
 * Inherits the global site Header, Footer, and Theme 1 tokens from (site)/layout.
 */
export default function DataDeletionPolicyPage() {
  return (
    <main id="main">
      <section className="section" aria-labelledby="policy-title">
        <div className="wrap">
          <article className="policy-doc">
            <span className="label">Legal</span>
            <h1 className="policy-doc__title" id="policy-title">
              User Data Deletion Policy
            </h1>
            <p className="policy-doc__updated">
              Last updated: 12 December 2025
            </p>

            <div className="policy-doc__body">
              <h2 id="purpose">1. Purpose</h2>
              <p>
                This User Data Deletion Policy outlines how IRILLIC Private
                Limited (&ldquo;IRILLIC&rdquo;, &ldquo;we&rdquo;,
                &ldquo;us&rdquo;) handles user requests to delete personal data
                collected through our website, chatbot, demo request forms, or
                CRM systems.
              </p>
              <p>
                This policy complies with the Digital Personal Data Protection
                Act (DPDP Act) 2023, IT Act 2000, and applicable data protection
                standards.
              </p>

              <h2 id="scope">2. Scope</h2>
              <p>This Policy applies to:</p>
              <ul>
                <li>Website users</li>
                <li>Chatbot interactions (non-AI chatbot)</li>
                <li>Demo or enquiry submissions</li>
                <li>
                  Data stored in third-party systems such as Zoho CRM, SalesIQ,
                  Desk
                </li>
              </ul>
              <p>It covers personal data such as:</p>
              <ul>
                <li>Name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Organisation details</li>
                <li>Enquiry or demo request information</li>
              </ul>

              <h2 id="rights">3. User Rights to Data Deletion</h2>
              <p>
                Users have the right to request deletion of their personal
                information at any time, including data processed through:
              </p>
              <ul>
                <li>Website or chatbot lead forms</li>
                <li>CRM lead entries</li>
                <li>Email/SMS communication tools</li>
              </ul>
              <p>Upon receiving a valid deletion request, IRILLIC will:</p>
              <ol>
                <li>Acknowledge the request</li>
                <li>Verify the identity of the requester (if required)</li>
                <li>Delete personal data from all relevant systems</li>
                <li>Send confirmation once deletion is complete</li>
              </ol>

              <h2 id="not-eligible">4. Data Not Eligible for Deletion</h2>
              <p>Certain data may not be deleted if it is required for:</p>
              <ul>
                <li>Legal compliance</li>
                <li>Audit or regulatory obligations</li>
                <li>Transactional or contractual records</li>
              </ul>
              <p>
                In such cases, IRILLIC will inform the user of the reason the
                request cannot be fulfilled.
              </p>

              <h2 id="procedure">5. Deletion Procedure</h2>
              <p>
                Upon receiving a deletion request via email at{" "}
                <a href="mailto:info@irillic.com">info@irillic.com</a>, IRILLIC
                will:
              </p>
              <ul className="policy-doc__steps">
                <li>
                  Step 1: Identify all records associated with the requester
                </li>
                <li>
                  Step 2: Remove user data from:
                  <ul>
                    <li>Zoho CRM</li>
                    <li>Zoho SalesIQ</li>
                    <li>Zoho Desk</li>
                    <li>Internal communication logs</li>
                  </ul>
                </li>
                <li>
                  Step 3: Remove backups or anonymize data where applicable
                </li>
                <li>
                  Step 4: Provide written confirmation within 7&ndash;21
                  business days
                </li>
              </ul>

              <h2 id="retention">6. Retention Exceptions</h2>
              <p>IRILLIC may retain limited information for:</p>
              <ul>
                <li>Legal obligations</li>
                <li>Financial compliance</li>
                <li>Fraud prevention</li>
                <li>Security monitoring</li>
              </ul>
              <p>
                Such retained data is securely stored and access-restricted.
              </p>

              <h2 id="third-party">7. Third-Party Systems</h2>
              <p>
                Where user data resides in third-party platforms (e.g., Zoho),
                IRILLIC will trigger deletion as per those vendors&rsquo; data
                removal APIs and compliance workflows.
              </p>
              <p>
                All vendors used by IRILLIC adhere to strict confidentiality and
                data protection agreements.
              </p>

              <h2 id="contact">8. Contact for Data Deletion</h2>
              <p>To request deletion of your personal data, contact:</p>
              <p>
                Email:{" "}
                <a href="mailto:info@irillic.com?subject=User%20Data%20Deletion%20Request%20%E2%80%93%20IRILLIC">
                  info@irillic.com
                </a>
                <br />
                Subject Line: &ldquo;User Data Deletion Request &ndash;
                IRILLIC&rdquo;
              </p>

              <h2 id="updates">9. Policy Updates</h2>
              <p>IRILLIC may update this policy periodically.</p>
              <p>
                Revised versions will be published with an updated effective
                date.
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
