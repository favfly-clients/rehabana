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
 * The Salt Lake number (+91 98367 46565) answers WhatsApp, as the PM confirmed
 * on 29 Nov 2026 (ClickUp 14zdwxwrjz5). NEXT_PUBLIC_WHATSAPP_NUMBER in Vercel
 * overrides it without a code change; an empty result hides every WhatsApp
 * button.
 */
const DEFAULT_WHATSAPP_NUMBER = "919836746565";

export const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER
).replace(/\D/g, "");

/** A wa.me link for WHATSAPP_NUMBER, or null while there is none. */
export const whatsappUrl = () =>
  WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : null;
