import type { Locale, ServiceKey } from "@/content/types";
import { serviceKeys } from "@/content/types";
import { abs, getDict, href } from "@/lib/i18n";
import { faqSchema, howToSchema, serviceSchema } from "@/lib/schema";
import { ServiceArt } from "@/components/illustrations";
import { FaqList } from "@/components/faq-list";
import { Section, SectionHead } from "@/components/section";
import { CheckList, CtaBand, CtaButtons, PageHero, ServiceCards, Shell } from "./shared";

export function TrackView({ locale, page }: { locale: Locale; page: ServiceKey }) {
  const d = getDict(locale);
  const p = d[page];
  // Перелинковка: 3 соседние услуги по кругу
  const i = serviceKeys.indexOf(page);
  const related = [1, 2, 3].map((n) => serviceKeys[(i + n) % serviceKeys.length]);
  const steps = p.steps.map((x) => ({ t: `${x.w}: ${x.t}`, d: x.d }));
  return (
    <Shell locale={locale} page={page} schema={[serviceSchema(locale, page), faqSchema(p.faq), howToSchema(p.stepsTitle, steps, abs(href(locale, page)))]}>
      <PageHero locale={locale} page={page} h1={p.h1} lead={p.lead} aside={<ServiceArt name={page} className="w-full text-foreground" />}>
        <dl className="mt-8 flex flex-wrap gap-3 text-sm">
          <div className="rounded-full bg-brand-soft px-4 py-2 font-medium text-brand">
            <dt className="sr-only">Duration</dt>
            <dd className="num">{p.duration}</dd>
          </div>
          <div className="rounded-full border border-border px-4 py-2">
            <dt className="sr-only">Result</dt>
            <dd>{p.result}</dd>
          </div>
        </dl>
        <div className="mt-9">
          <CtaButtons locale={locale} />
        </div>
      </PageHero>

      <Section>
        <SectionHead title={d.home.fitYesTitle} />
        <div className="mx-auto max-w-[720px] rounded-2xl border border-border bg-card p-6 sm:p-8">
          <CheckList items={p.forWhom} />
        </div>
      </Section>

      <Section>
        <SectionHead title={p.stepsTitle} />
        <ol className="relative border-s border-border">
          {p.steps.map((s) => (
            <li key={s.t} className="reveal relative grid gap-2 pb-10 ps-6 last:pb-0 sm:grid-cols-[140px_1fr] sm:gap-8 sm:ps-10">
              <span className="absolute -start-[5px] top-2 size-2.5 rounded-full bg-brand" aria-hidden="true" />
              <span className="num text-sm font-medium text-brand sm:pt-1">{s.w}</span>
              <div>
                <h3 className="text-xl font-medium">{s.t}</h3>
                <p className="mt-2 max-w-[62ch] text-muted-foreground">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead title={p.deliverablesTitle} />
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {p.deliverables.map((x) => (
            <li key={x.t} className="reveal border-t border-border pt-5">
              <h3 className="text-lg font-medium">{x.t}</h3>
              <p className="mt-2 text-muted-foreground">{x.d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="reveal panel-muted rounded-2xl border p-6 sm:p-12">
          <h2 className="title text-center text-[28px] sm:text-[36px]">{p.aiTitle}</h2>
          <div className="mx-auto mt-8 max-w-[680px]">
            <CheckList items={p.ai} />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead title={d.home.faqTitle} />
        <div className="mx-auto max-w-[820px]">
          <FaqList items={p.faq} />
        </div>
      </Section>

      <Section>
        <SectionHead title={d.home.relatedTitle} />
        <ServiceCards locale={locale} keys={related} />
      </Section>

      <CtaBand locale={locale} />
    </Shell>
  );
}
