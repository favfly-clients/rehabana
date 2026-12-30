import { createClient } from "@/prismicio";
import { SliceZone } from "@prismicio/react";

/**
 * Server component that fetches global singletons (Gallery, Testimonials) and
 * renders SliceZone with context so slices can use the same data across all pages.
 * === NOTE: === no Suspense here: React 19 moves such a block after the footer in the HTML,
 * inside a hidden box, so crawlers that do not run JavaScript read the page out of order.
 */

export async function SliceZoneWithContext({ slices, components, context }) {
  const client = createClient();
  const [globalGallery, globalTestimonials] = await Promise.all([
    client.getSingle("gallery").catch(() => null),
    client.getSingle("testimonials").catch(() => null),
  ]);

  return (
    <SliceZone
      slices={slices}
      components={components}
      context={{ globalGallery, globalTestimonials, ...context }}
    />
  );
}
