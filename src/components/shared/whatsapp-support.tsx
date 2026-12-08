"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const dismissalKey = "irillic-whatsapp-support-dismissed";

export function WhatsAppSupport({
  href,
  label,
  logo,
}: {
  href: string;
  label: string;
  logo: string;
}) {
  const panelId = useId();
  const titleId = useId();
  const launcher = useRef<HTMLButtonElement>(null);
  const interacted = useRef(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(dismissalKey)) return;
    } catch {
      // The launcher also works in browsers that block session storage.
    }
    const timer = window.setTimeout(() => {
      if (!interacted.current) setOpen(true);
    }, 750);
    return () => window.clearTimeout(timer);
  }, []);

  function dismiss() {
    interacted.current = true;
    setOpen(false);
    try {
      window.sessionStorage.setItem(dismissalKey, "1");
    } catch {
      // The panel stays closed for the rest of the current page visit.
    }
  }

  return (
    <aside className="whatsapp-support" aria-label="WhatsApp support">
      <section
        id={panelId}
        className="whatsapp-support__panel"
        aria-labelledby={titleId}
        hidden={!open}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            dismiss();
            launcher.current?.focus();
          }
        }}
      >
        <div className="whatsapp-support__header">
          <span className="whatsapp-support__logo">
            <Image src={logo} alt="" width={50} height={15} unoptimized />
          </span>
          <h2 id={titleId}>IRILLIC Support</h2>
          <button
            className="whatsapp-support__close"
            type="button"
            aria-label="Close WhatsApp support"
            onClick={() => {
              dismiss();
              launcher.current?.focus();
            }}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="whatsapp-support__body">
          <p>
            Want to know more about IRILLIC products? Message our support team.
          </p>
        </div>
        <div className="whatsapp-support__footer">
          <a
            className="whatsapp-support__link"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={19} aria-hidden="true" />
            {label}
          </a>
          <Link href="/privacy-policy" onClick={dismiss}>
            Privacy policy
          </Link>
        </div>
      </section>
      <button
        ref={launcher}
        className="site-support__button site-support__button--whatsapp"
        type="button"
        aria-label={label}
        aria-controls={panelId}
        aria-expanded={open}
        title={label}
        onClick={() => {
          if (open) dismiss();
          else {
            interacted.current = true;
            setOpen(true);
          }
        }}
      >
        <MessageCircle size={24} aria-hidden="true" />
      </button>
    </aside>
  );
}
