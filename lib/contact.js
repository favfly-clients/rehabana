/**
 * The numbers the site offers for calls, one per centre. They match the two
 * Google Business Profiles (checked in the Nov-26 SEO audit), so every
 * tap-to-call on the site rings a number Google also shows.
 */
export const CALL_NUMBERS = [
  { centre: "Salt Lake", tel: "+919836746565", label: "+91 98367 46565" },
  { centre: "Kalighat", tel: "+919073746565", label: "+91 90737 46565" },
];

/**
 * WhatsApp number in international form, digits only.
 *
 * WhatsApp chats go to +91 90887 46565, the number the client asked for on
 * 29 Nov 2026 (ClickUp 14zdwxwrjz5). It is WhatsApp-only: the call buttons
 * keep the two centre numbers above. NEXT_PUBLIC_WHATSAPP_NUMBER in Vercel
 * overrides it without a code change; an empty result hides every WhatsApp
 * button.
 */
const DEFAULT_WHATSAPP_NUMBER = "919088746565";

export const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER
).replace(/\D/g, "");

/**
 * The message a WhatsApp chat opens with, so the team can tell at a glance
 * that it came from the website (PM request, 29 Nov 2026). `pageName` is
 * filled in on click by WhatsAppPrefill; without it (no JavaScript yet) the
 * plain website version is used.
 */
export const whatsappMessage = (pageName) =>
  pageName && pageName !== "Home"
    ? `Hi! I was looking at the ${pageName} page on your website and wanted to ask a few questions.`
    : "Hi! I was looking at your website and wanted to ask a few questions.";

/** A wa.me link for WHATSAPP_NUMBER with a pre-filled message, or null while there is none. */
export const whatsappUrl = (pageName) =>
  WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage(pageName)).replace(/'/g, "%27")}`
    : null;

/**
 * A short, human page name from the document title, e.g.
 * "Stroke: Causes, Symptoms, Treatment & Recovery | Rehabana" -> "Stroke".
 * The home page is "Home".
 */
export const pageNameFromTitle = (title, pathname = "/") => {
  if (pathname === "/" || pathname === "") return "Home";
  const name = (title || "")
    .split("|")
    .map((part) => part.trim())
    .find((part) => part && part.toLowerCase() !== "rehabana") || "";
  const cleaned = name
    .split(/:| – | - /)[0]
    .replace(/\bRehabana\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.slice(0, 60) || pathname.replace(/^\/|\/$/g, "");
};
