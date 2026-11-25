import { Check } from "lucide-react";
import type { Locale } from "@/content/types";
import { getDict } from "@/lib/i18n";

/**
 * Демо-консоль AI-агентов: строки «печатаются» по очереди, когда блок попадает в экран (scroll-driven CSS).
 * Весь текст есть в HTML; без поддержки анимаций консоль просто видна целиком.
 */
export function AgentConsole({ locale }: { locale: Locale }) {
  const c = getDict(locale).home.console;
  return (
    <figure className="console reveal border-beam relative overflow-hidden rounded-2xl border border-border bg-[#141414] text-[#e9e9e7] shadow-2xl shadow-black/10" dir="ltr">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="size-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="size-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ms-3 text-xs text-white/50">{c.title}</span>
      </div>
      <div className="space-y-2.5 p-5 font-mono text-[13px] leading-relaxed sm:p-6 sm:text-sm">
        <p className="console-line text-white/60" style={{ "--n": 0 } as React.CSSProperties}>
          <span className="text-[var(--console-accent)]">$</span> {c.command}
        </p>
        {c.lines.map((l, i) => (
          <p key={l.agent} className="console-line flex gap-3" style={{ "--n": i + 1 } as React.CSSProperties}>
            <Check className="mt-1 size-3.5 shrink-0 text-[#28c840]" aria-hidden="true" />
            <span className="w-24 shrink-0 text-[var(--console-accent)]">{l.agent}</span>
            <span className="text-white/85" dir="auto">{l.text}</span>
          </p>
        ))}
        <p className="console-line pt-1 font-medium text-white" style={{ "--n": c.lines.length + 1 } as React.CSSProperties} dir="auto">
          ♥ {c.done}
          <span className="console-caret ms-1 inline-block h-4 w-2 translate-y-0.5 bg-white/80" aria-hidden="true" />
        </p>
      </div>
      <figcaption className="border-t border-white/10 px-5 py-3 text-xs text-white/50 sm:px-6" dir="auto">{c.caption}</figcaption>
    </figure>
  );
}
