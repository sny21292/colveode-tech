import { faq } from "@/data/faq";
import { site } from "@/data/site";
import type { Post } from "@/lib/domain/post";
import type { Service } from "@/lib/domain/service";
import { absolute, isoDate } from "@/lib/seo";

/** BreadcrumbList from Home through each crumb; the last crumb is the current page. */
export function breadcrumbs(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absolute(c.path),
    })),
  };
}

/** Reference to the Organization node rendered by the root layout. */
export const organizationRef = { "@id": `${site.url}/#organization` };

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/logo-mark.png`,
      image: `${site.url}/brand/logo-mark.png`,
      description: site.description,
      email: site.email,
      telephone: site.phone.tel,
      foundingDate: String(site.founded),
      address: {
        "@type": "PostalAddress",
        streetAddress: site.location.street,
        addressLocality: site.location.city,
        addressRegion: site.location.region,
        postalCode: site.location.postalCode,
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", ...site.location.geo },
      hasMap: site.location.mapsUrl,
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.hours.days,
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
      areaServed: "Worldwide",
      sameAs: [...Object.values(site.social), site.location.mapsUrl],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en",
    },
  ],
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export function serviceJsonLd(s: Service) {
  const path = `/services/${s.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      serviceType: s.title,
      description: s.lead,
      url: absolute(path),
      image: absolute(`/services/${s.slug}-hero.jpg`),
      provider: organizationRef,
      areaServed: "Worldwide",
    },
    breadcrumbs([
      { name: "Services", path: "/services" },
      { name: s.title, path },
    ]),
  ];
}

export function postJsonLd(p: Post) {
  const path = `/blog/${p.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description: p.seoDescription,
      image: absolute(p.image),
      datePublished: isoDate(p.date),
      articleSection: p.category,
      author: organizationRef,
      publisher: organizationRef,
      mainEntityOfPage: absolute(path),
    },
    breadcrumbs([
      { name: "Blog", path: "/blog" },
      { name: p.title, path },
    ]),
  ];
}
