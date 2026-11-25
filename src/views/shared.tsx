import Link from "next/link";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import type { Locale, PageKey, ServiceKey } from "@/content/types";
import { ServiceArt } from "@/components/illustrations";
import { getDict, href } from "@/lib/i18n";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { Container, Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { breadcrumbs, graph, orgSchema, webPage, websiteSchema } from "@/lib/schema";
import { Modals } from "@/components/modals";
import { CookieBanner } from "@/components/cookie-banner";
import { site } from "@/lib/site";

export function Shell({
  locale,
  page,
  schema = [],
  breadcrumbOverride,
  metaOverride,
  pageUrl,
  children,
}: {
  locale: Locale;
  page: PageKey;
  schema?: Record<string, unknown>[];
  /** Для вложенных страниц (кейсы): свои хлебные крошки и заголовок в JSON-LD */
  breadcrumbOverride?: Record<string, unknown>;
  metaOverride?: { title: string; description: string };
  pageUrl?: string;
  children: React.ReactNode;
}) {
  const d = getDict(locale);
  const m = metaOverride ?? d.meta[page];
  return (
    <>
      <JsonLd data={graph(orgSchema(locale), websiteSchema(locale), webPage(locale, page, m.title, m.description, pageUrl), breadcrumbOverride ?? breadcrumbs(locale, page), ...schema)} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2">
        {d.nav.home}
      </a>
      <Header locale={locale} page={page} />
      <main id="main" className="flex-1">{children}</main>
      <Footer locale={locale} />
      <Modals locale={locale} />
      <CookieBanner locale={locale} />
    </>
  );
}

export function CtaButtons({ locale, size = "lg", center = false }: { locale: Locale; size?: "lg" | "default"; center?: boolean }) {
  const d = getDict(locale);
  return (
    <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
      <Button asChild size={size}>
        <a href={site.calendly} data-modal="call" data-goal="cta_call">{d.cta.call}</a>
      </Button>
      <Button asChild size={size} variant="outline">
        <a href={site.typeform} data-modal="idea" data-goal="cta_idea">{d.cta.idea}</a>
      </Button>
    </div>
  );
}

export function Crumbs({ locale, page }: { locale: Locale; page: PageKey }) {
  const d = getDict(locale);
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href={href(locale, "home")} className="hover:text-foreground">{d.nav.home}</Link></li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-foreground">{d.nav[page]}</li>
      </ol>
    </nav>
  );
}

export function PageHero({
  locale,
  page,
  h1,
  lead,
  aside,
  children,
}: {
  locale: Locale;
  page: PageKey;
  h1: string;
  lead: string;
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden">
      <div className="dots-bg pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <Container className="relative pb-14 pt-10 sm:pb-20 sm:pt-14">
        <Crumbs locale={locale} page={page} />
        <div className={aside ? "grid items-center gap-10 lg:grid-cols-[1fr_320px]" : ""}>
          <div>
            <h1 className="display max-w-[18ch] text-[clamp(26px,7.6vw,34px)] sm:text-[56px] lg:text-[64px]"><BlurText text={h1} whole={locale === "ar"} /></h1>
            <p className="fade-in mt-6 max-w-[66ch] text-[17px] text-muted-foreground sm:text-lg">{lead}</p>
            <div className="fade-in" style={{ "--d": "0.5s" } as React.CSSProperties}>{children}</div>
          </div>
          {aside ? (
            <div className="fade-in hidden rounded-2xl border border-border bg-card p-8 lg:block" style={{ "--d": "0.3s" } as React.CSSProperties}>
              {aside}
            </div>
          ) : null}
        </div>
      </Container>
    </div>
  );
}

/** Карточки услуг с иллюстрациями: «Чем ещё помогаем» на главной и «Связанные услуги» на страницах услуг */
export function ServiceCards({ locale, keys }: { locale: Locale; keys: ServiceKey[] }) {
  const d = getDict(locale);
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${keys.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {keys.map((k) => (
        <li key={k} className="reveal">
          <Link href={href(locale, k)} className="spotlight group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/25">
            <span className="flex h-32 items-center justify-center rounded-xl bg-muted">
              <ServiceArt name={k} className="h-24 text-foreground transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
            <span className="mt-5 text-lg font-semibold">{d.nav[k]}</span>
            <span className="mt-1.5 text-[15px] text-muted-foreground">{d[k].navDesc}</span>
            <span className="num mt-auto pt-4 text-sm text-muted-foreground">{d[k].duration}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({ locale }: { locale: Locale }) {
  const h = getDict(locale).home;
  return (
    <Section>
      <div className="reveal spotlight border-beam relative overflow-hidden rounded-2xl border border-border bg-muted px-6 py-12 text-center sm:px-12 sm:py-20">
        <div className="dots-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden="true" />
        <h2 className="title relative mx-auto max-w-[18ch] text-[30px] sm:text-[44px]">{h.ctaTitle}</h2>
        <p className="relative mx-auto mt-4 max-w-[56ch] text-muted-foreground sm:text-lg">{h.ctaLead}</p>
        <div className="relative mt-8"><CtaButtons locale={locale} center /></div>
      </div>
    </Section>
  );
}

export function CheckList({ items, tone = "yes" }: { items: string[]; tone?: "yes" | "no" }) {
  const Icon = tone === "yes" ? Check : Minus;
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <Icon className={`mt-1 size-4 shrink-0 ${tone === "yes" ? "text-brand" : "text-muted-foreground"}`} aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

const glue = (t: string) => t.replace(/(\d)–(\d)/g, "$1\u2060–\u2060$2");

export function CompareTable({ locale }: { locale: Locale }) {
  const h = getDict(locale).home;
  return (
    <div>
      <h3 className="title mb-6 text-center text-2xl sm:text-[28px]">{h.compareTitle}</h3>
      <div className="reveal overflow-x-auto rounded-xl border border-border">
        <table className="w-full border-collapse text-start text-[13px] sm:text-[15px]">
          <thead>
            <tr className="bg-muted text-muted-foreground">
              {h.compareCols.map((c, i) => (
                <th key={i} scope="col" className={`px-2.5 py-3 text-start font-medium [overflow-wrap:anywhere] sm:px-5 ${i === 2 ? "text-foreground" : ""}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {h.compareRows.map((r) => (
              <tr key={r[0]} className="border-t border-border">
                <th scope="row" className="px-2.5 py-3.5 text-start font-normal sm:px-5">{r[0]}</th>
                <td className="px-2.5 py-3.5 text-muted-foreground sm:px-5">{glue(r[1])}</td>
                <td className="px-2.5 py-3.5 font-medium sm:px-5">{glue(r[2])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-center text-sm text-muted-foreground">{h.compareNote}</p>
    </div>
  );
}

export function MoreLink({ href: to, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={to} className="inline-flex items-center gap-1.5 text-[15px] font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-brand hover:text-brand">
      {children}
      <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
    </Link>
  );
}

/** Blur-in по словам (по мотивам 21st.dev). Текст целиком остаётся в HTML, переносы строк работают как обычно. */
export function BlurText({ text, whole = false }: { text: string; whole?: boolean }) {
  // RTL (арабский): отдельные слова-блоки ломают порядок смешанного текста — анимируем строку целиком
  if (whole) return <span className="blur-word block">{text}</span>;
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="blur-word" style={{ "--i": i } as React.CSSProperties}>{w}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}
