import type { CaseSlug } from "@/content/types";

/**
 * Обложки кейсов в общем стиле иллюстраций: монохром, обводка currentColor, мягкая заливка var(--muted).
 * Сверху по центру — связка «знак BuildToLaunch × название компании». Чисто декоративные — aria-hidden.
 * Чтобы поставить настоящий логотип компании, замените <text> на <image href="/cases/<slug>.svg" …/>.
 */
const S = { fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const soft = { fill: "var(--card)", stroke: "currentColor", strokeWidth: 2.5, strokeLinejoin: "round" } as const;
const bg = { fill: "var(--background)", stroke: "currentColor", strokeWidth: 2.5 } as const;

function Lockup({ name }: { name: string }) {
  // Связка «♥ BuildToLaunch × <компания>», центрируется по оценке ширины текста (Inter 700, 24 px ≈ 13.6 px на символ)
  const cw = 13.6;
  const heart = 30;
  const brandW = "BuildToLaunch".length * cw;
  const nameW = name.length * cw;
  const cross = 12;
  const total = heart + 10 + brandW + 16 + cross + 16 + nameW;
  const x0 = 320 - total / 2;
  const xBrand = x0 + heart + 10;
  const xCross = xBrand + brandW + 16;
  const xName = xCross + cross + 16;
  const font = { fontFamily: "'Inter Variable', sans-serif", letterSpacing: "-0.02em" };
  return (
    <g>
      <g transform={`translate(${x0} 28) scale(0.78)`}>
        <path d="M20 7.00276C15.8823 2.99908 9.20606 2.99908 5.08831 7.00276C0.970563 11.0064 0.970563 17.4977 5.08831 21.5014L20 7.00276Z" fill="var(--brand)" />
        <path fillRule="evenodd" d="M34.9117 21.5014C39.0294 17.4977 39.0294 11.0064 34.9117 7.00276C30.7939 2.99908 24.1177 2.99908 20 7.00276L5.08831 21.5014L20 36L34.9117 21.5014Z" fill="currentColor" />
      </g>
      <text x={xBrand} y="50" fontSize="24" fontWeight="700" fill="currentColor" style={font}>BuildToLaunch</text>
      <path d={`M${xCross} 37l${cross} ${cross}M${xCross + cross} 37l-${cross} ${cross}`} {...S} strokeWidth="2" opacity="0.5" />
      <text x={xName} y="50" fontSize="24" fontWeight="700" fill="currentColor" style={font}>{name}</text>
    </g>
  );
}

const scenes: Record<CaseSlug, React.ReactNode> = {
  // facebase: телефон с лентой блогера, плитки кампаний и монеты-выплаты
  facebase: (
    <>
      <rect x="250" y="98" width="140" height="250" rx="22" {...soft} />
      <path d="M300 112h40" {...S} />
      <circle cx="282" cy="146" r="14" {...bg} />
      <path d="M304 140h56M304 152h36" {...S} />
      <rect x="268" y="172" width="104" height="72" rx="10" {...bg} />
      <path d="M312 196v24l20-12z" fill="var(--brand)" />
      <path d="M268 262h80M268 276h56" {...S} />
      <rect x="268" y="292" width="104" height="30" rx="15" fill="var(--brand)" />
      {/* карточки кампаний слева */}
      <rect x="96" y="150" width="122" height="64" rx="12" {...bg} />
      <circle cx="122" cy="182" r="12" {...soft} />
      <path d="M144 172h56M144 186h40M144 198h28" {...S} />
      <rect x="120" y="232" width="98" height="52" rx="12" {...soft} />
      <path d="M138 252l8 8 14-16" {...S} />
      <path d="M172 252h30M172 264h20" {...S} />
      {/* выплаты справа */}
      <ellipse cx="488" cy="300" rx="44" ry="12" {...soft} />
      <path d="M444 300v-18M532 300v-18" {...S} />
      <ellipse cx="488" cy="282" rx="44" ry="12" {...bg} />
      <ellipse cx="488" cy="264" rx="44" ry="12" {...soft} />
      <path d="M444 264v18M532 264v18" {...S} />
      <path d="M432 150l20 20 36-44" {...S} stroke="var(--brand)" />
      <path d="M470 196c22-10 50-8 72 6" {...S} strokeDasharray="4 8" />
      <path d="M530 194l12 8-14 4" {...S} />
    </>
  ),
  // Fox River: силуэт Дубая, дом с ключом и календарь проживания
  "fox-river": (
    <>
      <circle cx="476" cy="128" r="26" fill="var(--brand)" />
      <path d="M318 336V132l8-26 8 26v204" {...soft} />
      <path d="M262 336V210h34v126M352 336V182h38v154M214 336V248h30v88M404 336V230h30v106" {...S} />
      <path d="M272 230h14M272 254h14M272 278h14M362 204h18M362 230h18M362 256h18" {...S} />
      <path d="M150 336c40-16 84-16 124 0s84 16 124 0 80-16 120 0" {...S} />
      {/* ключ */}
      <circle cx="146" cy="168" r="22" {...bg} />
      <circle cx="146" cy="168" r="8" {...S} />
      <path d="M166 178l44 22M196 193l-6 12M208 199l-6 12" {...S} />
      {/* календарь с отмеченным месяцем */}
      <rect x="452" y="200" width="104" height="96" rx="12" {...bg} />
      <path d="M452 224h104M474 192v16M534 192v16" {...S} />
      <path d="M468 242h72M468 258h72M468 274h40" {...S} strokeWidth="6" strokeOpacity="0.35" />
      <path d="M464 242h80" {...S} stroke="var(--brand)" />
    </>
  ),
};

export function CaseCover({ slug, name, className = "" }: { slug: CaseSlug; name: string; className?: string }) {
  return (
    <svg viewBox="0 0 640 400" className={className} aria-hidden="true" focusable="false" direction="ltr">
      <rect x="0" y="0" width="640" height="400" fill="var(--muted)" />
      <g opacity="0.5">
        {Array.from({ length: 15 }, (_, i) => (
          <path key={i} d={`M${(i + 1) * 40} 0v400`} stroke="var(--border)" strokeWidth="1" />
        ))}
      </g>
      <g className="text-foreground">
        <Lockup name={name} />
        {scenes[slug]}
      </g>
    </svg>
  );
}
