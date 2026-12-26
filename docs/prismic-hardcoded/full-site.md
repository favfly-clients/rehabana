# Prismic hard-coded audit: favfly-clients/rehabana / full-site

Scanned commit: 78f6e03ffec5710fd6723e72fb8d1b2415f38e0e

> Scan status: PARTIAL. See "Not read" at the bottom. Line numbers were counted by hand from the file text (the reading tool gives no line numbers). The final re-check of 10 random rows was NOT done, so treat line numbers as unverified.

## Findings

| Page | File | Line | Exact text or image path | Type | Status | Prismic field today | Suggested Prismic field | Priority | Notes |
|---|---|---|---|---|---|---|---|---|---|
| All pages | app/layout.jsx | 50 | title: "Rehabana", | seo | HARDCODED | none | layout.seo_title | Medium | Default metadata for routes without their own generateMetadata |
| All pages | app/layout.jsx | 51 | description: "Rehabana is a platform for rehabilitation and therapy", | seo | HARDCODED | none | layout.seo_description | Medium | Generic default description |
| All pages | components/layout/footer/index.jsx | 120 | Rehabana © {new Date().getFullYear()} All Rights Reserved. | text | HARDCODED | none | layout.Footer.copyright_text | Low | Brand and wording typed, year computed |
| All pages | components/layout/footer/index.jsx | 124 | <Link href="/privacy-policy">Privacy Policy</Link> | nav | HARDCODED | none | layout.Footer.legal_links (group) | Medium | 2-item typed list; second item on line 127 (Terms and Conditions, /terms-conditions). Footer columns come from layout.Footer.items |
| All pages | components/layout/footer/index.jsx | 127 | <Link href="/terms-conditions">Terms and Conditions</Link> | nav | HARDCODED | none | layout.Footer.legal_links (group) | Medium | Second item of the typed legal list |
| All pages | components/layout/BrandMark.jsx | 29 | Growing with Favfly | text | HARDCODED | none | none needed (agency credit) | Low | unsure: agency footer credit; title attribute on line 25 also typed |
| All pages | components/layout/BrandMark.jsx | 26 | href={`https://favfly.com?ref=${process.env.PRISMIC_ID}.${process.env.TLD}`} | link | HARDCODED | none | none needed (agency credit) | Low | unsure: agency credit link |
| All pages | components/layout/GetInTouchButton.jsx | 38 | <span>Get in touch</span> | text | HARDCODED | none | layout.floating_cta_label | Low | Floating CTA pill on every page |
| All pages | components/layout/MobileContactBar.jsx | 27 | <span>Call {centre}</span> | text | HARDCODED | none | layout.Contact.call_button_label | Low | Numbers come from lib/contact.js CALL_NUMBERS |
| All pages | components/layout/WhatsAppFloat.jsx | 25 | title="Chat with us on WhatsApp" | text | HARDCODED | none | layout.Contact.whatsapp_tooltip | Low | Tooltip text; unsure |
| All pages | lib/contact.js | 7 | { centre: "Salt Lake", tel: "+919836746565", label: "+91 98367 46565" }, | contact | HARDCODED | none | layout.Contact.centres (group: name, phone, label) | High | CALL_NUMBERS list of 2, second on line 8 (Kalighat). Used by the mobile call bar |
| All pages | lib/contact.js | 8 | { centre: "Kalighat", tel: "+919073746565", label: "+91 90737 46565" }, | contact | HARDCODED | none | layout.Contact.centres (group) | High | Second item of CALL_NUMBERS |
| All pages | lib/contact.js | 20 | const DEFAULT_WHATSAPP_NUMBER = "919088746565"; | contact | FALLBACK | none | layout.Contact.whatsapp_number | High | Only an env var overrides it, editors cannot change it in Prismic |
| All pages | lib/contact.js | 34 | ? `Hi! I was looking at the ${pageName} page on your website and wanted to ask a | text | HARDCODED | none | layout.Contact.whatsapp_message_template | Low | Prefilled WhatsApp message (page version) |
| All pages | lib/contact.js | 35 | : "Hi! I was looking at your website and wanted to ask a few questions."; | text | HARDCODED | none | layout.Contact.whatsapp_message_default | Low | Prefilled WhatsApp message (home) |
| All pages | lib/schema-data.js | 7 | const SALTLAKE_PROFILE_URL = "https://maps.google.com/?cid=1668166131198786568"; | link | HARDCODED | none | site_settings.centres[].google_profile_url | High | Map link used in JSON-LD (Kalighat on line 8) |
| All pages | lib/schema-data.js | 22 | opens: "00:00", | schema | HARDCODED | none | site_settings.centres[].opening_hours | High | 24x7 hours typed for both centres (lines 18 to 29), closes on line 23 |
| All pages | lib/schema-data.js | 38 | name: "Rehabana", | schema | HARDCODED | none | site_settings.business_name | Medium | Organization block lines 35 to 76 |
| All pages | lib/schema-data.js | 42 | url: "https://images.prismic.io/rehabana/aXtRwQIvOtkhCEZu_Rehabana-logo.webp?auto | image | HARDCODED | layout.Header.logo (exists, unused here) | reuse layout.Header.logo | Medium | Same logo URL again on line 386 |
| All pages | lib/schema-data.js | 47 | "Rehabana is East India's first dedicated doctor-led Neuro Rehabilitation Center | schema | HARDCODED | none | site_settings.business_description | High | Contains a "first" claim |
| All pages | lib/schema-data.js | 48 | email: "rehabana.care@gmail.com", | contact | HARDCODED | none | site_settings.email | High | Also lines 86 and 122 |
| All pages | lib/schema-data.js | 50 | "https://www.facebook.com/rehabana.care", | link | HARDCODED | layout.Header.social_link (exists) | reuse layout.Header.social_link | High | sameAs list of 5 social URLs (lines 50 to 56); header and footer already read them from Prismic |
| All pages | lib/schema-data.js | 63 | telephone: "+91-9836746565", | contact | HARDCODED | none | site_settings.centres[].phone | High | contactPoint, 2 numbers (second on line 70); same numbers in lib/contact.js |
| All pages | lib/schema-data.js | 81 | name: "Rehabana Neuro Rehab Center - Salt Lake", | schema | HARDCODED | none | site_settings.centres[].name | High | Salt Lake block lines 78 to 112 |
| All pages | lib/schema-data.js | 83 | "https://images.prismic.io/rehabana/aYmkzN0YXLCxVmf7_20260107_121620.jpg?auto=fo | image | HARDCODED | none | site_settings.centres[].image | Medium | Same photo reused on line 119 |
| All pages | lib/schema-data.js | 87 | priceRange: "$$", | schema | HARDCODED | none | site_settings.price_range | Low | Also line 123 |
| All pages | lib/schema-data.js | 90 | streetAddress: "DL210, DL Block, Sector II, Salt Lake City", | contact | HARDCODED | none | site_settings.centres[].address | High | Postal code line 93; code comment says footer and /contact must match |
| All pages | lib/schema-data.js | 99 | latitude: 22.580333, | contact | HARDCODED | none | site_settings.centres[].latitude / longitude | Medium | Longitude on line 100 |
| All pages | lib/schema-data.js | 117 | name: "Rehabana Neuro Rehab Center - Kalighat", | schema | HARDCODED | none | site_settings.centres[].name | High | Kalighat block lines 114 to 151 |
| All pages | lib/schema-data.js | 121 | telephone: "+91-9073746565", | contact | HARDCODED | none | site_settings.centres[].phone | High | Kalighat phone |
| All pages | lib/schema-data.js | 129 | streetAddress: "LIC Building, 1/1 Ft, Old Lake Ave, PO Kalighat", | contact | HARDCODED | none | site_settings.centres[].address | High | Postal code line 132, geo lines 138 and 139 |
| All pages | lib/schema-data.js | 159 | "Best Neuro Rehabilitation Centre in Kolkata — Doctor-led recovery programs for | seo | HARDCODED | none | site_settings.site_description | Medium | WebSite JSON-LD description |
| All pages | lib/schema-data.js | 187 | name: "Occupational Therapy", | list | HARDCODED | none (service_page documents exist) | build from service_page docs | High | services array of 21 items (lines 185 to 323) with name, url, description, 4 with image (first on line 192) |
| All pages | lib/schema-data.js | 190 | "Expert occupational therapy in Kolkata to help patients regain daily living skil | text | HARDCODED | service_page.meta_description | service_page.meta_description | High | First of 21 typed service descriptions |
| All pages | lib/schema-data.js | 336 | howPerformed: "Doctor-led rehabilitation with advanced technology", | schema | HARDCODED | none | leave in code or site_settings | Low | Same text on every service |
| All pages | lib/schema-data.js | 362 | return { "@type": "Organization", name: "Rehabana", url: "https://rehabana.com" }; | schema | FALLBACK | blog_post author link | site_settings.business_name | Low | Used when a post has no author |
| /services | lib/schema-data.js | 472 | name: "Neuro Rehabilitation Services at Rehabana", | schema | HARDCODED | none | services_page.meta_title | Medium | ItemList name; description line 474 |
| /contact | lib/schema-data.js | 486 | name: "Contact Rehabana", | schema | FIELD-UNUSED | contact_page.meta_title | contact_page.meta_title | Medium | Description typed on line 489 (contact_page.meta_description exists) |
| /testimonials | lib/schema-data.js | 500 | ratingValue: "4.9", | schema | HARDCODED | none | site_settings.rating_value / rating_count | High | Rating 4.9, count 500 (line 503), reviews 200 (line 504); published on /testimonials |
| Reviewed pages | lib/medical-review.js | 13 | name: "Trishna Manna", | schema | HARDCODED | none | site_settings.medical_reviewer | Medium | Reviewer name, job title on line 14 |
| Reviewed pages | lib/medical-review.js | 7 | export const REVIEW_DATE = "2026-12-12"; | schema | HARDCODED | none | reviewed_on date on service/condition pages | Medium | One date for all 7 pages |
| Reviewed pages | lib/medical-review.js | 21 | "/multiple-sclerosis/rehabilitation": { | list | HARDCODED | none | per-page review fields | Medium | Typed map of 7 reviewed pages (name on line 22) |
| /[slug] blog posts | lib/blog-authors.js | 43 | return deduped.length > 0 ? deduped : [{ uid: "", name: "Rehabana Team" }]; | text | FALLBACK | blog_post.authors | keep or set default author | Low | Shown when a post has no author; blog hero and blog cards test for it |
| Service pages | lib/service-schema.js | 48 | name: `${known.name} in Kolkata \| Rehabana`, | schema | HARDCODED | service_page.meta_title | service_page.meta_title | Medium | JSON-LD name built from typed service names |
| All Prismic pages | lib/seo/Seo.js | 20 | siteName: process.env.PRISMIC_ID, | seo | HARDCODED | none | layout.site_name | Low | unsure: env var, not editable text |
| / | app/page.jsx | 40 | name: "Best Neuro Rehabilitation Centre in Kolkata \| Rehabana", | schema | FIELD-UNUSED | home_page.meta_title | home_page.meta_title | High | WebPage JSON-LD name |
| / | app/page.jsx | 42 | "Rehabana is a PMR MD doctor-led Neuro Rehabilitation Center in Kolkata for strok | schema | FIELD-UNUSED | home_page.meta_description | home_page.meta_description | High | WebPage JSON-LD description |
| /about | app/about/page.jsx | 18 | name: "About Rehabana \| Neuro Rehabilitation Center", | schema | FIELD-UNUSED | about_page.meta_title | about_page.meta_title | High | WebPage JSON-LD name |
| /about | app/about/page.jsx | 20 | "Rehabana is East India's first dedicated neuro rehabilitation center in Kolkata, | schema | FIELD-UNUSED | about_page.meta_description | about_page.meta_description | High | WebPage JSON-LD description |
| /services | app/services/page.jsx | 23 | name: "Doctor-Led Neuro Rehabilitation Services in Kolkata \| Rehabana", | schema | FIELD-UNUSED | services_page.meta_title | services_page.meta_title | High | WebPage JSON-LD name |
| /services | app/services/page.jsx | 25 | "Explore advanced, doctor-led neuro rehabilitation services in Kolkata at Rehaba | schema | FIELD-UNUSED | services_page.meta_description | services_page.meta_description | High | WebPage JSON-LD description |
| /team | app/team/page.jsx | 19 | name: "Our Team \| Rehabana Neuro Rehabilitation Center", | schema | FIELD-UNUSED | team_page.meta_title | team_page.meta_title | High | WebPage JSON-LD name |
| /team | app/team/page.jsx | 21 | "Meet the expert doctors, physiotherapists, occupational therapists, speech thera | schema | FIELD-UNUSED | team_page.meta_description | team_page.meta_description | High | WebPage JSON-LD description |
| /gallery | app/gallery/page.jsx | 19 | name: "Gallery \| Rehabana Neuro Rehabilitation Center Kolkata", | schema | FIELD-UNUSED | gallery_page.meta_title | gallery_page.meta_title | High | WebPage JSON-LD name |
| /gallery | app/gallery/page.jsx | 21 | "View photos of Rehabana's advanced therapy equipment, rehabilitation spaces, and | schema | FIELD-UNUSED | gallery_page.meta_description | gallery_page.meta_description | High | WebPage JSON-LD description |
| /testimonials | app/testimonials/page.jsx | 23 | name: "Patient Testimonials \| Rehabana Neuro Rehabilitation Center", | schema | FIELD-UNUSED | testimonials_page.meta_title (unsure, model not opened) | testimonials_page.meta_title | High | unsure: model not opened |
| /testimonials | app/testimonials/page.jsx | 25 | "Real recovery stories from patients and families at Rehabana. Hear about meanin | schema | FIELD-UNUSED | testimonials_page.meta_description (unsure) | testimonials_page.meta_description | High | unsure: model not opened |
| /testimonials | app/testimonials/page.jsx | 31 | <SchemaMarkup data={[breadcrumb, webPage, aggregateRatingSchema]} /> | schema | HARDCODED | none | see lib/schema-data.js line 500 | High | Publishes the typed 4.9 rating |
| /blog | app/blog/page.jsx | 28 | name: "Neuro Rehab Blogs & Recovery Insights \| Rehabana", | schema | FIELD-UNUSED | blog_page.meta_title (unsure) | blog_page.meta_title | High | unsure: model not opened |
| /blog | app/blog/page.jsx | 30 | "Expert neuro rehabilitation tips from doctors at Rehabana, Kolkata — guidance o | schema | FIELD-UNUSED | blog_page.meta_description (unsure) | blog_page.meta_description | High | unsure: model not opened |
| /conditions | app/conditions/page.jsx | 43 | name: data.meta_title \|\| "Conditions \| Rehabana", | schema | FALLBACK | conditions_page.meta_title | keep or drop | Low | Typed name when meta title empty |
| /assessments | app/assessments/page.jsx | 43 | name: data.meta_title \|\| "Assessments \| Rehabana", | schema | FALLBACK | assessments_page.meta_title | keep or drop | Low | Typed name when meta title empty |
| /thank-you | app/thank-you/page.jsx | 5 | title: "Thank you \| Rehabana", | seo | HARDCODED | none | thank_you_page.meta_title | Medium | Whole page has no Prismic document |
| /thank-you | app/thank-you/page.jsx | 6 | description: "Your message has reached the Rehabana team.", | seo | HARDCODED | none | thank_you_page.meta_description | Low | Page is noindex |
| /thank-you | app/thank-you/page.jsx | 19 | Thank you for reaching out | text | HARDCODED | none | thank_you_page.heading | High | Shown after every form submit |
| /thank-you | app/thank-you/page.jsx | 22 | We have your message. Our team will get back to you soon. | text | HARDCODED | none | thank_you_page.message | High | Confirmation paragraph |
| /thank-you | app/thank-you/page.jsx | 25 | <Button href="/">Back to home</Button> | link | HARDCODED | none | thank_you_page.primary_button | Medium | Second button "Read our blog" to /blog on lines 26 and 27 |
| /authors/[uid] | app/authors/[uid]/page.jsx | 43 | `${name}${designation ? `, ${designation}` : ""} at Rehabana Neuro Rehab Center, | seo | FALLBACK | author.bio | author.meta_description | Medium | Meta description sentence when no bio; author page title and description are built in code |
| /authors/[uid] | app/authors/[uid]/page.jsx | 139 | <h2 className="cs_fs_24 cs_semibold mb-4">Blogs by {name}</h2> | text | HARDCODED | none | leave in code | Low | unsure: small section label |
| /team/[slug] | app/team/[slug]/page.jsx | 114 | const title = doctor.seo?.title \|\| `${doctor.name} \| Rehabana`; | seo | FALLBACK | doctor.meta_title | keep or drop | Low | Typed title pattern |
| Pages with hero slice | components/hero-section/index.jsx | 34 | 'url("https://images.prismic.io/rehabana/aYRohd0YXLCxVaQI_hero_bg_3.png?auto=for | image | HARDCODED | none (slice has image only) | HeroSection.primary.background_image | Medium | Same URL on line 21 of components/hero-section/form.jsx |
| Pages with hero form slice | components/hero-section/form.jsx | 21 | 'url("https://images.prismic.io/rehabana/aYRohd0YXLCxVaQI_hero_bg_3.png?auto=for | image | HARDCODED | none | HeroSection.primary.background_image | Medium | Same image as default hero |
| All pages (popup) | components/form/ContactModal.jsx | 21 | "https://images.prismic.io/rehabana/aZ2FosFoBIGEgt6C_20260107_112226.jpg"; | image | HARDCODED | none | layout.contact_popup_image | Medium | Alt text "Rehabana" typed on line 99 |
| All pages (popup) | components/form/ContactModal.jsx | 27 | title = "Get in touch", | text | FALLBACK | none | layout.contact_popup_title | Medium | Default popup heading above the form |
| /contact | components/contact/index.jsx | 25 | Reach out by phone, email, or visit us at one of our centers. | text | HARDCODED | contact_section.primary.heading (heading only) | ContactSection.primary.subheading | Medium | Card titles Phone (37), Email (60), Addresses (83), Our locations (102) also typed, unsure |
| /contact | components/contact/index.jsx | 132 | 'url("https://images.prismic.io/rehabana/aZmlKMFoBIGEgneC_contact_form_bg_1.png? | image | HARDCODED | none | ContactSection.primary.form_background_image | Low | Background behind the contact form |
| Testimonial slice | components/testimonial-section/index.jsx | 141 | star <= 4 ? "var(--accent-color)" : "var(--gray-color)", | text | HARDCODED | none | TestimonialSection.items[].rating | Medium | Every testimonial shows 4 of 5 stars; conflicts with 4.9 in schema |
| Testimonial slider slice | components/testimonial-section/slider.jsx | 109 | {[1, 2, 3, 4, 5].map((star) => ( | text | HARDCODED | none | TestimonialSlider.items[].rating | Medium | Always 5 filled stars |
| Team section | components/team/index.jsx | 112 | alt={image.alt ?? titleText ?? "Team member"} | image | FALLBACK | team_section.items[].image.alt | keep or drop | Low | Typed alt fallback |
| Team details slice | components/team/team-details.jsx | 45 | <ProfileImage field={image} alt={image.alt ?? "Team member"} /> | image | FALLBACK | primary.image.alt | keep or drop | Low | Typed alt fallback |
| Team details slice | components/team/team-details.jsx | 210 | title: item.title?.[0]?.text ?? "Section", | text | FALLBACK | primary.items[].title | keep or drop | Low | Accordion title fallback |
| /[slug] blog posts | components/blog-post/sidebar.jsx | 16 | Book an Appointment | text | HARDCODED | none | blog_page.sidebar_heading or layout | Medium | Heading around the form on every blog post |
| /[slug] blog posts | components/blog-post/details.jsx | 54 | const title = pdf.text \|\| pdf.name \|\| "PDF Document"; | text | FALLBACK | blog_post_content items[].pdf | keep or drop | Low | Typed PDF card title fallback |
| Doctor profiles | components/doctor/book-button.jsx | 17 | title = "Book a consultation", | text | FALLBACK | none | layout.consult_popup_title | Low | Default popup heading |
| /team/[slug] | components/doctor/index.jsx | 74 | title: "About", | list | HARDCODED | none | leave in code or doctor.section_titles | Low | 8 typed section titles (About, Conditions Treated, ... Affiliations & Recognition) |
| /team/[slug] | components/doctor/index.jsx | 261 | const MAIN_LINE = "+91 98367 46565"; | contact | FALLBACK | doctor.phone_number | layout.Contact.centres[0].phone | High | Default call number on every profile with an empty phone field |
| /team/[slug] | components/doctor/index.jsx | 346 | <FaCalendarCheck aria-hidden="true" /> Book a Consultation | text | HARDCODED | doctor.cta_button_label (closing CTA only) | doctor.hero_cta_label | Medium | Hero button label; same label on line 483 |
| /team/[slug] | components/doctor/index.jsx | 468 | <h2 className="cs_doctor_glance_title">Consult {name}</h2> | text | HARDCODED | none | doctor.booking_card_heading | Low | Side card heading |
| /team/[slug] | components/doctor/index.jsx | 483 | <FaCalendarCheck aria-hidden="true" /> Book a Consultation | text | HARDCODED | none | doctor.booking_card_cta_label | Medium | Side card button |
| /team/[slug] | components/doctor/related-blogs.jsx | 23 | Articles by {doctorName} | text | HARDCODED | none | leave in code | Low | Heading; eyebrow "Insights" on line 21 |

## Clean files

components/layout/header/index.jsx
lib/doctors.js
lib/conditions.js
lib/condition-urls.js
lib/assessments.js
lib/richTextComponents.jsx
lib/SliceZoneWithContext.jsx
lib/styledJsx/StyleRegistry.jsx
lib/page-tree.js
lib/redirects.js
lib/december-404-redirects.mjs
components/schema-markup.jsx
app/contact/page.jsx
app/[slug]/page.jsx
app/[slug]/[...rest]/page.jsx
app/services/[slug]/page.jsx
app/assessments/[...slug]/page.jsx
app/conditions/[slug]/page.jsx
app/sitemap.js
app/robots.txt
app/api/preview/route.js
app/api/revalidate/route.js
app/api/exit-preview/route.js
middleware.js
next.config.mjs
prismicio.js
vercel.json
components/hero-section/secondary.jsx
components/cta-section/index.jsx
components/cta-section/form.jsx
components/cta-section/form2.jsx
components/cta-section/blog.jsx
components/ui/button.jsx
components/ui/heading.jsx
components/ui/view-all-button.jsx
components/ui/index.js
components/form/ContactModalPopup.jsx
components/form/OpnFormIframe.jsx
components/form/form-submit-redirect.jsx
components/about-section/index.jsx
components/about-section/full-image.jsx
components/detail-section/index.jsx
components/detail-section/rich-text-components.jsx
components/analytics/ContactClickTracking.jsx
components/analytics/WhatsAppPrefill.jsx
components/faq-section/index.jsx
components/features-section/index.jsx
components/features-section/image.jsx
components/process-section/index.jsx
components/gallery-section/index.jsx
components/services-section/index.jsx
components/testimonial-section/video.jsx
components/testimonial-section/disease-pills.jsx
components/blog-post/index.jsx
components/blog-post/hero.jsx
components/blog-post/social.jsx
components/blog-post/table-section.jsx
components/blogs-section/index.jsx
components/assessments-section/index.jsx
components/conditions-section/index.jsx
components/conditions/card-grid.jsx
components/conditions/condition-page.jsx
components/conditions/index.js
components/doctor/credential-list.jsx
slices/index.js
slices/HeroSection/index.js
slices/CTASection/index.js
slices/AboutSection/index.js
slices/FeaturesSection/index.js
slices/TeamSection/index.js
slices/TestimonialSection/index.js
slices/ContactSection/index.js
slices/GallerySection/index.js
slices/BlogsSection/index.js
slices/BlogPostContent/index.js
slices/AssessmentsSection/index.js
slices/ConditionsSection/index.js

## Unused files

- schema/schema-data.ts (template copy of lib/schema-data.js; nothing imports it)
- schema/SchemaMarkup.tsx (template copy; app uses components/schema-markup.jsx)
- schema/page-implementations.tsx (copy-paste examples, imports a component that does not exist)
- components/log.jsx (console.log helper; no importer seen in the files read, unsure)

## Not read

This scan is incomplete. Reasons: the reading tool was rate-limited and the run hit its step limit.

- slices/DetailSection/index.js, slices/FAQSection/index.js, slices/ProcessSection/index.js, slices/ServicesSection/index.js, slices/TableSection/index.js: not read (thin wrappers expected; the components they render were read)
- slices/*/model.json (all 17) and slices/SLICE_CONVENTIONS.md: not read, so FIELD-UNUSED checks against slice models are missing
- customtypes/*/index.json except layout, home_page, about_page, contact_page, services_page, team_page, gallery_page: not read (testimonials_page, blog_page, blog_post, author, doctor, custom_page, service_page, condition_page, conditions_page, assessment(s)_page, blogs, gallery, testimonials)
- lib/*.test.mjs, components/ui/README.md: tests and docs, skipped by design
- app/slice-simulator/page.js, app/favicon.ico: excluded by the rules
- Usage of components/log.jsx and of the imports in the schema/ files was judged only from files read, not from a full repo search (code search returned nothing)
- The re-check of 10 random rows was not done
