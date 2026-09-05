import { site } from "@/lib/site";

// Structured data tells Google (and other engines) exactly what kind of
// business this is, which powers rich results, the local "map pack," and
// knowledge-panel style info. Fill in the TODOs in src/lib/site.ts and
// this component will pick them up automatically — no edits needed here.
export default function StructuredData() {
  const sameAs = [site.instagram, site.youtube, site.whatsapp].filter(
    Boolean
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/images/og-image.jpg`,
    priceRange: "$$",
    ...(site.email ? { email: site.email } : {}),
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.location
      ? {
          address: {
            "@type": "PostalAddress",
            addressLocality: site.location,
          },
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Wedding Photography",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Wedding Videography",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
