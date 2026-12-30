// schema.org data that tells Google who Reelly is. Every fact here must also be visible on the page or in the footer.
const SITE = "https://reelly.ai";
const URL = `${SITE}/about-company`;
const PHOTO = `${SITE}/cdn/6297c98631a984c162542adb/`;

const organization = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Reelly",
  alternateName: "Reelly AI",
  legalName: "Reelly Tech Ltd",
  url: SITE,
  logo: `${SITE}/about/reelly-logo.png`,
  description:
    "Property technology company in Dubai. Its platform connects UAE developers and real estate agents who work with off-plan projects.",
  email: "info@reelly.ai",
  address: {
    "@type": "PostalAddress",
    streetAddress: "DIFC, Gate Avenue, South Zone, Level 1",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", telephone: "+971585930745", email: "info@reelly.ai" },
  founder: [
    { "@type": "Person", name: "Vitalii Ryzhak", jobTitle: "Co-founder and CEO", image: `${PHOTO}66d77314275ebf326d39a6e7_Ellipse-955.avif` },
    { "@type": "Person", name: "Vitalii Shevchuk", jobTitle: "Co-founder and CPO", image: `${PHOTO}66d77314a10aa108c5c0a06b_Ellipse-955-2.avif` },
  ],
  award: "First Runner-Up, Proptech Company of the Year 2025, Property Finder Awards",
  sameAs: [
    "https://www.linkedin.com/company/reelly-ai/",
    "https://www.instagram.com/reelly.ai",
    "https://www.youtube.com/@ReellyAI",
  ],
};

export default function AboutJsonLd({ name, description }: { name: string; description: string }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "AboutPage",
        "@id": URL,
        url: URL,
        name,
        description,
        inLanguage: "en",
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE}/about/share.jpg`, width: 1200, height: 630 },
        about: { "@id": organization["@id"] },
        publisher: { "@id": organization["@id"] },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "About Reelly", item: URL },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
