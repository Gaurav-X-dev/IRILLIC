"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle, MessagesSquare } from "lucide-react";
import { loadSalesIq, salesIqChatWindow } from "@/lib/salesiq-widget";
import type { QrChatContent } from "@/validations/qr-chat.validation";

const openChatHash = "#open-live-chat";

export function QrChatActions({
  options,
  whatsapp,
}: {
  options: QrChatContent["liveChat"];
  whatsapp: { href: string; label: string; floating: boolean };
}) {
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");
  const visit = useRef(0);
  const opened = useRef<Awaited<ReturnType<typeof loadSalesIq>> | null>(null);

  const openChat = useCallback(async () => {
    if (!options.widgetCode) return;
    const firstDocument = performance.getEntriesByType("navigation")[0];
    if (
      firstDocument &&
      !/^\/qr-chat\/?$/.test(new URL(firstDocument.name).pathname)
    ) {
      // A client-side transition retains the previous document's CSP.
      const destination = new URL(window.location.href);
      destination.hash = openChatHash;
      window.location.replace(destination.href);
      return;
    }
    const currentVisit = visit.current;
    setState("loading");
    try {
      const widget = await loadSalesIq(options.widgetCode);
      if (currentVisit !== visit.current) return;
      const chatWindow = salesIqChatWindow(widget);
      if (!chatWindow?.visible) throw new Error("Missing SalesIQ chat window");
      widget.floatbutton?.visible?.("show");
      chatWindow.visible("show");
      opened.current = widget;
      setState("idle");
    } catch {
      if (currentVisit === visit.current) setState("failed");
    }
  }, [options.widgetCode]);

  useEffect(() => {
    const requested = window.location.hash === openChatHash;
    const timer =
      options.autoOpen || requested
        ? window.setTimeout(() => {
            if (requested) {
              const locationWithoutHash = new URL(window.location.href);
              locationWithoutHash.hash = "";
              window.history.replaceState(
                window.history.state,
                "",
                locationWithoutHash,
              );
            }
            void openChat();
          }, 0)
        : undefined;
    return () => {
      window.clearTimeout(timer);
      visit.current += 1;
      const widget = opened.current;
      if (!widget) return;
      try {
        salesIqChatWindow(widget)?.visible?.("hide");
        widget.floatbutton?.visible?.("hide");
      } catch {
        // SalesIQ may already have removed its UI.
      }
      opened.current = null;
    };
  }, [openChat, options.autoOpen]);

  const message =
    state === "loading"
      ? options.chatLoadingMessage
      : state === "failed" || !options.widgetCode
        ? options.chatUnavailableMessage
        : "";

  return (
    <>
      <div className="qr-chat__actions">
        {options.widgetCode && (
          <button
            className="qr-chat__button qr-chat__button--chat"
            type="button"
            onClick={() => void openChat()}
            disabled={state === "loading"}
          >
            <MessagesSquare size={18} aria-hidden="true" />
            {options.chatButtonLabel}
          </button>
        )}
        <a
          className="qr-chat__button qr-chat__button--whatsapp"
          href={whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={18} aria-hidden="true" />
          {whatsapp.label}
        </a>
      </div>
      <p className="qr-chat__status" role="status">
        {message}
      </p>
      {options.widgetCode && (
        <noscript>
          <p className="qr-chat__status">{options.chatUnavailableMessage}</p>
        </noscript>
      )}
      {whatsapp.floating && (
        <a
          className="qr-chat__float"
          href={whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={whatsapp.label}
        >
          <MessageCircle size={24} aria-hidden="true" />
        </a>
      )}
    </>
  );
}
