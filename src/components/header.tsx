import Link from "next/link";
import { ChevronDown, Globe, Menu, Moon, Sun } from "lucide-react";
import type { Locale, PageKey } from "@/content/types";
import { locales, serviceKeys } from "@/content/types";
import { ServiceArt } from "./illustrations";
import { dicts, getDict, href } from "@/lib/i18n";
import { Logo } from "./logo";
import { Container } from "./section";
import { Button } from "./ui/button";

const navKeys: PageKey[] = ["cases", "faq"];

const themeLabel: Record<Locale, string> = { en: "Toggle theme", ru: "Сменить тему", ar: "تبديل المظهر" };

function LangSwitch({ locale, page }: { locale: Locale; page: PageKey }) {
  const d = getDict(locale);
  return (
    <details className="dropdown relative">
      <summary
        aria-label={d.nav.language}
        className="flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      >
        <Globe className="size-4" aria-hidden="true" />
        <span className="uppercase">{locale}</span>
        <ChevronDown className="size-3.5" aria-hidden="true" />
      </summary>
      <ul className="absolute end-0 top-11 z-50 min-w-40 rounded-xl border border-border bg-popover p-1.5 shadow-xl shadow-black/10">
        {locales.map((l) => (
          <li key={l}>
            <a
              href={href(l, page)}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "true" : undefined}
              className="flex items-center justify-between gap-4 rounded-lg px-3 py-2 text-sm hover:bg-accent aria-[current]:font-medium"
            >
              {dicts[l].langName}
              <span className="text-xs uppercase text-muted-foreground">{l}</span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

function ServicesMenu({ locale, page }: { locale: Locale; page: PageKey }) {
  const d = getDict(locale);
  const active = (serviceKeys as PageKey[]).includes(page);
  return (
    <details className="dropdown">
      <summary
        aria-current={active ? "page" : undefined}
        className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-[15px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground"
      >
        {d.nav.services}
        <ChevronDown className="size-3.5" aria-hidden="true" />
      </summary>
      <div className="absolute left-1/2 top-[60px] z-50 w-[920px] max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-2xl border border-border bg-popover p-2 shadow-xl shadow-black/10">
        <ul className="grid grid-cols-3 gap-1">
          {serviceKeys.map((k) => (
            <li key={k}>
              <Link
                href={href(locale, k)}
                aria-current={k === page ? "page" : undefined}
                className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-accent aria-[current=page]:bg-accent"
              >
                <span className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <ServiceArt name={k} className="h-11 w-14 text-foreground" />
                </span>
                <span>
                  <span className="block text-[15px] font-medium text-foreground">{d.nav[k]}</span>
                  <span className="block text-[13px] leading-snug text-muted-foreground">{d[k].navDesc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

function ThemeToggle({ locale }: { locale: Locale }) {
  return (
    <button
      type="button"
      data-theme-toggle
      aria-label={themeLabel[locale]}
      className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
    >
      <Sun className="theme-icon size-[18px] dark:hidden" aria-hidden="true" />
      <Moon className="theme-icon hidden size-[18px] dark:block" aria-hidden="true" />
    </button>
  );
}

export function Header({ locale, page }: { locale: Locale; page: PageKey }) {
  const d = getDict(locale);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
      <span className="scroll-progress" aria-hidden="true" />
      <Container className="grid h-16 grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex">
          <Logo href={href(locale, "home")} label={d.logoLabel} />
        </div>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          <ServicesMenu locale={locale} page={page} />
          {navKeys.map((k) => (
            <Link
              key={k}
              href={href(locale, k)}
              aria-current={k === page ? "page" : undefined}
              className="rounded-lg px-3 py-1.5 text-[15px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:font-medium"
            >
              {d.nav[k]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-1">
          <LangSwitch locale={locale} page={page} />
          <ThemeToggle locale={locale} />
          <Button asChild size="sm" className="ms-1 hidden sm:inline-flex">
            <Link href={href(locale, "contact")} data-goal="header_contact">{d.cta.contact}</Link>
          </Button>
          <details className="dropdown lg:hidden">
            <summary aria-label={d.nav.menu} className="flex size-9 items-center justify-center rounded-lg hover:bg-accent">
              <Menu className="size-5" aria-hidden="true" />
            </summary>
            <div className="absolute inset-x-0 top-16 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-border bg-background px-4 pb-6 pt-2 shadow-xl shadow-black/10">
              <nav aria-label={d.nav.menu} className="flex flex-col">
                <p className="pb-1 pt-3 text-sm text-muted-foreground">{d.nav.services}</p>
                {serviceKeys.map((k) => (
                  <Link key={k} href={href(locale, k)} className="py-2 text-[17px]">
                    {d.nav[k]}
                  </Link>
                ))}
                <span className="mt-2 border-b border-border" />
                {navKeys.map((k) => (
                  <Link key={k} href={href(locale, k)} className="border-b border-border py-3.5 text-lg">
                    {d.nav[k]}
                  </Link>
                ))}
              </nav>
              <Button asChild size="lg" className="mt-5 w-full">
                <Link href={href(locale, "contact")} data-goal="menu_contact">{d.cta.contact}</Link>
              </Button>
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
