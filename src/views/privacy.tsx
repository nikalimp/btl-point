import type { Locale } from "@/content/types";
import { getDict } from "@/lib/i18n";
import { Section } from "@/components/section";
import { PageHero, Shell } from "./shared";

export function PrivacyView({ locale }: { locale: Locale }) {
  const p = getDict(locale).privacy;
  return (
    <Shell locale={locale} page="privacy">
      <PageHero locale={locale} page="privacy" h1={p.h1} lead={p.lead}>
        <p className="mt-4 text-sm text-muted-foreground">{p.updated}</p>
      </PageHero>
      <Section>
        <div className="max-w-[72ch] space-y-10">
          {p.sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-xl font-semibold">{s.h}</h2>
              {s.items ? (
                <ul className="mt-3 list-disc space-y-1.5 ps-5 text-muted-foreground marker:text-foreground/40">
                  {s.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              ) : null}
              {s.p ? <p className="mt-3 text-muted-foreground">{s.p}</p> : null}
            </section>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
