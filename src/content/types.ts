export type Locale = "en" | "ru" | "ar";
export const locales: Locale[] = ["en", "ru", "ar"];
export const defaultLocale: Locale = "en";

export type ServiceKey = "mvp" | "gtm" | "uae" | "fundraising" | "tma" | "webapps" | "websites" | "geo" | "influencers";
/** Порядок в меню «Услуги»: сначала венчурные треки, затем продукт и рост */
export const serviceKeys: ServiceKey[] = ["mvp", "gtm", "uae", "fundraising", "tma", "webapps", "websites", "geo", "influencers"];
export type PageKey = "home" | ServiceKey | "cases" | "how" | "faq" | "contact" | "privacy";
export type CaseSlug = "facebase" | "fox-river";
export const caseSlugs: CaseSlug[] = ["facebase", "fox-river"];

export type CaseStudy = {
  slug: CaseSlug;
  name: string;
  url: string;
  meta: { title: string; description: string };
  tagline: string;
  industry: string;
  market: string;
  h1: string;
  lead: string;
  aboutTitle: string;
  about: { t: string; p: string }[];
  featuresTitle: string;
  features: Item[];
  factsTitle: string;
  facts: { k: string; v: string }[];
  factsNote: string;
  /** Что сделала команда BuildToLaunch — только подтверждённые факты; нет фактов — блок не выводится */
  roleTitle?: string;
  role?: Item[];
  services: ServiceKey[];
};

export type QA = { q: string; a: string };
export type Item = { t: string; d: string };
export type Phase = { name: string; from: number; to: number };

export type TrackPage = {
  /** Короткое описание для меню «Услуги» и карточек */
  navDesc: string;
  h1: string;
  lead: string;
  duration: string;
  result: string;
  forWhom: string[];
  stepsTitle: string;
  steps: { w: string; t: string; d: string }[];
  deliverablesTitle: string;
  deliverables: Item[];
  aiTitle: string;
  ai: string[];
  faq: QA[];
};

export type Dict = {
  locale: Locale;
  langName: string;
  ogLocale: string;
  meta: Record<PageKey, { title: string; description: string }>;
  nav: Record<PageKey, string> & { services: string; menu: string; language: string };
  cta: { contact: string; call: string; idea: string; email: string; all: string; more: string };
  logoLabel: string;

  home: {
    h1: string;
    lead: string;
    trackTitle: string;
    week: string;
    launch: string;
    phases: Phase[];

    answerTitle: string;
    answer: string;
    facts: { k: string; v: string }[];

    tracksTitle: string;
    tracksLead: string;
    tracks: { key: "mvp" | "gtm"; name: string; duration: string; who: string; result: string; points: string[] }[];

    aiTitle: string;
    aiLead: string;
    aiPractices: Item[];
    /** Демо-консоль AI-агентов в блоке AI-native */
    console: { title: string; caption: string; command: string; lines: { agent: string; text: string }[]; done: string };
    compareTitle: string;
    compareCols: [string, string, string];
    compareRows: [string, string, string][];
    compareNote: string;

    servicesTitle: string;
    servicesLead: string;
    services: { t: string; items: string[] }[];

    modelsTitle: string;
    modelsLead: string;
    models: { t: string; d: string; points: string[] }[];
    modelsNote: string;

    processTitle: string;
    process: Item[];

    fitTitle: string;
    fitYesTitle: string;
    fitYes: string[];
    fitNoTitle: string;
    fitNo: string[];

    faqTitle: string;
    moreTitle: string;
    moreLead: string;
    relatedTitle: string;

    ctaTitle: string;
    ctaLead: string;
  };

  mvp: TrackPage;
  gtm: TrackPage;
  uae: TrackPage;
  tma: TrackPage;
  fundraising: TrackPage;
  influencers: TrackPage;
  webapps: TrackPage;
  websites: TrackPage;
  geo: TrackPage;

  cases: {
    h1: string;
    lead: string;
    homeTitle: string;
    homeLead: string;
    all: string;
    visit: string;
    industryLabel: string;
    marketLabel: string;
    items: CaseStudy[];
  };

  how: {
    h1: string;
    lead: string;
    principlesTitle: string;
    principles: Item[];
    stackTitle: string;
    stack: { t: string; items: string[] }[];
    faq: QA[];
  };

  faq: { h1: string; lead: string; groups: { t: string; items: QA[] }[] };

  contact: {
    h1: string;
    lead: string;
    callTitle: string;
    callText: string;
    formTitle: string;
    formText: string;
    emailTitle: string;
    emailText: string;
    officeTitle: string;
    office: string;
    loading: string;
    /** Строка о согласии под формами и в попапах */
    consent: string;
  };

  privacy: { h1: string; lead: string; updated: string; sections: { h: string; p?: string; items?: string[] }[] };
  cookie: { text: string; policy: string; accept: string };

  footer: { about: string; legal: string; license: string; rights: string; privacy: string; metaNote?: string };
  notFound: { title: string; text: string; back: string };
};

export type ServicePages = Record<"uae" | "tma" | "fundraising" | "influencers" | "webapps" | "websites" | "geo", TrackPage>;
