import Link from "next/link";
import type { Locale, PageKey } from "@/content/types";
import { serviceKeys } from "@/content/types";
import { getDict, href } from "@/lib/i18n";
import { site } from "@/lib/site";
import { LogoMark } from "./logo";
import { Container } from "./section";

export function Footer({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const company: PageKey[] = ["cases", "faq", "contact", "privacy"];
  return (
    <footer className="border-t border-border py-14">
      <Container className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Link href={href(locale, "home")} className="logo-link inline-flex items-center gap-2.5" aria-label={d.logoLabel} dir="ltr">
            <LogoMark className="size-8" />
            <span className="font-semibold tracking-[-0.02em]">BuildToLaunch</span>
          </Link>
          <p className="mt-4 text-[15px] text-muted-foreground">{d.footer.about}</p>
        </div>
        <nav aria-label={d.nav.services} className="flex flex-col gap-2.5 text-[15px]">
          <span className="text-sm font-medium">{d.nav.services}</span>
          {serviceKeys.map((k) => (
            <Link key={k} href={href(locale, k)} className="text-muted-foreground hover:text-foreground">
              {d.nav[k]}
            </Link>
          ))}
        </nav>
        <nav aria-label="Footer" className="flex flex-col gap-2.5 text-[15px]">
          <span className="text-sm font-medium">BuildToLaunch</span>
          {company.map((k) => (
            <Link key={k} href={href(locale, k)} className="text-muted-foreground hover:text-foreground">
              {d.nav[k]}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2.5 text-[15px] text-muted-foreground">
          <a href={`mailto:${site.email}`} className="text-foreground hover:underline" dir="ltr">{site.email}</a>
          <span>{d.footer.legal}</span>
          <span>{d.footer.license}</span>
        </div>
      </Container>
      <Container className="mt-12 space-y-2 text-sm text-muted-foreground">
        <p>
          © <span dir="ltr" className="num">{site.since}–{new Date().getFullYear()}</span> {site.legalName}. {d.footer.rights}
        </p>
        {d.footer.metaNote ? <p className="text-xs">{d.footer.metaNote}</p> : null}
      </Container>
    </footer>
  );
}
