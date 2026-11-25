import type { Locale } from "@/content/types";
import { getDict } from "@/lib/i18n";

/** Диаграмма запуска на 12 недель (Гант). Анимация — только CSS, весь текст есть в HTML. */
export function LaunchTrack({ locale }: { locale: Locale }) {
  const h = getDict(locale).home;
  const weeks = Array.from({ length: 12 }, (_, i) => i + 1);
  return (
    <figure className="relative rounded-2xl border border-border bg-card p-4 sm:p-6">
      <figcaption className="mb-4 flex items-baseline justify-between gap-4 text-sm text-muted-foreground">
        <span>{h.trackTitle}</span>
        <span className="track-launch inline-flex items-center gap-2 font-medium text-brand">
          <span className="launch-dot relative size-2 rounded-full bg-brand" aria-hidden="true" />
          {h.launch}
        </span>
      </figcaption>

      <div className="grid gap-x-6 sm:grid-cols-[minmax(170px,240px)_1fr]">
        {/* шкала недель */}
        <span className="hidden text-[11px] text-muted-foreground/80 sm:block" aria-hidden="true">
          {h.week}
        </span>
        <div className="grid grid-cols-12 text-[11px] text-muted-foreground/80" aria-hidden="true">
          {weeks.map((w) => (
            <span key={w} className="num border-s border-border ps-1 pb-2 sm:ps-1.5">
              {w}
            </span>
          ))}
        </div>

        <ol className="contents" aria-label={h.trackTitle}>
          {h.phases.map((p, i) => (
            <li key={p.name} className="contents">
              <span className="mt-3 block text-[13px] leading-snug text-muted-foreground sm:mt-0 sm:flex sm:h-11 sm:items-center sm:text-[15px] sm:text-foreground">
                {p.name}
                <span className="sr-only">{` — ${h.week} ${p.from}–${p.to}`}</span>
              </span>
              <span className="weeks-bg relative mt-1.5 block h-3 sm:mt-0 sm:h-11" aria-hidden="true">
                <span
                  className={`track-bar absolute inset-y-0 rounded-md sm:inset-y-1.5 ${
                    p.to === 12 ? "bg-[var(--bar-strong)]" : "bg-[var(--bar)]"
                  }`}
                  style={{ "--from": p.from, "--to": p.to, "--i": i } as React.CSSProperties}
                />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
