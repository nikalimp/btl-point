import type { Locale } from "@/content/types";
import { getDict } from "@/lib/i18n";
import { faqSchema } from "@/lib/schema";
import { FaqList } from "@/components/faq-list";
import { Section } from "@/components/section";
import { CtaBand, PageHero, Shell } from "./shared";

export function FaqView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const f = d.faq;
  // Вопросы о модели работы со страницы «Как мы работаем» — в группу «Условия»
  const groups = f.groups.map((g, i) => (i === 1 ? { ...g, items: [...g.items, ...d.how.faq] } : g));
  const all = groups.flatMap((g) => g.items);
  return (
    <Shell locale={locale} page="faq" schema={[faqSchema(all)]}>
      <PageHero locale={locale} page="faq" h1={f.h1} lead={f.lead} />
      {groups.map((g) => (
        <Section key={g.t}>
          <div className="mx-auto max-w-[820px]">
            <h2 className="title mb-8 text-center text-[26px] sm:text-[34px]">{g.t}</h2>
            <FaqList items={g.items} />
          </div>
        </Section>
      ))}
      <CtaBand locale={locale} />
    </Shell>
  );
}
