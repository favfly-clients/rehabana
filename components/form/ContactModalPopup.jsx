"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import ContactModal from "./ContactModal";

/**
 * Automatic contact popup, mounted once in the layout.
 *
 * This file owns only the "when should it appear on its own" rules; the dialog
 * itself lives in ContactModal, which is shared with the Book a Consultation
 * buttons. A manual click bypasses all of the suppression below by design.
 */

const STORAGE_SUBMITTED_AT = "rc_popup_form_submitted_at";
const STORAGE_LAST_CLOSED_AT = "rc_popup_last_closed_at";
const SUBMITTED_SUPPRESS_MS = 24 * 60 * 60 * 1000; // 1 day
const REOPEN_AFTER_CLOSE_MS = 5 * 60 * 1000; // 5 minutes
// Client asked for 45s-1min (3 Dec 2026): at 6s the form covered the page
// before visitors had read anything. The "Get in touch" button covers the
// visitors who want the form sooner.
const SCROLL_DELAY_MS = 45 * 1000;
const SCROLL_THRESHOLD_PX = 120; // "scroll down a little bit"
const OPEN_DIALOG_SELECTOR = ".cs_contact_popup.active";

function getSubmittedAt() {
  if (typeof window === "undefined") return null;
  const v = localStorage.getItem(STORAGE_SUBMITTED_AT);
  return v ? parseInt(v, 10) : null;
}

function getLastClosedAt() {
  if (typeof window === "undefined") return null;
  const v = localStorage.getItem(STORAGE_LAST_CLOSED_AT);
  return v ? parseInt(v, 10) : null;
}

function canShowPopup() {
  // A dialog the visitor opened themselves is already on screen; a second one on top would trap them.
  if (document.querySelector(OPEN_DIALOG_SELECTOR)) return false;
  const submittedAt = getSubmittedAt();
  if (submittedAt && Date.now() - submittedAt < SUBMITTED_SUPPRESS_MS) {
    return false;
  }
  const lastClosedAt = getLastClosedAt();
  if (lastClosedAt && Date.now() - lastClosedAt < REOPEN_AFTER_CLOSE_MS) {
    return false;
  }
  return true;
}

/** Remember a submission so the popup stops asking for a day. */
export function markContactFormSubmitted() {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_SUBMITTED_AT, String(Date.now()));
}

/** Remember a close so the automatic popup waits before asking again. */
export function markContactPopupClosed() {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_LAST_CLOSED_AT, String(Date.now()));
}

export default function ContactModalPopup() {
  const [visible, setVisible] = useState(false);
  const scrollTimerStarted = useRef(false);
  const openTimeoutRef = useRef(null);

  const openPopup = useCallback(() => {
    if (!canShowPopup()) return;
    setVisible(true);
    scrollTimerStarted.current = true;
  }, []);

  const closePopup = useCallback(() => {
    setVisible(false);
    markContactPopupClosed();
    scrollTimerStarted.current = false;
  }, []);

  // Scroll: once user scrolls past threshold and we can show, start the 45s timer (once per cycle)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const onScroll = () => {
      if (scrollTimerStarted.current || !canShowPopup()) return;
      if (window.scrollY < SCROLL_THRESHOLD_PX) return;

      scrollTimerStarted.current = true;
      openTimeoutRef.current = window.setTimeout(openPopup, SCROLL_DELAY_MS);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (openTimeoutRef.current) {
        clearTimeout(openTimeoutRef.current);
      }
    };
  }, [openPopup]);

  return (
    <ContactModal
      open={visible}
      onClose={closePopup}
      onSubmitted={markContactFormSubmitted}
    />
  );
}
