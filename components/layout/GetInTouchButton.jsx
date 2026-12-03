"use client";

import { useState } from "react";
import { FaEnvelope } from "react-icons/fa6";
import ContactModal from "@/components/form/ContactModal";
import {
  markContactFormSubmitted,
  markContactPopupClosed,
} from "@/components/form/ContactModalPopup";

/**
 * Small "Get in touch" pill fixed to the bottom of every page (see
 * `.rc_get_in_touch_btn` in styles/custom.css). Client request, 3 Dec 2026:
 * offer the form as a button instead of opening it over the page right away.
 *
 * Closing it counts as a close for the automatic popup too, so a visitor who
 * just dismissed the form is not shown it again a few seconds later.
 */
const GetInTouchButton = () => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
    markContactPopupClosed();
  };

  return (
    <>
      <button
        type="button"
        className="rc_get_in_touch_btn cs_btn_reset"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        data-contact-location="get_in_touch_float"
      >
        <FaEnvelope aria-hidden="true" />
        <span>Get in touch</span>
      </button>

      <ContactModal
        open={open}
        onClose={handleClose}
        onSubmitted={markContactFormSubmitted}
      />
    </>
  );
};

export default GetInTouchButton;
