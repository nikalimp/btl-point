import type { Item, Locale, PageKey, QA, ServiceKey } from "@/content/types";
import { abs, getDict, hreflang, href } from "./i18n";
import { site } from "./site";

export const orgId = `${site.url}/#org`;
export const websiteId = `${site.url}/#website`;

export function orgSchema(locale: Locale) {
  const d = getDict(locale);
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId,
    name: site.name,
    legalName: site.legalName,
    alternateName: ["BTL-Point", "BTL Point", "Build To Launch"],
    url: site.url,
    logo: abs("/logo.png"),
    image: abs("/og.png"),
    email: site.email,
    description: d.footer.about,
    foundingDate: String(site.since),
    slogan: d.home.h1,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressCountry: site.address.country,
    },
    identifier: { "@type": "PropertyValue", propertyID: "DSO license", value: site.address.license },
    areaServed: site.markets.map((c) => ({ "@type": "Country", name: c })),
    knowsAbout: [
      "Venture building",
      "MVP development",
      "Go-to-market strategy",
      "AI-native product development",
      "AI agents",
      "Large language models",
      "Telegram Mini Apps",
      "Startup fundraising",
      "Influencer marketing",
      "Generative Engine Optimization",
    ],
    numberOfEmployees: { "@type": "QuantitativeValue", value: 14 },
    contactPoint: { "@type": "ContactPoint", email: site.email, contactType: "sales", availableLanguage: ["Russian", "English"] },
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: site.name,
    inLanguage: ["en", "ru", "ar"],
    publisher: { "@id": orgId },
    _locale: locale,
  };
}

export function webPage(locale: Locale, page: PageKey, name: string, description: string, pageUrl?: string) {
  const url = pageUrl ?? abs(href(locale, page));
  return {
    "@type": page === "contact" ? "ContactPage" : page === "cases" && !pageUrl ? "CollectionPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: hreflang[locale],
    isPartOf: { "@id": websiteId },
    about: { "@id": orgId },
    dateModified: new Date().toISOString().slice(0, 10),
  };
}

export function breadcrumbs(locale: Locale, page: PageKey) {
  const d = getDict(locale);
  const items = [{ name: d.nav.home, path: href(locale, "home") }];
  if (page !== "home") items.push({ name: d.nav[page], path: href(locale, page) });
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqEntities(faq: QA[]) {
  return faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }));
}

export function faqSchema(faq: QA[]) {
  return { "@type": "FAQPage", mainEntity: faqEntities(faq) };
}

const serviceType: Record<ServiceKey, string> = {
  mvp: "MVP development",
  gtm: "Go-to-market",
  uae: "Market entry to the UAE",
  tma: "Telegram Mini App development",
  fundraising: "Fundraising preparation",
  influencers: "Influencer marketing",
  webapps: "Web application development",
  websites: "Website development",
  geo: "Generative Engine Optimization and SEO",
};

export function serviceSchema(locale: Locale, page: ServiceKey) {
  const d = getDict(locale);
  const p = d[page];
  const url = abs(href(locale, page));
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: p.h1,
    serviceType: serviceType[page],
    description: p.lead,
    provider: { "@id": orgId },
    areaServed: site.markets,
    availableLanguage: ["ru", "en"],
    url,
    // Цена считается индивидуально — без суммы, только условие «по запросу»
    offers: {
      "@type": "Offer",
      url,
      availability: "https://schema.org/InStock",
      priceSpecification: { "@type": "PriceSpecification", priceCurrency: "USD", description: d.home.modelsNote },
      seller: { "@id": orgId },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: p.deliverablesTitle,
      itemListElement: p.deliverables.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.t, description: x.d } })),
    },
  };
}

/** Пошаговая инструкция: как начинается проект или что происходит по неделям */
export function howToSchema(name: string, steps: Item[], url: string) {
  return {
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name,
    step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.t, text: s.d })),
  };
}

export function graph(...nodes: Record<string, unknown>[]) {
  // служебные поля с «_» не выводим
  const clean = nodes.map((n) => Object.fromEntries(Object.entries(n).filter(([k]) => !k.startsWith("_"))));
  return { "@context": "https://schema.org", "@graph": clean };
}
