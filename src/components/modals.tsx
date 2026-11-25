import { X } from "lucide-react";
import type { Locale } from "@/content/types";
import { getDict, href } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * Попапы с Calendly и Typeform. Открываются кнопками с data-modal="call" | "idea" (скрипт в site-script.tsx).
 * iframe грузится только при первом открытии. Без JavaScript кнопки ведут прямо на Calendly и Typeform.
 */
export function Modals({ locale }: { locale: Locale }) {
  const c = getDict(locale).contact;
  const close = locale === "ru" ? "Закрыть" : locale === "ar" ? "إغلاق" : "Close";
  const domain = new URL(site.url).host;
  const items = [
    { id: "call", title: c.callTitle, text: c.callText, src: `${site.calendly}?embed_domain=${domain}&embed_type=Inline&hide_gdpr_banner=1${locale === "ru" ? "&locale=ru" : ""}`, h: "h-[min(720px,80vh)]" },
    { id: "idea", title: c.formTitle, text: c.formText, src: `${site.typeform}?typeform-embed=embed-widget&disable-auto-focus=true`, h: "h-[min(640px,78vh)]" },
  ];
  return (
    <>
      {items.map((m) => (
        <dialog key={m.id} id={`modal-${m.id}`} className="modal" aria-labelledby={`modal-${m.id}-title`}>
          <div className="modal-box w-[min(920px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
              <div>
                <h2 id={`modal-${m.id}-title`} className="text-lg font-semibold">{m.title}</h2>
                <p className="text-sm text-muted-foreground">{m.text}</p>
              </div>
              <button type="button" data-modal-close aria-label={close} className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground">
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <iframe title={m.title} data-src={m.src} className={`block w-full border-0 bg-background ${m.h}`} allow="camera; microphone; autoplay; encrypted-media; fullscreen" />
            <p className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
              <a href={href(locale, "privacy")} className="underline underline-offset-2 hover:text-foreground">{c.consent}</a>
            </p>
          </div>
        </dialog>
      ))}
    </>
  );
}
