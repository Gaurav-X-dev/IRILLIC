import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Handshake, Info, UserCheck, Wrench } from "lucide-react";
import {
  IrillicCareAccessForm,
  IrillicCareHero,
} from "@/components/shared/irillic-care-view";

export const metadata: Metadata = {
  title: "IRILLIC Care | Learning Portal",
  description:
    "IRILLIC Care: learning portal for IRILLIC employees, distributors, partners and biomedical engineers.",
};

/**
 * Frontend IRILLIC Care page (/irillic-care) for internal teams, distributors,
 * partners, and biomedical engineers.
 */
export default function IrillicCarePage() {
  return (
    <main id="main" className="ic-page">
      <IrillicCareHero />

      <section className="ic-band" id="who" aria-labelledby="h-who">
        <div className="wrap">
          <div className="ic-sec-head">
            <h2 id="h-who">Who IRILLIC Care is for</h2>
            <p className="ic-lead">Four groups can sign in to IRILLIC Care.</p>
          </div>
          <ul className="ic-aud">
            <li>
              <span className="ic-aud__ic">
                <UserCheck size={28} aria-hidden="true" />
              </span>
              <h3>IRILLIC team</h3>
              <p>Learning for everyone at IRILLIC.</p>
            </li>
            <li>
              <span className="ic-aud__ic">
                <Building2 size={28} aria-hidden="true" />
              </span>
              <h3>Distributors</h3>
              <p>
                Learning for the partners who represent .nm HD and L.nm in their
                regions.
              </p>
            </li>
            <li>
              <span className="ic-aud__ic">
                <Handshake size={28} aria-hidden="true" />
              </span>
              <h3>Partners</h3>
              <p>Programmes for organisations working with IRILLIC.</p>
            </li>
            <li>
              <span className="ic-aud__ic">
                <Wrench size={28} aria-hidden="true" />
              </span>
              <h3>Biomedical engineers and technicians</h3>
              <p>
                Learning for the hospital teams who keep IRILLIC systems ready
                for every case.
              </p>
            </li>
          </ul>
          <div className="ic-surgeon">
            <span className="ic-surgeon__ic" aria-hidden="true">
              <Info size={22} color="#120304" />
            </span>
            <p>
              <b>Surgeons:</b> IRILLIC Care is not open to surgeons yet. For
              clinical training, workshops and case support, our clinical team
              is happy to help.
            </p>
            <Link className="ic-btn ic-btn--ink" href="/contact">
              Talk to the clinical team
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
            <h2 id="h-how">How to get access</h2>
            <p className="ic-lead">
              IRILLIC Care is invite-only. Your login is linked to your work
              email.
            </p>
          </div>
          <ol className="ic-steps">
            <li>
              <h3>Get registered</h3>
              <p>
                Your IRILLIC contact registers your work email ID. New to
                IRILLIC Care? Request access and we will set you up.
              </p>
              <a className="ic-btn ic-btn--blue" href="#access">
                Request access
              </a>
            </li>
            <li>
              <h3>Sign in</h3>
              <p>
                Open the IRILLIC Care portal and sign in with your email ID and
                password.
              </p>
              <a className="ic-btn ic-btn--ink" href="#access">
                Log in to IRILLIC Care
              </a>
            </li>
            <li>
              <h3>Start learning</h3>
              <p>
                Everything else happens on the IRILLIC Care portal, at your own
                pace.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <IrillicCareAccessForm />

      <section
        className="ic-band ic-band--canvas"
        id="help"
        aria-labelledby="h-help"
      >
        <div className="wrap ic-faq-grid">
          <div>
            <h2 id="h-help">Help</h2>
            <p className="ic-lead">
              Still stuck? Write to{" "}
              <a href="mailto:info@irillic.com">info@irillic.com</a>.
            </p>
          </div>
          <div>
            <details>
              <summary>Who can join IRILLIC Care?</summary>
              <p>
                IRILLIC employees, distributors, partners, and biomedical
                engineers and technicians at hospitals that use IRILLIC systems.
              </p>
            </details>
            <details>
              <summary>Is IRILLIC Care open to surgeons?</summary>
              <p>
                Not yet. For clinical training, workshops and case support,
                please contact our clinical team.
              </p>
            </details>
            <details>
              <summary>I forgot my password.</summary>
              <p>
                Use the password reset option on the IRILLIC Care sign-in page.
                If that does not work, request access again with your work email
                and we will help.
              </p>
            </details>
            <details>
              <summary>Is the portal part of this website?</summary>
              <p>
                No. IRILLIC Care is a separate learning application. This page
                links to it, and you only enter your password on the portal
                itself.
              </p>
            </details>
            <details>
              <summary>Can I use a personal email ID?</summary>
              <p>
                Please use your work email ID, so we can link your account to
                your organisation and the systems you work with.
              </p>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}
