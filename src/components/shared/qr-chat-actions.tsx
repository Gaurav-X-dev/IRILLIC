"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";
import { MessageCircle, MessagesSquare } from "lucide-react";
import { usePathname } from "next/navigation";
import { WhatsAppSupport } from "@/components/shared/whatsapp-support";
import { loadSalesIq, salesIqChatWindow } from "@/lib/salesiq-widget";
import type { QrChatContent } from "@/validations/qr-chat.validation";

const chatOpenedKey = "irillic-live-chat-opened";

const SupportContext = createContext<{
  chatLabel: string;
  chatEnabled: boolean;
  loading: boolean;
  message: string;
  unavailableMessage: string;
  openChat: () => Promise<void>;
  whatsappHref: string;
  whatsappLabel: string;
} | null>(null);

export function SiteSupport({
  options,
  logo,
  children,
}: {
  options?: QrChatContent;
  logo: string;
  children: ReactNode;
}) {
  if (!options) return children;
  return (
    <ConfiguredSiteSupport
      liveChat={options.liveChat}
      whatsapp={options.whatsapp}
      logo={logo}
    >
      {children}
    </ConfiguredSiteSupport>
  );
}

function ConfiguredSiteSupport({
  liveChat,
  whatsapp,
  logo,
  children,
}: Pick<QrChatContent, "liveChat" | "whatsapp"> & {
  logo: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isQrChat = /^\/qr-chat\/?$/.test(pathname);
  const isContactPage = /^\/contact\/?$/.test(pathname);
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");
  const opening = useRef(false);
  const attempted = useRef(false);
  const { widgetCode } = liveChat;

  const openChat = useCallback(async () => {
    if (!widgetCode || opening.current) return;

    opening.current = true;
    attempted.current = true;
    setState("loading");
    try {
      const widget = await loadSalesIq(widgetCode);
      const chatWindow = salesIqChatWindow(widget);
      if (!chatWindow?.visible) throw new Error("Missing SalesIQ chat window");
      chatWindow.visible("show");
      try {
        window.sessionStorage.setItem(chatOpenedKey, "1");
      } catch {
        // The shared layout still remembers the attempt during navigation.
      }
      setState("idle");
    } catch {
      setState("failed");
    } finally {
      opening.current = false;
    }
  }, [widgetCode]);

  useEffect(() => {
    if (!widgetCode) return;
    const qrRequested = isQrChat && window.location.hash === "#open-live-chat";
    const requested =
      qrRequested || (isContactPage && window.location.hash === "#enquiries");
    if (!requested) {
      if (attempted.current) return;
      try {
        if (window.sessionStorage.getItem(chatOpenedKey)) return;
      } catch {
        // Browsers that block storage can still open the chat.
      }
    }

    const delay = requested || (isQrChat && liveChat.autoOpen) ? 0 : 1500;
    const timer = window.setTimeout(() => {
      if (qrRequested) {
        const url = new URL(window.location.href);
        url.hash = "";
        window.history.replaceState(window.history.state, "", url);
      }
      if (requested || !attempted.current) void openChat();
    }, delay);
    return () => window.clearTimeout(timer);
  }, [isContactPage, isQrChat, liveChat.autoOpen, openChat, widgetCode]);

  const whatsappUrl = new URL(
    whatsapp.whatsappNumber.slice(1),
    "https://wa.me/",
  );
  if (whatsapp.whatsappMessage)
    whatsappUrl.searchParams.set("text", whatsapp.whatsappMessage);

  const loading = state === "loading";
  const message = loading
    ? liveChat.chatLoadingMessage
    : state === "failed"
      ? liveChat.chatUnavailableMessage
      : "";
  const support = {
    chatEnabled: Boolean(widgetCode),
    chatLabel: liveChat.chatButtonLabel,
    loading,
    message,
    unavailableMessage: liveChat.chatUnavailableMessage,
    openChat,
    whatsappHref: whatsappUrl.href,
    whatsappLabel: whatsapp.whatsappButtonLabel,
  };

  return (
    <SupportContext.Provider value={support}>
      {children}
      {whatsapp.showFloatingWhatsapp && (
        <WhatsAppSupport
          href={support.whatsappHref}
          label={support.whatsappLabel}
          logo={logo}
        />
      )}
      {support.chatEnabled && (
        <aside className="site-support" aria-label="IRILLIC Live Chat">
          <p
            className="site-support__status"
            role={isQrChat ? undefined : "status"}
          >
            {message}
          </p>
          <button
            className="site-support__button site-support__button--chat"
            type="button"
            aria-label={support.chatLabel}
            title={support.chatLabel}
            onClick={() => void openChat()}
            disabled={loading}
          >
            <MessagesSquare size={23} aria-hidden="true" />
          </button>
        </aside>
      )}
    </SupportContext.Provider>
  );
}

export function SupportChatLink({
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const support = useContext(SupportContext);
  return (
    <a
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (
          !support?.chatEnabled ||
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          props.target === "_blank"
        )
          return;
        event.preventDefault();
        void support.openChat();
      }}
    />
  );
}

export function WhatsAppChatLink({
  className,
  label,
  message,
}: {
  className: string;
  label?: string;
  message?: string;
}) {
  const support = useContext(SupportContext);
  if (!support) return null;

  const url = new URL(support.whatsappHref);
  if (message) url.searchParams.set("text", message);

  return (
    <a
      className={className}
      href={url.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle size={18} aria-hidden="true" />
      {label ?? support.whatsappLabel}
    </a>
  );
}

export function QrChatActions() {
  const support = useContext(SupportContext);
  if (!support) return null;

  return (
    <>
      <div className="qr-chat__actions">
        {support.chatEnabled && (
          <button
            className="qr-chat__button qr-chat__button--chat"
            type="button"
            onClick={() => void support.openChat()}
            disabled={support.loading}
          >
            <MessagesSquare size={18} aria-hidden="true" />
            {support.chatLabel}
          </button>
        )}
        <WhatsAppChatLink className="qr-chat__button qr-chat__button--whatsapp" />
      </div>
      <p className="qr-chat__status" role="status">
        {support.chatEnabled ? support.message : support.unavailableMessage}
      </p>
      {support.chatEnabled && (
        <noscript>
          <p className="qr-chat__status">{support.unavailableMessage}</p>
        </noscript>
      )}
    </>
  );
}
