import type { Locale } from "@/content/types";
import { getDict, href } from "@/lib/i18n";

// Уведомление о cookies и метрических программах (152-ФЗ, стандарт §8.2).
// Скрывается кнопкой через localStorage; если хранилище недоступно — просто остаётся видимым.
const script = `(function(){var b=document.getElementById('cookie-banner');try{if(localStorage.getItem('cookie-ok')){b.hidden=true;return}}catch(e){}b.hidden=false;b.querySelector('[data-accept]').addEventListener('click',function(){try{localStorage.setItem('cookie-ok','1')}catch(e){}b.hidden=true})})()`;

export function CookieBanner({ locale }: { locale: Locale }) {
  const c = getDict(locale).cookie;
  return (
    <>
      <div
        id="cookie-banner"
        role="region"
        aria-label="Cookies"
        hidden
        className="fixed inset-x-3 bottom-3 z-30 mx-auto flex max-w-xl flex-col gap-3 rounded-xl border border-border bg-popover p-4 text-sm shadow-xl shadow-black/10 sm:flex-row sm:items-center"
      >
        <p className="flex-1 text-muted-foreground">
          {c.text}{" "}
          <a href={href(locale, "privacy")} className="text-foreground underline underline-offset-4">{c.policy}</a>.
        </p>
        <button type="button" data-accept className="h-9 shrink-0 rounded-lg bg-primary px-4 font-medium text-primary-foreground hover:bg-primary/88">
          {c.accept}
        </button>
      </div>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
