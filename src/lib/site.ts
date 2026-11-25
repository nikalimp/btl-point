// Единый источник фактов о компании: отсюда берут данные шапка, подвал, Schema.org и llms.txt.
export const site = {
  name: "BuildToLaunch",
  legalName: "BTL-Point FZCO",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://btl-point.nikalimp.ru",
  email: "admin@btl-point.com",
  since: 2022,
  // Встраиваемые сервисы
  calendly: "https://calendly.com/admin-btl-point/30min",
  typeform: "https://form.typeform.com/to/MHnCR7uH",
  // Аналитика (перенесено со старого сайта на Webflow)
  metrikaId: 101652948,
  // IndexNow: ключ лежит в public/<ключ>.txt, отправка — npm run indexnow после деплоя
  indexNowKey: "c5777b32e485c334af05a052beaf365b",
  gaId: "G-93EXS8W55T",
  verification: {
    google: "FFL2rfEZdY5dhQUhdh1sYz7c9_zSCtptC03dC6H8ZDI",
    yandex: "38eccc48cd3aedda",
  },
  address: {
    street: "Dubai Silicon Oasis",
    city: "Dubai",
    country: "AE",
    license: "22771",
  },
  facebase: "https://facebase.ru",
  markets: ["KZ", "RU", "AE", "GB", "US"],
  // Ссылки на соцсети для sameAs — добавьте, когда появятся профили
  sameAs: [] as string[],
} as const;
