import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | IRILLIC",
  description:
    "How IRILLIC Private Limited handles information when you interact with our website, chatbot, or services.",
};

/**
 * Static legal reading page for IRILLIC's Privacy Policy.
 * Inherits the global site Header, Footer, and .policy-doc styling.
 */
export default function PrivacyPolicyPage() {
  return (
    <main id="main">
      <section className="section" aria-labelledby="policy-title">
        <div className="wrap">
          <article className="policy-doc">
            <span className="label">Legal</span>
            <h1 className="policy-doc__title" id="policy-title">
              Privacy Policy
            </h1>
            <p className="policy-doc__updated">
              Last updated: 12 December 2025
            </p>

            <div className="policy-doc__body">
              <p>
                IRILLIC Private Limited (&ldquo;IRILLIC&rdquo;,
                &ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is
                committed to protecting your privacy.
              </p>
              <p>
                This Privacy Policy explains how we process information when you
                interact with our website, chatbot, or services.
              </p>

              <h2 id="scope">1. Scope of This Policy</h2>
              <p>
                This Privacy Policy applies to users visiting our website or
                interacting with our chatbot.
              </p>
              <p>
                We do not store, save, retain, or maintain any personal or
                non-personal data from user interactions.
              </p>
              <p>
                All information shared via the chatbot is processed in real time
                solely for delivering responses.
              </p>

              <h2 id="not-stored">2. Information We Do Not Store</h2>
              <p>IRILLIC Private Limited does NOT store:</p>
              <ul>
                <li>
                  Personal data such as name, phone number, email, organisation,
                  designation, or location.
                </li>
                <li>Chatbot conversation logs.</li>
                <li>
                  Cookies, device identifiers, IP addresses, or usage analytics.
                </li>
                <li>
                  Any sensitive personal information, including medical or
                  health-related information.
                </li>
              </ul>
              <p>
                Any data temporarily processed is used only for generating
                instant responses and is not retained on our servers.
              </p>

              <h2 id="purpose">3. Purpose of Processing</h2>
              <p>
                Since we do not store any information, we only use real-time
                inputs for:
              </p>
              <ul>
                <li>Responding to user queries</li>
                <li>Providing product information</li>
                <li>Assisting with navigation of our services</li>
              </ul>

              <h2 id="sharing">4. Third-Party Sharing</h2>
              <p>
                We do not store or share any user data with third-party vendors,
                internal departments, or external agencies.
              </p>

              <h2 id="cookies">5. Cookies &amp; Tracking Technologies</h2>
              <p>
                Our website and chatbot do not use cookies or tracking
                technologies for collecting or storing user information.
              </p>

              <h2 id="retention">6. Data Retention</h2>
              <p>
                There is no data retention. All information entered by users is
                processed in real time and immediately discarded.
              </p>

              <h2 id="security">7. Data Security</h2>
              <p>
                Even though we do not store data, secure communication protocols
                such as HTTPS/SSL are used.
              </p>

              <h2 id="rights">8. User Rights</h2>
              <p>
                Since no personal data is stored, users do not need to request
                access, correction, deletion, or withdrawal of consent.
              </p>

              <h2 id="children">9. Children&rsquo;s Privacy</h2>
              <p>Our services are not intended for users under 18.</p>

              <h2 id="changes">10. Changes to This Policy</h2>
              <p>We may update this Privacy Policy periodically.</p>

              <h2 id="contact">11. Contact Us</h2>
              <address>
                IRILLIC Private Limited
                <br />
                3rd Floor, Kalyani Neptune, Doraisanipalya, Bilekahalli, Begur
                Hobli,
                <br />
                Bannerghatta Road, Bangalore &ndash; 560076, India
                <br />
                Email: <a href="mailto:info@irillic.com">
                  info@irillic.com
                </a>{" "}
                | Phone: <a href="tel:+917624973228">7624973228</a>
              </address>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
