import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/readex-pro/index.css";
import "@/app/globals.css";
import type { Locale } from "@/content/types";
import { dir } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Analytics } from "./analytics";
import { ThemeScript, UiScript } from "./site-script";

export function RootHtml({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} dir={dir(locale)} suppressHydrationWarning>
      <head>
        <ThemeScript />
        <Analytics />
      </head>
      <body className="flex min-h-screen flex-col">
        {children}
        <UiScript metrikaId={site.metrikaId} />
      </body>
    </html>
  );
}
