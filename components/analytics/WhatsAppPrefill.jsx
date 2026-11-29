"use client";

import { useEffect } from "react";
import { pageNameFromTitle, whatsappUrl } from "@/lib/contact";

const WHATSAPP_LINK = /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i;

/**
 * Just before a WhatsApp link opens, rewrites its pre-filled message to name
 * the page the visitor is on, e.g. "…from your website (Stroke page)…", so the
 * team can see where each chat started (PM request, 29 Nov 2026).
 *
 * Runs on pointerdown (covers long-press and middle-click) and click (covers
 * the keyboard), in the capture phase so it runs before the link opens. Only
 * links to the site's own WhatsApp number are touched.
 */
const WhatsAppPrefill = () => {
  useEffect(() => {
    const ownLink = whatsappUrl();
    if (!ownLink) return undefined;
    const ownPrefix = ownLink.split("?")[0];

    const update = (event) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (!WHATSAPP_LINK.test(href) || !href.startsWith(ownPrefix)) return;

      const name = pageNameFromTitle(document.title, window.location.pathname);
      link.setAttribute("href", whatsappUrl(name));
    };

    document.addEventListener("pointerdown", update, true);
    document.addEventListener("click", update, true);
    return () => {
      document.removeEventListener("pointerdown", update, true);
      document.removeEventListener("click", update, true);
    };
  }, []);

  return null;
};

export default WhatsAppPrefill;
