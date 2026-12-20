import type { Metadata } from "next";
import meta from "@/content/seo-meta.json";
import { areasServed, businessDescription, offeredServices } from "@/content/seo-business";
import { site } from "@/config/site";
import { faqsFor } from "@/lib/faqs";

export type SeoKey = keyof typeof meta;

const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${site.seoName} — doorstep iPhone, MacBook and iPad repair`,
};

export function buildMetadata(key: SeoKey): Metadata {
  const page = meta[key];
  const path = key === "home" ? "/" : `/${key}`;
  return {
    title: { absolute: page.title },
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      url: path,
      title: page.title,
      description: page.description,
      locale: "en_AE",
      siteName: site.seoName,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [OG_IMAGE.url] },
  };
}

type SeoPage = {
  title: string;
  description: string;
  breadcrumbs: { name: string; path: string }[];
  service?: { name: string; serviceType: string; areaServed: object };
};

const absolute = (path: string) => `${site.url}${path}`;
const BUSINESS = { "@id": `${site.url}/#business` };

/** Site-wide organisation schema, rendered once in the root layout. */
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: absolute("/"),
      name: site.seoName,
      inLanguage: "en-AE",
      publisher: BUSINESS,
    },
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      ...BUSINESS,
      name: site.seoName,
      alternateName: site.legalName,
      description: businessDescription,
      url: absolute("/"),
      telephone: site.phone.e164,
      email: site.email,
      image: absolute(OG_IMAGE.url),
      logo: absolute("/android-chrome-512x512.png"),
      priceRange: "$",
      currenciesAccepted: "AED",
      paymentAccepted: "Cash, Credit Card, Bank Transfer",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.phone.e164,
        contactType: "customer service",
        areaServed: "AE",
        availableLanguage: ["en", "ar", "hi"],
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: "Dubai",
        addressRegion: "Dubai",
        addressCountry: "AE",
      },
      geo: { "@type": "GeoCoordinates", latitude: site.address.latitude, longitude: site.address.longitude },
      areaServed: [{ "@type": "City", name: "Dubai" }, ...areasServed.map((name) => ({ "@type": "Place", name }))],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Apple Device Repair Services",
        itemListElement: offeredServices.map(({ name, path, description }) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name, url: absolute(path), description },
        })),
      },
    },
  ],
};

export function pageJsonLd(key: SeoKey): object {
  const page: SeoPage = meta[key];
  const url = absolute(key === "home" ? "/" : `/${key}`);
  const faqs = faqsFor(key);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: page.title,
        description: page.description,
        isPartOf: { "@id": `${site.url}/#website` },
        about: BUSINESS,
        primaryImageOfPage: { "@type": "ImageObject", url: absolute(OG_IMAGE.url) },
        inLanguage: "en-AE",
      },
      page.service && {
        "@type": "Service",
        ...page.service,
        description: page.description,
        url,
        provider: BUSINESS,
        offers: { "@type": "Offer", availability: "https://schema.org/InStock", priceCurrency: "AED", url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: page.breadcrumbs.map(({ name, path }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: absolute(path),
        })),
      },
      faqs.length > 0 && {
        "@type": "FAQPage",
        mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ].filter(Boolean),
  };
}

export const sitemapEntries = (Object.keys(meta) as SeoKey[]).map((key) => ({
  path: key === "home" ? "/" : `/${key}`,
  changeFrequency: meta[key].changefreq as "weekly" | "monthly",
  priority: meta[key].priority,
}));
