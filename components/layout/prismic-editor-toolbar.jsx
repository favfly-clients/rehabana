"use client";

import { useSyncExternalStore } from "react";

const noSubscription = () => () => {};

// True when Prismic itself opened this preview: from its Preview button or a Prismic share link
// (both set the session cookie), or inside the Prismic editor's frame.
const isOpenedByPrismic = () =>
  window.self !== window.top || document.cookie.includes("io.prismic.previewSession=");

/**
 * Loads the Prismic toolbar only for previews Prismic opened.
 * === NOTE: === toolbar version 5 ends every other preview after a few seconds, so a Cheel
 * preview link (/api/preview?token=...) would turn into a 404 while the PM is reading it.
 * @param {{ children: import("react").ReactNode }} props - The toolbar to load.
 * @returns {import("react").ReactNode} The toolbar or nothing.
 */
export const PrismicEditorToolbar = ({ children }) => {
  const isShown = useSyncExternalStore(noSubscription, isOpenedByPrismic, () => false);

  return isShown ? children : null;
};
