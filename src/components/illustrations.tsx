import type { ServiceKey } from "@/content/types";

/**
 * Монохромные линейные иллюстрации услуг в духе Notion: обводка currentColor, мягкая заливка var(--muted).
 * Чисто декоративные — aria-hidden, текст страницы от них не зависит.
 */
const S = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const soft = { fill: "var(--muted)", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } as const;

const art: Record<ServiceKey, React.ReactNode> = {
  // MVP: кубики собираются в продукт, сверху «сердце» логотипа
  mvp: (
    <>
      <path d="M20 104h120" {...S} />
      <rect x="34" y="72" width="30" height="32" rx="4" {...soft} />
      <rect x="64" y="72" width="30" height="32" rx="4" {...soft} />
      <rect x="94" y="72" width="30" height="32" rx="4" {...soft} />
      <rect x="49" y="40" width="30" height="32" rx="4" {...soft} />
      <rect x="79" y="40" width="30" height="32" rx="4" {...S} strokeDasharray="5 5" />
      <path d="M94 26l-6-6a5 5 0 0 1 7-7l-1 1 1-1a5 5 0 0 1 7 7z" fill="currentColor" />
      <path d="M128 50l8-8M132 62h10M122 40l2-10" {...S} />
    </>
  ),
  // Выход на рынок: воронка и растущая линия
  gtm: (
    <>
      <path d="M22 24h56L60 52v26l-20 10V52z" {...soft} />
      <path d="M30 34h40M40 44h20" {...S} />
      <path d="M86 98l16-18 14 8 24-30" {...S} />
      <path d="M128 58h12v12" {...S} />
      <circle cx="102" cy="80" r="3" fill="currentColor" />
      <circle cx="116" cy="88" r="3" fill="currentColor" />
      <path d="M20 104h120" {...S} />
    </>
  ),
  // ОАЭ: силуэт города, солнце и дюны
  uae: (
    <>
      <circle cx="122" cy="32" r="12" {...soft} />
      <path d="M78 104V30l4-12 4 12v74" {...soft} />
      <path d="M50 104V62h14v42M96 104V54h16v50M30 104V76h12v28M118 104V70h12v34" {...S} />
      <path d="M100 66h8M100 78h8M54 74h6M54 86h6" {...S} />
      <path d="M14 104c16-8 30-8 46 0s30 8 46 0 26-8 40 0" {...S} />
    </>
  ),
  // Telegram Mini App: телефон с чатом и бумажным самолётиком
  tma: (
    <>
      <rect x="44" y="14" width="56" height="94" rx="10" {...soft} />
      <path d="M64 22h16" {...S} />
      <rect x="52" y="34" width="32" height="12" rx="6" fill="var(--background)" stroke="currentColor" strokeWidth="2" />
      <rect x="60" y="52" width="32" height="12" rx="6" fill="currentColor" />
      <rect x="52" y="70" width="40" height="22" rx="5" fill="var(--background)" stroke="currentColor" strokeWidth="2" />
      <path d="M58 86h14" {...S} />
      <path d="M112 40l34-14-12 36-8-12z" {...S} />
      <path d="M126 50l20-24" {...S} />
      <path d="M104 60c4 6 4 14 0 20" {...S} strokeDasharray="3 6" />
    </>
  ),
  // Инвестиции: слайд питч-дека с растущими столбцами
  fundraising: (
    <>
      <rect x="22" y="18" width="104" height="70" rx="6" {...soft} />
      <path d="M74 88v16M58 104h32" {...S} />
      <rect x="38" y="62" width="12" height="16" rx="2" fill="var(--background)" stroke="currentColor" strokeWidth="2" />
      <rect x="58" y="50" width="12" height="28" rx="2" fill="var(--background)" stroke="currentColor" strokeWidth="2" />
      <rect x="78" y="38" width="12" height="40" rx="2" fill="currentColor" />
      <path d="M100 34h16M100 44h12" {...S} />
      <circle cx="136" cy="78" r="12" {...S} />
      <path d="M136 72v12M132 76h6a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h6" {...S} strokeWidth="1.6" />
    </>
  ),
  // Блогеры: аватар, волны эфира и кнопка воспроизведения
  influencers: (
    <>
      <circle cx="60" cy="50" r="22" {...soft} />
      <circle cx="60" cy="44" r="8" {...S} />
      <path d="M46 66c4-8 24-8 28 0" {...S} />
      <path d="M92 36c6 8 6 20 0 28M102 28c10 12 10 32 0 44" {...S} />
      <rect x="22" y="84" width="76" height="20" rx="10" {...S} />
      <path d="M34 90v8l7-4z" fill="currentColor" />
      <path d="M50 94h38" {...S} />
      <path d="M124 82l4 8 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1z" {...soft} />
    </>
  ),
  // Веб-сервис: окно браузера с боковой панелью, карточками и графиком
  webapps: (
    <>
      <rect x="18" y="18" width="124" height="88" rx="8" {...soft} />
      <path d="M18 32h124" {...S} />
      <circle cx="28" cy="25" r="2" fill="currentColor" />
      <circle cx="36" cy="25" r="2" fill="currentColor" />
      <path d="M48 32v74" {...S} />
      <path d="M26 44h14M26 54h14M26 64h10" {...S} />
      <rect x="58" y="42" width="36" height="22" rx="4" fill="var(--background)" stroke="currentColor" strokeWidth="2" />
      <rect x="100" y="42" width="34" height="22" rx="4" fill="currentColor" />
      <path d="M60 96l14-12 12 6 18-16 14 8 14-10" {...S} />
    </>
  ),
  // Сайт: страница с заголовком и разметкой, рядом фигурные скобки и «звёздочка» AI
  websites: (
    <>
      <rect x="26" y="16" width="84" height="92" rx="8" {...soft} />
      <path d="M38 32h44M38 42h56" {...S} strokeWidth="3" />
      <path d="M38 56h56M38 64h48M38 72h52" {...S} />
      <rect x="38" y="82" width="28" height="12" rx="6" fill="currentColor" />
      <path d="M126 44c-6 0-6 4-6 10s-2 8-6 8c4 0 6 2 6 8s0 10 6 10" {...S} />
      <path d="M138 24l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" {...soft} />
    </>
  ),
  // GEO: облако ответа нейросети, внутри — ваш продукт отмечен галочкой, рядом лупа
  geo: (
    <>
      <path d="M22 26h86a8 8 0 0 1 8 8v42a8 8 0 0 1-8 8H52l-16 14V84H22a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8z" {...soft} />
      <path d="M28 42h56M28 52h40" {...S} />
      <rect x="28" y="60" width="62" height="14" rx="7" fill="var(--background)" stroke="currentColor" strokeWidth="2" />
      <path d="M34 67l4 4 7-8" {...S} />
      <path d="M52 67h30" {...S} />
      <circle cx="126" cy="70" r="16" {...S} />
      <path d="M138 82l10 10" {...S} strokeWidth="3" />
      <path d="M120 70h12M126 64v12" {...S} />
    </>
  ),
};

export function ServiceArt({ name, className = "" }: { name: ServiceKey; className?: string }) {
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true" focusable="false">
      {art[name]}
    </svg>
  );
}
