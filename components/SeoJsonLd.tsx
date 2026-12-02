import React from "react";
import { faqItems } from "@/data/faq";
import { SHOWROOM_MAPS_LINK } from "@/data/showroom";

const SITE_URL = "https://njfurniture.in";

export const SeoJsonLd: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["FurnitureStore", "HomeAndConstructionBusiness", "LocalBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: "NJ Furniture",
        alternateName: ["NJ Furnitures", "NL Furniture"],
        url: SITE_URL,
        hasMap: SHOWROOM_MAPS_LINK,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/NL-logo.png`,
        },
        image: `${SITE_URL}/NL-logo.png`,
        description:
          "NJ Furniture crafts handmade, customisable furniture (sofas, sofa-cum-beds, beds, dining tables), turnkey home interiors (modular kitchens, wardrobes, TV units), and readymade carved pure timber Pooja Mandirs.",
        slogan:
          "We build memories. Handmade & customisable for your preference. Renovating homes to remember.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Shop No. 01, Opp. Vispute College, Podi, Sector 16, New Panvel East",
          addressLocality: "Panvel, Navi Mumbai",
          addressRegion: "Maharashtra",
          postalCode: "410206",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Navi Mumbai" },
          { "@type": "City", name: "Panvel" },
          { "@type": "City", name: "Mumbai" },
          { "@type": "City", name: "Thane" },
          { "@type": "City", name: "Pune" },
          { "@type": "Country", name: "India" },
        ],
        knowsAbout: [
          "Handcrafted Custom Furniture",
          "Customisable Sofas and Sofa-cum-Beds",
          "Readymade Carved Wooden Pooja Mandirs",
          "Modular Kitchen Interior Design",
          "Sliding Wardrobes and Study Units",
          "Fluted TV Wall Panels",
          "Turnkey Home Renovation",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "NJ Furniture Custom & Readymade Catalogue",
          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: "Readymade Sacred Timber Mandirs",
              description:
                "Ready-to-dispatch hand-carved pure teak wood Pooja Mandirs with backlit 3000K lighting, prasad drawers, and brass fittings.",
            },
            {
              "@type": "OfferCatalog",
              name: "Handmade & Customisable Sofas",
              description:
                "Custom-dimension L-shaped sectionals, sofa-cum-beds, Chesterfields, and wooden deewans tailored to your upholstery preference.",
            },
            {
              "@type": "OfferCatalog",
              name: "Turnkey Home Interiors & Renovations",
              description:
                "Custom modular kitchens, sliding mirror wardrobes, fluted TV walls, and solid wood dining tables.",
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "NJ Furniture | Handcrafted Custom Furniture, Readymade Mandirs & Interiors",
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "NJ Furniture | Handcrafted Custom Furniture, Readymade Mandirs & Turnkey Interiors",
        description:
          "Discover NJ Furniture in New Panvel East, Navi Mumbai: Readymade pure timber Mandirs, 100% handmade customisable sofas, modular kitchens, wardrobes, and 47+ real completed home renovation installations.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/NL-logo.png`,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#home-welcome h1", "#faq-heading", "#faq"],
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#categories`,
        name: "NJ Furniture Product & Interior Categories",
        numberOfItems: 6,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Readymade Hand-Carved Wooden Mandirs",
            url: `${SITE_URL}/collections/readymade-mandirs`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Handmade Customisable Sofas & Sofa-cum-Beds",
            url: `${SITE_URL}/collections/sofas`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Modular Kitchens & Granite Counters",
            url: `${SITE_URL}/collections/modular-kitchens`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Custom Sliding Wardrobes",
            url: `${SITE_URL}/collections/custom-wardrobes`,
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "Fluted TV & Wall Decor Units",
            url: `${SITE_URL}/collections/tv-units-wall-decor`,
          },
          {
            "@type": "ListItem",
            position: 6,
            name: "Solid Wood Dining Tables & Beds",
            url: `${SITE_URL}/collections/dining-tables-beds`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqItems.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};
