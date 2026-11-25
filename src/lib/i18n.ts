import type { Metadata } from "next";
import { en } from "@/content/en";
import { ru } from "@/content/ru";
import { ar } from "@/content/ar";
import { defaultLocale, locales, type CaseSlug, type Dict, type Locale, type PageKey } from "@/content/types";
import { site } from "./site";

export const dicts: Record<Locale, Dict> = { en, ru, ar };
export const getDict = (l: Locale) => dicts[l];
export const dir = (l: Locale) => (l === "ar" ? "rtl" : "ltr");
export const hreflang: Record<Locale, string> = { en: "en", ru: "ru", ar: "ar" };

export const slugs: Record<PageKey, string> = {
  home: "",
  mvp: "mvp/",
  gtm: "go-to-market/",
  uae: "uae-launch/",
  tma: "telegram-mini-app/",
  fundraising: "fundraising/",
  influencers: "influencer-marketing/",
  webapps: "web-apps/",
  websites: "ai-ready-websites/",
  geo: "geo-seo/",
  cases: "cases/",
  how: "how-we-work/",
  faq: "faq/",
  contact: "contact/",
  privacy: "privacy/",
};
/** «Как мы работаем» больше не отдельная страница: принципы на главной, вопросы о модели работы — в FAQ */
export const pageKeys = (Object.keys(slugs) as PageKey[]).filter((k) => k !== "how");

/** Путь страницы: английская версия — в корне, остальные — с префиксом /ru/, /ar/ */
export function href(locale: Locale, page: PageKey) {
  return `${locale === defaultLocale ? "/" : `/${locale}/`}${slugs[page]}`;
}
export const abs = (path: string) => `${site.url}${path}`;
/** Путь страницы кейса: /cases/<slug>/ с языковым префиксом */
export const caseHref = (locale: Locale, slug: string) => `${href(locale, "cases")}${slug}/`;

export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const d = getDict(locale);
  const m = d.meta[page];
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [hreflang[l], abs(href(l, page))]));
  languages["x-default"] = abs(href(defaultLocale, page));
  const title = page === "home" ? { absolute: m.title } : m.title;
  return {
    title,
    description: m.description,
    alternates: { canonical: abs(href(locale, page)), languages },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: d.ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => dicts[l].ogLocale),
      title: m.title,
      description: m.description,
      url: abs(href(locale, page)),
      images: [{ url: abs("/og.png"), width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [abs("/og.png")] },
  };
}

/** Метаданные страницы кейса: canonical и hreflang на /cases/<slug>/ */
export function caseMetadata(locale: Locale, slug: CaseSlug): Metadata {
  const d = getDict(locale);
  const x = d.cases.items.find((i) => i.slug === slug)!;
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [hreflang[l], abs(caseHref(l, slug))]));
  languages["x-default"] = abs(caseHref(defaultLocale, slug));
  const url = abs(caseHref(locale, slug));
  return {
    title: x.meta.title,
    description: x.meta.description,
    alternates: { canonical: url, languages },
    openGraph: { type: "article", siteName: site.name, locale: d.ogLocale, title: x.meta.title, description: x.meta.description, url, images: [{ url: abs(`/cases/${slug}.png`), width: 1280, height: 800, alt: x.name }] },
    twitter: { card: "summary_large_image", title: x.meta.title, description: x.meta.description, images: [abs(`/cases/${slug}.png`)] },
  };
}
