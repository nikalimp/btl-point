import "@fontsource-variable/inter/index.css";
import "./globals.css";
import type { Metadata } from "next";
import { LogoMark } from "@/components/logo";

export const metadata: Metadata = { title: "404 — BuildToLaunch", robots: { index: false } };

// Общая страница 404 на трёх языках (одна для всего сайта — статический хостинг отдаёт 404.html)
export default function GlobalNotFound() {
  const rows = [
    { l: "en", t: "Page not found", b: "Go to the home page", h: "/" },
    { l: "ru", t: "Страница не найдена", b: "На главную", h: "/ru/" },
    { l: "ar", t: "الصفحة غير موجودة", b: "العودة إلى الرئيسية", h: "/ar/" },
  ];
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center px-4">
        <main className="w-full max-w-md text-center">
          <a href="/" className="logo-link mx-auto inline-flex" aria-label="BuildToLaunch">
            <LogoMark className="size-14" />
          </a>
          <p className="display num mt-6 text-[96px] text-foreground">404</p>
          <ul className="mt-6 space-y-4">
            {rows.map((r) => (
              <li key={r.l} lang={r.l} dir={r.l === "ar" ? "rtl" : "ltr"}>
                <p className="text-lg">{r.t}</p>
                <a href={r.h} className="text-muted-foreground underline underline-offset-4 hover:text-foreground">{r.b}</a>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
