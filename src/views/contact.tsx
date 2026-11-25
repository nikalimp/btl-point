import { CalendarDays, Mail, MapPin, MessageSquareText } from "lucide-react";
import type { Locale } from "@/content/types";
import { getDict, href } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Section, SectionHead } from "@/components/section";
import { Button } from "@/components/ui/button";
import { PageHero, Shell } from "./shared";

export function ContactView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const c = d.contact;
  const h = d.home;
  const ways = [
    { id: "call", icon: CalendarDays, title: c.callTitle, text: c.callText, href: site.calendly, primary: true },
    { id: "idea", icon: MessageSquareText, title: c.formTitle, text: c.formText, href: site.typeform, primary: false },
  ];
  return (
    <Shell locale={locale} page="contact">
      <PageHero locale={locale} page="contact" h1={c.h1} lead={c.lead} />

      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {ways.map((w) => (
            <article key={w.id} id={w.id} className="reveal spotlight flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
              <w.icon className="size-6 text-muted-foreground" aria-hidden="true" />
              <h2 className="title mt-5 text-[24px] sm:text-[28px]">{w.title}</h2>
              <p className="mt-3 text-muted-foreground">{w.text}</p>
              <div className="mt-auto pt-8">
                <Button asChild size="lg" variant={w.primary ? "default" : "outline"}>
                  <a href={w.href} data-modal={w.id} data-goal={`contact_${w.id}`}>{w.title}</a>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          <a href={href(locale, "privacy")} className="underline underline-offset-2 hover:text-foreground">{c.consent}</a>
        </p>

        <div className="mt-12 grid gap-8 border-t border-border pt-10 sm:grid-cols-2">
          <div className="flex gap-4">
            <Mail className="mt-1 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-semibold">{c.emailTitle}</h2>
              <p className="text-muted-foreground">{c.emailText}</p>
              <a href={`mailto:${site.email}`} data-goal="email_click" className="mt-1 inline-block text-lg underline decoration-border underline-offset-4 hover:decoration-foreground" dir="ltr">{site.email}</a>
            </div>
          </div>
          <div className="flex gap-4">
            <MapPin className="mt-1 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-semibold">{c.officeTitle}</h2>
              <address className="not-italic text-muted-foreground">{c.office}</address>
              <p className="text-muted-foreground">{d.footer.license}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Что будет после заявки — тот же процесс, что на главной */}
      <Section>
        <SectionHead title={h.processTitle} />
        <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
          {h.process.map((s, i) => (
            <li key={s.t} className="reveal">
              <span className="num flex size-9 items-center justify-center rounded-full border border-border text-sm">{i + 1}</span>
              <h3 className="mt-5 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>
    </Shell>
  );
}
