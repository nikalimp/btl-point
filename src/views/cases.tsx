import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseSlug, Locale } from "@/content/types";
import { abs, caseHref, getDict, href } from "@/lib/i18n";
import { breadcrumbs, orgId } from "@/lib/schema";
import { CaseCover } from "@/components/case-cover";
import { Container, Section, SectionHead } from "@/components/section";
import { BlurText, CheckList, CtaBand, CtaButtons, PageHero, ServiceCards, Shell } from "./shared";

/** Карточки кейсов: на главной и на странице «Кейсы» */
export function CaseCards({ locale }: { locale: Locale }) {
  const c = getDict(locale).cases;
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {c.items.map((x) => (
        <li key={x.slug} className="reveal">
          <Link href={caseHref(locale, x.slug)} className="spotlight group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-foreground/25">
            <CaseCover slug={x.slug} name={x.name} className="block aspect-[16/10] w-full transition-transform duration-500 group-hover:scale-[1.015]" />
            <span className="flex flex-1 flex-col p-6">
              <span className="text-sm text-muted-foreground">{x.industry} · {x.market}</span>
              <span className="mt-2 text-xl font-semibold">{x.name}</span>
              <span className="mt-1.5 text-muted-foreground">{x.tagline}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CasesView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const c = d.cases;
  const list = {
    "@type": "ItemList",
    name: c.h1,
    itemListElement: c.items.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: abs(caseHref(locale, x.slug)), name: x.h1 })),
  };
  return (
    <Shell locale={locale} page="cases" schema={[list]}>
      <PageHero locale={locale} page="cases" h1={c.h1} lead={c.lead} />
      <Section>
        <CaseCards locale={locale} />
      </Section>
      <CtaBand locale={locale} />
    </Shell>
  );
}

export function CaseView({ locale, slug }: { locale: Locale; slug: CaseSlug }) {
  const d = getDict(locale);
  const c = d.cases;
  const x = c.items.find((i) => i.slug === slug)!;
  const url = abs(caseHref(locale, slug));
  const crumbs = breadcrumbs(locale, "cases");
  const article = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: x.h1,
    description: x.meta.description,
    url,
    inLanguage: locale,
    author: { "@id": orgId },
    publisher: { "@id": orgId },
    datePublished: "2026-10-13",
    dateModified: new Date().toISOString().slice(0, 10),
    about: { "@type": "Organization", name: x.name, url: x.url, description: x.tagline },
  };
  const crumbList = {
    ...crumbs,
    itemListElement: [...(crumbs.itemListElement as object[]), { "@type": "ListItem", position: 3, name: x.name, item: url }],
  };
  return (
    <Shell locale={locale} page="cases" schema={[article]} breadcrumbOverride={crumbList} metaOverride={x.meta} pageUrl={url}>
      <div className="relative overflow-hidden">
        <div className="dots-bg pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <Container className="relative pb-14 pt-10 sm:pb-20 sm:pt-14">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href={href(locale, "home")} className="hover:text-foreground">{d.nav.home}</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={href(locale, "cases")} className="hover:text-foreground">{d.nav.cases}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">{x.name}</li>
            </ol>
          </nav>
          <h1 className="display max-w-[20ch] text-[clamp(26px,7.6vw,34px)] sm:text-[52px] lg:text-[60px]"><BlurText text={x.h1} whole={locale === "ar"} /></h1>
          <p className="fade-in mt-6 max-w-[70ch] text-[17px] text-muted-foreground sm:text-lg">{x.lead}</p>
          <dl className="fade-in mt-8 flex flex-wrap gap-3 text-sm" style={{ "--d": "0.45s" } as React.CSSProperties}>
            <div className="rounded-full bg-muted px-4 py-2"><dt className="sr-only">{c.industryLabel}</dt><dd>{x.industry}</dd></div>
            <div className="rounded-full border border-border px-4 py-2"><dt className="sr-only">{c.marketLabel}</dt><dd>{x.market}</dd></div>
            <div>
              <dt className="sr-only">URL</dt>
              <dd>
                <a href={x.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 hover:bg-accent" dir="ltr">
                  {new URL(x.url).host.replace(/^www\./, "")}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
          <div className="fade-in mt-10 overflow-hidden rounded-2xl border border-border" style={{ "--d": "0.55s" } as React.CSSProperties}>
            <CaseCover slug={x.slug} name={x.name} className="block aspect-[16/10] w-full" />
          </div>
        </Container>
      </div>

      <Section>
        <SectionHead title={x.aboutTitle} />
        <div className="grid gap-10 lg:grid-cols-3">
          {x.about.map((a) => (
            <div key={a.t} className="reveal border-t border-border pt-5">
              <h3 className="text-lg font-semibold">{a.t}</h3>
              <p className="mt-2 text-muted-foreground">{a.p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead title={x.featuresTitle} />
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {x.features.map((f) => (
            <li key={f.t} className="reveal border-t border-border pt-5">
              <h3 className="text-lg font-semibold">{f.t}</h3>
              <p className="mt-2 text-muted-foreground">{f.d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="mx-auto max-w-[820px]">
          <div className="mb-10 text-center">
            <h2 className="title text-[30px] sm:text-[44px]">{x.factsTitle}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{x.factsNote}</p>
          </div>
          <dl className="reveal divide-y divide-border rounded-xl border border-border bg-card">
            {x.facts.map((f) => (
              <div key={f.k} className="grid gap-1 px-5 py-4 sm:grid-cols-[180px_1fr] sm:gap-4">
                <dt className="text-sm text-muted-foreground">{f.k}</dt>
                <dd className="num text-[15px] font-medium">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {x.role && x.roleTitle ? (
        <Section>
          <div className="panel-muted reveal rounded-2xl border p-6 sm:p-12">
            <h2 className="title text-center text-[28px] sm:text-[36px]">{x.roleTitle}</h2>
            <ul className="mx-auto mt-8 max-w-[680px] space-y-5">
              {x.role.map((r) => (
                <li key={r.t}>
                  <CheckList items={[r.t]} />
                  <p className="ms-7 mt-1 text-muted-foreground">{r.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}

      <Section>
        <SectionHead title={d.home.relatedTitle} />
        <ServiceCards locale={locale} keys={x.services} />
        <div className="mt-10"><CtaButtons locale={locale} /></div>
      </Section>

      <CtaBand locale={locale} />
    </Shell>
  );
}
