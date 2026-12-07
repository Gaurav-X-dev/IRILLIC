import { Mail, Phone } from "lucide-react";
import { QrChatActions } from "@/components/shared/qr-chat-actions";
import { applyGlobalContact, getBranding } from "@/lib/branding";
import {
  getNewRouteContent,
  getNewRouteMetadata,
} from "@/lib/new-route-content";
import "./qr-chat.css";

export function generateMetadata() {
  return getNewRouteMetadata("qr-chat");
}

export default async function QrChatPage() {
  const [content, branding] = await Promise.all([
    getNewRouteContent("qr-chat"),
    getBranding(),
  ]);
  const { email, phone, phoneHref } = applyGlobalContact(
    { email: "", phone: "", phoneHref: "" },
    branding,
  );
  const whatsapp = new URL(
    content.whatsapp.whatsappNumber.slice(1),
    "https://wa.me/",
  );
  if (content.whatsapp.whatsappMessage)
    whatsapp.searchParams.set("text", content.whatsapp.whatsappMessage);

  return (
    <main id="main" className="qr-chat">
      <section className="section" aria-labelledby="qr-chat-heading">
        <div className="wrap">
          <p className="label">{content.hero.label}</p>
          <h1 id="qr-chat-heading">
            {content.hero.title}
            <span className="dot" aria-hidden="true">
              .
            </span>
          </h1>
          <p className="qr-chat__lead">{content.hero.text}</p>
          {content.chatTopics.length > 0 && (
            <ul
              className="qr-chat__topics"
              aria-label="Topics we can help with"
            >
              {content.chatTopics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          )}
          <QrChatActions
            options={content.liveChat}
            whatsapp={{
              href: whatsapp.href,
              label: content.whatsapp.whatsappButtonLabel,
              floating: content.whatsapp.showFloatingWhatsapp,
            }}
          />
          <ul className="qr-chat__contact" aria-label="Support contact details">
            {phoneHref && (
              <li>
                <a href={phoneHref}>
                  <Phone size={15} aria-hidden="true" />
                  {phone}
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${email}`}>
                <Mail size={15} aria-hidden="true" />
                {email}
              </a>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
