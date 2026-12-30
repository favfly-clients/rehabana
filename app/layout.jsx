// ===== import style registry  =====
import StyledJsxRegistry from "@/lib/styledJsx/StyleRegistry";

//  ==== import styles ====
import "@/styles/bootstrap.min.css";
import "@/styles/style.css";
import "@/styles/custom.css";
import "@splidejs/react-splide/css";

//  ==== import fonts ====
import { Poppins } from "next/font/google";

//  ==== define fonts ====
const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});

//  ==== import components ====
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ContactModalPopup from "@/components/form/ContactModalPopup";
import FormSubmitRedirect from "@/components/form/form-submit-redirect";
import MobileContactBar from "@/components/layout/MobileContactBar";
import GetInTouchButton from "@/components/layout/GetInTouchButton";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import ContactClickTracking from "@/components/analytics/ContactClickTracking";
import WhatsAppPrefill from "@/components/analytics/WhatsAppPrefill";

import { draftMode } from "next/headers";
import { PrismicPreview } from "@prismicio/next";
import { PrismicEditorToolbar } from "@/components/layout/prismic-editor-toolbar";
import { createClient, repositoryName } from "@/prismicio";
import NextTopLoader from "nextjs-toploader";
import { GoogleTagManager } from "@next/third-parties/google";
import SchemaMarkup from "@/components/schema-markup";
import {
  organizationSchema,
  websiteSchema,
  saltlakeLocationSchema,
  kalighatLocationSchema,
} from "@/lib/schema-data";

const GTM_ID = "GTM-WH4QWRD6";

// Load GTM only in production builds, so `next dev` on localhost no longer
// sends sessions to GA4 (ClickUp 14zdwxwrjzp: 3 localhost sessions in Nov-26).
const LOAD_GTM = process.env.NODE_ENV === "production";

//  ==== define metadata ====
export const metadata = {
  title: "Rehabana",
  description: "Rehabana is a platform for rehabilitation and therapy",
};

//  ==== define layout ====
const RootLayout = async ({ children }) => {
  const client = createClient();
  const [doc, { isEnabled: isPreview }] = await Promise.all([
    client.getSingle("layout"),
    draftMode(),
  ]);

  return (
    <html lang="en">
      {LOAD_GTM && <GoogleTagManager gtmId={GTM_ID} />}
      <body className={poppins.variable}>
        <StyledJsxRegistry>
          <SchemaMarkup
            data={[
              organizationSchema,
              websiteSchema,
              saltlakeLocationSchema,
              kalighatLocationSchema,
            ]}
          />
          <NextTopLoader color="#7f1f60" />
          <Header data={doc.data} />
          {children}
          <Footer data={doc.data} />
          <MobileContactBar />
          <WhatsAppFloat />
          <GetInTouchButton />
          <ContactClickTracking />
          <WhatsAppPrefill />
          <ContactModalPopup />
          <FormSubmitRedirect />
        </StyledJsxRegistry>
        {isPreview && (
          <PrismicEditorToolbar>
            <PrismicPreview repositoryName={repositoryName} />
          </PrismicEditorToolbar>
        )}
      </body>
    </html>
  );
};

export default RootLayout;
