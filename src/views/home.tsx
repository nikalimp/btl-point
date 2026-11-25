import type { Locale } from "@/content/types";
import { getDict, href } from "@/lib/i18n";
import { LaunchTrack } from "@/components/launch-track";
import { FaqList } from "@/components/faq-list";
import { Container, Section, SectionHead } from "@/components/section";
import { LogoMark } from "@/components/logo";
import { ServiceArt } from "@/components/illustrations";
import { BlurText, CheckList, CompareTable, CtaBand, CtaButtons, MoreLink, ServiceCards, Shell } from "./shared";
import { abs } from "@/lib/i18n";
import { CaseCards } from "./cases";
import { AgentConsole } from "@/components/agent-console";
import { faqSchema, howToSchema } from "@/lib/schema";
import { BarChart3, Bot, CalendarCheck, Eye, Languages, Rocket } from "lucide-react";

// Иконки принципов — по порядку в content: запуск, команда с AI, демо, данные, прозрачность, язык
const principleIcons = [Rocket, Bot, CalendarCheck, BarChart3, Eye, Languages];
function PrincipleIcon({ i }: { i: number }) {
  const Icon = principleIcons[i] ?? Rocket;
  return (
    <span className="mb-4 flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand" aria-hidden="true">
      <Icon className="size-5" strokeWidth={1.75} />
    </span>
  );
}

export function HomeView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const h = d.home;
  const g = d.faq.groups;
  const marquee = [...d.how.stack[0].items, ...d.how.stack[1].items, ...d.how.stack[2].items.slice(0, 3)];
  const faqTop = [g[0].items[0], g[0].items[2], g[1].items[0], g[1].items[1], g[2].items[0], g[3].items[1]];

  return (
    <Shell locale={locale} page="home" schema={[faqSchema(faqTop), howToSchema(h.processTitle, h.process, abs(href(locale, "home")))]}>
      {/* Hero */}
      <div className="hero-glow relative overflow-hidden">
        <div className="dots-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" aria-hidden="true" />
        <Container className="relative pb-14 pt-16 text-center sm:pb-20 sm:pt-28">
          <h1 className="display mx-auto max-w-[14ch] text-[44px] sm:text-[72px] lg:text-[88px]">
            <BlurText text={h.h1} whole={locale === "ar"} />
          </h1>
          <p className="fade-in mx-auto mt-7 max-w-[58ch] text-[17px] text-muted-foreground sm:text-xl sm:leading-relaxed">{h.lead}</p>
          <div className="fade-in mt-9 flex justify-center" style={{ "--d": "0.5s" } as React.CSSProperties}>
            <CtaButtons locale={locale} center />
          </div>
          <div className="fade-in mt-14 text-start sm:mt-20" style={{ "--d": "0.6s" } as React.CSSProperties}>
            <LaunchTrack locale={locale} />
          </div>
        </Container>
      </div>

      {/* Бегущая строка: что мы делаем */}
      <div className="marquee overflow-hidden border-t border-border py-5" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <ul key={n} className="flex shrink-0 items-center">
              {marquee.map((t) => (
                <li key={t} className="flex items-center gap-6 pe-6 text-[15px] text-muted-foreground whitespace-nowrap">
                  {t}
                  <LogoMark className="size-3 opacity-30" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Прямой ответ для AEO */}
      <Section id="about">
        <div className="mx-auto max-w-[820px]">
          <div className="text-center">
            <h2 className="title text-[30px] sm:text-[44px]">{h.answerTitle}</h2>
            <p className="mt-6 text-[17px] leading-relaxed sm:text-lg">{h.answer}</p>
          </div>
          <dl className="reveal mt-12 divide-y divide-border rounded-xl border border-border bg-card">
            {h.facts.map((f) => (
              <div key={f.k} className="grid gap-1 px-5 py-4 sm:grid-cols-[150px_1fr] sm:gap-4">
                <dt className="text-sm text-muted-foreground">{f.k}</dt>
                <dd className="text-[15px]">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Треки */}
      <Section id="tracks">
        <SectionHead title={h.tracksTitle} lead={h.tracksLead} />
        <div className="grid gap-5 lg:grid-cols-2">
          {h.tracks.map((t) => (
            <article key={t.key} className={`reveal spotlight flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-8 ${t.key === "mvp" ? "border-beam" : ""}`}>
              <ServiceArt name={t.key} className="mb-6 h-20 w-28 text-foreground" />
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="title text-[26px] sm:text-[32px]">{t.name}</h3>
                <span className="num rounded-full bg-brand-soft px-3 py-1 text-sm font-medium text-brand">{t.duration}</span>
              </div>
              <p className="mt-4 text-muted-foreground">{t.who}</p>
              <p className="mt-1 font-medium">{t.result}</p>
              <div className="my-6 h-px bg-border" />
              <CheckList items={t.points} />
              <div className="mt-auto pt-8">
                <MoreLink href={href(locale, t.key)}>{d.cta.more}</MoreLink>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Отдельные услуги */}
      <Section id="services-more">
        <SectionHead title={h.moreTitle} lead={h.moreLead} />
        <ServiceCards locale={locale} keys={["uae", "fundraising", "tma", "webapps", "websites", "geo", "influencers"]} />
      </Section>

      {/* Кейсы */}
      <Section id="cases">
        <SectionHead title={d.cases.homeTitle} lead={d.cases.homeLead} />
        <CaseCards locale={locale} />
        <div className="mt-10 text-center">
          <MoreLink href={href(locale, "cases")}>{d.cases.all}</MoreLink>
        </div>
      </Section>

      {/* AI-native */}
      <Section id="ai-native">
        <SectionHead title={h.aiTitle} lead={h.aiLead} />
        <div className="mb-14">
          <AgentConsole locale={locale} />
        </div>
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {h.aiPractices.map((p) => (
            <li key={p.t} className="reveal border-t border-border pt-5">
              <h3 className="text-lg font-medium">{p.t}</h3>
              <p className="mt-2 text-muted-foreground">{p.d}</p>
            </li>
          ))}
        </ul>
        <div className="mt-16">
          <CompareTable locale={locale} />
        </div>
      </Section>

      {/* Услуги */}
      <Section id="services">
        <SectionHead title={h.servicesTitle} lead={h.servicesLead} />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {h.services.map((s) => (
            <div key={s.t} className="reveal rounded-2xl border border-border bg-card p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">{s.t}</h3>
              <ul className="space-y-2.5 text-[15px]">
                {s.items.map((i) => (
                  <li key={i} className="border-b border-border pb-2.5 last:border-0 last:pb-0">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Модели */}
      <Section id="models">
        <SectionHead title={h.modelsTitle} lead={h.modelsLead} />
        <div className="grid gap-5 md:grid-cols-2">
          {h.models.map((m, i) => (
            <article key={m.t} className={`reveal spotlight rounded-2xl border p-6 sm:p-8 ${i === 0 ? "panel-muted" : "border-border bg-card"}`}>
              <h3 className="title text-[24px] sm:text-[28px]">{m.t}</h3>
              <p className="mt-4 text-muted-foreground">{m.d}</p>
              <div className="mt-6">
                <CheckList items={m.points} />
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-muted-foreground">{h.modelsNote}</p>
      </Section>

      {/* Принципы (перенесены со страницы «Как мы работаем») */}
      <Section id="principles">
        <SectionHead title={d.how.principlesTitle} />
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {d.how.principles.map((p, i) => (
            <li key={p.t} className="reveal relative border-t border-border pt-5">
              <span className="absolute -top-px start-0 h-px w-12 bg-brand" aria-hidden="true" />
              <PrincipleIcon i={i} />
              <h3 className="text-lg font-semibold">{p.t}</h3>
              <p className="mt-2 text-muted-foreground">{p.d}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Процесс */}
      <Section id="process">
        <SectionHead title={h.processTitle} />
        <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
          {h.process.map((s, i) => (
            <li key={s.t} className="reveal relative">
              <div className="flex items-center gap-3">
                <span className="num flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-sm">{i + 1}</span>
                <span className="hidden h-px flex-1 bg-border md:block" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-medium">{s.t}</h3>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Кому подходит */}
      <Section id="fit">
        <SectionHead title={h.fitTitle} />
        <div className="grid gap-5 md:grid-cols-2">
          <div className="reveal rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h3 className="mb-5 text-lg font-semibold">{h.fitYesTitle}</h3>
            <CheckList items={h.fitYes} />
          </div>
          <div className="reveal panel-muted rounded-2xl border p-6 sm:p-8">
            <h3 className="mb-5 text-lg font-semibold">{h.fitNoTitle}</h3>
            <CheckList items={h.fitNo} tone="no" />
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <SectionHead title={h.faqTitle} />
        <div className="mx-auto max-w-[820px]">
          <FaqList items={faqTop} />
        </div>
        <div className="mt-10 text-center">
          <MoreLink href={href(locale, "faq")}>{d.cta.all}</MoreLink>
        </div>
      </Section>

      <CtaBand locale={locale} />
    </Shell>
  );
}
