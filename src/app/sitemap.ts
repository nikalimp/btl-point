import type { MetadataRoute } from "next";
import { caseSlugs, locales, type PageKey } from "@/content/types";
import { abs, caseHref, hreflang, href, pageKeys } from "@/lib/i18n";

export const dynamic = "force-static";

const priority: Record<PageKey, number> = { home: 1, mvp: 0.9, gtm: 0.9, uae: 0.8, tma: 0.8, fundraising: 0.8, influencers: 0.8, webapps: 0.8, websites: 0.8, geo: 0.8, cases: 0.8, how: 0.8, faq: 0.8, contact: 0.7, privacy: 0.3 };

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString().slice(0, 10);
  const pages = pageKeys.flatMap((page) =>
    locales.map((l) => ({
      url: abs(href(l, page)),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: Math.round((l === "en" ? priority[page] : priority[page] - 0.1) * 10) / 10,
      alternates: { languages: Object.fromEntries([...locales.map((x) => [hreflang[x], abs(href(x, page))]), ["x-default", abs(href("en", page))]]) },
    })),
  );
  const cases = caseSlugs.flatMap((slug) =>
    locales.map((l) => ({
      url: abs(caseHref(l, slug)),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: l === "en" ? 0.7 : 0.6,
      alternates: { languages: Object.fromEntries([...locales.map((x) => [hreflang[x], abs(caseHref(x, slug))]), ["x-default", abs(caseHref("en", slug))]]) },
    })),
  );
  return [...pages, ...cases];
}
