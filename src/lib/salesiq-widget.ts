"use client";

type Visibility = { visible?: (state: "show" | "hide") => void };
type SalesIq = {
  ready?: (...args: unknown[]) => void;
  chatwindow?: Visibility;
  floatwindow?: Visibility;
  floatbutton?: Visibility;
};

declare global {
  interface Window {
    $zoho?: { salesiq?: SalesIq };
  }
}

let pending: Promise<SalesIq> | undefined;

export function salesIqChatWindow(widget: SalesIq) {
  return typeof widget.chatwindow?.visible === "function"
    ? widget.chatwindow
    : widget.floatwindow;
}

export function loadSalesIq(widgetCode: string): Promise<SalesIq> {
  if (pending) return pending;

  const zoho = (window.$zoho ??= {});
  const widget = (zoho.salesiq ??= {});
  if (typeof salesIqChatWindow(widget)?.visible === "function")
    return Promise.resolve(widget);

  const existing = document.getElementById("zsiqscript");
  const script = existing ?? document.createElement("script");
  pending = new Promise<SalesIq>((resolve, reject) => {
    const previousReady = widget.ready;
    const timer = window.setTimeout(fail, 12000);

    function cleanUp() {
      window.clearTimeout(timer);
      script.removeEventListener("error", fail);
      const current = window.$zoho?.salesiq;
      if (current?.ready === onReady) current.ready = previousReady;
    }

    function fail() {
      cleanUp();
      if (!existing) script.remove();
      reject(new Error("Zoho SalesIQ did not become ready"));
    }

    function onReady(this: SalesIq, ...args: unknown[]) {
      try {
        previousReady?.apply(this, args);
      } finally {
        const ready = window.$zoho?.salesiq ?? widget;
        if (typeof salesIqChatWindow(ready)?.visible === "function") {
          try {
            if (!existing) ready.floatbutton?.visible?.("hide");
          } catch {
            // Some widget configurations omit the floating launcher.
          }
          cleanUp();
          resolve(ready);
        } else {
          fail();
        }
      }
    }

    widget.ready = onReady;
    script.addEventListener("error", fail, { once: true });
    if (!existing && script instanceof HTMLScriptElement) {
      const url = new URL("https://salesiq.zohopublic.com/widget");
      url.searchParams.set("wc", widgetCode);
      script.id = "zsiqscript";
      script.async = true;
      script.src = url.href;
      document.body.appendChild(script);
    }
  }).catch((error: unknown) => {
    pending = undefined;
    throw error;
  });
  return pending;
}
