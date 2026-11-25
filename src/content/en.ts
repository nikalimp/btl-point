import type { Dict } from "./types";
import { enServices } from "./en-services";
import { enCases } from "./cases-en";

export const en: Dict = {
  locale: "en",
  langName: "English",
  ogLocale: "en_US",
  logoLabel: "BuildToLaunch — home",
  meta: {
    home: { title: "BuildToLaunch — AI-native venture builder in Dubai", description: "AI-native venture builder in Dubai for Russian-speaking founders. MVP in 6–10 weeks, go-to-market, AI and fundraising. For equity or a fixed fee." },
    mvp: { title: "AI-native MVP development in 6–10 weeks", description: "From idea to a working MVP with real users in 6–10 weeks: research, AI prototype, design, development and beta by an AI-native team in Dubai." },
    gtm: { title: "Go-to-market for startups in 4–8 weeks", description: "Positioning, sales funnel, ads, influencer campaigns, AI creatives and an investor pack for startups with a working product. 4–8 weeks." },
    uae: { title: "Launch your startup in the UAE", description: "Bring your product to the UAE in 4–8 weeks: market check, English and Arabic localization, channel tests and an expansion plan from a Dubai team." },
    tma: { title: "Telegram Mini App development in 4–8 weeks", description: "A Telegram Mini App with a bot, payments, analytics and an admin panel in 4–8 weeks. Prototype in the first week. AI-native team in Dubai." },
    fundraising: { title: "Startup fundraising preparation", description: "Pitch deck, financial model, data room and investor list for a pre-seed or seed round in 2–4 weeks. AI research, every number checked." },
    influencers: { title: "Influencer marketing for startups", description: "Influencer campaigns for startups via facebase: blogger selection, briefs, AI creatives and tracking of every placement. 2–6 weeks." },
    webapps: { title: "Web apps, admin panels and dashboards", description: "Personal accounts, onboarding, payments, admin panels and management dashboards on Next.js in 4–10 weeks, with AI features built in. AI-native team in Dubai." },
    websites: { title: "AI-ready websites for startups", description: "Landing pages in 1–2 weeks and corporate sites in 3–6 weeks on Next.js with Schema.org, llms.txt and several languages. Visible to search and AI." },
    geo: { title: "GEO and SEO: visibility in AI answers", description: "Get recommended by ChatGPT, Perplexity, Gemini and Alice: a GEO audit in 3–5 days, a 90-day plan and monthly work on content, markup and mentions." },
    cases: { title: "Cases: BuildToLaunch portfolio", description: "Companies from the BuildToLaunch portfolio: facebase, an influencer marketing service, and Fox River, a holiday home operator in Dubai." },
    how: { title: "How we work: equity or fixed fee", description: "Two engagement models — equity partnership or fixed fee — weekly sprints with demos, AI agents at every step and the stack we build on." },
    faq: { title: "FAQ: venture builder, MVP, pricing", description: "Answers about BuildToLaunch: what a venture builder is, MVP cost and timeline, when we take equity, who owns the code and how to start." },
    contact: { title: "Contact BuildToLaunch: book a call", description: "Book a free 30-minute call or pitch your startup idea. BTL-Point FZCO, Dubai Silicon Oasis, UAE. Email: admin@btl-point.com." },
    privacy: { title: "Privacy policy", description: "How BTL-Point FZCO collects, uses and protects personal data of btl-point.com visitors: forms, cookies, analytics and your rights." },
  },
  nav: {"home": "Home", "services": "Services", "mvp": "MVP development", "gtm": "Go-to-market", "uae": "Launch in the UAE", "tma": "Telegram Mini App", "fundraising": "Fundraising", "influencers": "Influencer marketing", "how": "How we work", "faq": "FAQ", "contact": "Contact", "privacy": "Privacy policy", "menu": "Menu", "language": "Language", "webapps": "Web apps and dashboards", "websites": "AI-ready websites", "geo": "GEO and SEO", "cases": "Cases"},
  cta: {
    contact: "Contact us",
    call: "Book a call",
    idea: "Pitch your idea",
    email: "Write to us",
    all: "All questions",
    more: "Learn more",
  },

  home: {
    h1: "From idea to launch in 12 weeks",
    lead:
      "BuildToLaunch is an AI-native venture builder in Dubai. We take Russian-speaking founders from an idea or MVP to first revenue: product, AI, marketing and fundraising — for equity or a fixed fee.",
    trackTitle: "A typical 12-week launch",
    week: "Week",
    launch: "Launch",
    phases: [
      { name: "Discovery and unit economics", from: 1, to: 2 },
      { name: "AI prototype and brand", from: 2, to: 3 },
      { name: "MVP build", from: 3, to: 8 },
      { name: "Beta with real users", from: 7, to: 9 },
      { name: "Go-to-market", from: 8, to: 12 },
      { name: "Investor pack", from: 10, to: 12 },
    ],

    answerTitle: "What is BuildToLaunch?",
    answer:
      "BuildToLaunch (legal entity BTL-Point FZCO) is a venture builder registered in Dubai Silicon Oasis, UAE. Since 2022 the team has helped founders turn ideas into products and bring them to market. We work as a co-founding team: strategy, design, development, AI features, marketing and investor preparation in one place. Every stage runs on AI agents and AI tools, so a small senior team ships in weeks what agencies ship in months.",
    facts: [
      { k: "Who we work with", v: "Russian-speaking founders at MVP and go-to-market stage" },
      { k: "Where", v: "Dubai, UAE — remote with founders worldwide" },
      { k: "Typical timeline", v: "MVP in 6–10 weeks, go-to-market in 4–8 weeks" },
      { k: "Engagement", v: "Equity partnership or fixed fee" },
      { k: "Languages", v: "Russian, English" },
    ],


    tracksTitle: "Two ways in",
    tracksLead: "Start where you are now. Founders with an idea begin with the MVP track; founders with a working product go straight to market.",
    tracks: [
      {
        key: "mvp",
        name: "MVP track",
        duration: "6–10 weeks",
        who: "You have an idea, a validated problem or a prototype",
        result: "A working product with first users and analytics",
        points: [
          "Market research and unit economics",
          "Clickable AI prototype in the first week",
          "Brand, UX/UI and design system",
          "Web app, mobile app or Telegram Mini App",
          "Payments, CRM and analytics",
          "Closed beta with real users",
        ],
      },
      {
        key: "gtm",
        name: "Go-to-market track",
        duration: "4–8 weeks",
        who: "You have a product but growth is slow or unpredictable",
        result: "A repeatable acquisition channel and an investor pack",
        points: [
          "Positioning and offer for each segment",
          "Landing pages and sales funnel",
          "Paid ads: Google, Yandex, Meta, VK",
          "Influencer campaigns powered by facebase",
          "Visibility in ChatGPT and Perplexity answers",
          "Pitch deck, financial model and investor outreach",
        ],
      },
    ],

    aiTitle: "AI-native by default",
    aiLead:
      "AI is not a feature we add at the end. It is how we work at every step, and it is built into the products we ship.",
    aiPractices: [
      { t: "AI research agents", d: "Market, competitor and customer research in 48 hours instead of three weeks. We validate demand before writing code." },
      { t: "AI-assisted engineering", d: "Coding agents write and test code under senior engineers' review. One engineer ships what used to take a team of four." },
      { t: "Generative design", d: "Prototypes, brand concepts and UI variants in days. You see and test the product in the first week." },
      { t: "AI inside your product", d: "LLM assistants, agents, search over your data and automation of manual operations — where they create value for users." },
      { t: "AI-driven growth", d: "Dozens of ad creatives a week, automated A/B tests and analytics that show which channel pays back." },
      { t: "Visible to AI search", d: "We structure your site and content so that ChatGPT, Perplexity and Gemini can find and recommend your product." },
    ],
    console: {"title": "Example sprint", "caption": "How AI agents split the work in a typical first week. Senior engineers review every step.", "command": "btl run --startup \"your idea\" --week 1", "lines": [{"agent": "research", "text": "market, competitors and prices mapped"}, {"agent": "interviews", "text": "10 customer interviews summarised"}, {"agent": "design", "text": "clickable prototype of key screens"}, {"agent": "code", "text": "MVP skeleton deployed, tests passing"}, {"agent": "growth", "text": "50 ad creatives drafted for tests"}], "done": "week 1 done — ready for user tests"},
    compareTitle: "AI-native team vs classic agency",
    compareCols: ["", "Classic agency", "BuildToLaunch"],
    compareRows: [
      ["Clickable prototype", "3–4 weeks", "3–5 days"],
      ["MVP in users' hands", "4–6 months", "6–10 weeks"],
      ["Core team", "6–10 people", "2–4 people + AI agents"],
      ["Market research", "2–3 weeks", "48 hours"],
      ["Ad creatives tested per week", "5–10", "50+"],
      ["Visibility in AI answers", "Not covered", "Built in from day one"],
    ],
    compareNote: "Typical figures from our projects. The exact timeline depends on scope and is fixed after the first call.",

    servicesTitle: "Everything a startup needs to launch",
    servicesLead: "One team covers the full path, so nothing gets lost between contractors.",
    services: [
      {
        t: "Strategy",
        items: ["Market and competitor research", "Unit economics and financial model", "Business plan and product roadmap", "Roles and shares between co-founders"],
      },
      {
        t: "Product and AI",
        items: ["Brand identity and positioning", "UX/UI design and design system", "Web and mobile apps, Telegram Mini Apps", "AI agents, LLM features and automation", "Websites on Next.js, Webflow or Tilda", "Payments, CRM and referral programs"],
      },
      {
        t: "Growth",
        items: ["Sales funnel and landing pages", "Paid ads: Google, Yandex, Meta, VK", "Influencer campaigns with facebase", "SMM, PR and email automation", "GEO and SEO: visibility in AI answers and search", "Analytics and conversion optimization"],
      },
      {
        t: "Fundraising",
        items: ["Pitch deck and investor narrative", "Financial model for investors", "Investor outreach and intros", "Plan for expansion to the UAE and new markets"],
      },
    ],

    modelsTitle: "Two engagement models",
    modelsLead: "Choose the model that fits your stage and budget. We can also combine them.",
    models: [
      {
        t: "Equity partnership",
        d: "We join as a co-founding team and take a share in the company. You pay less cash and get a partner who is motivated by the result.",
        points: ["Share depends on scope and stage", "Can be combined with a reduced fee", "Long-term work after launch"],
      },
      {
        t: "Fixed fee",
        d: "You pay for an agreed scope and keep 100% of the company. Clear deliverables, deadlines and weekly demos.",
        points: ["Price and timeline fixed before start", "Payment by stages", "All code, design and accounts belong to you"],
      },
    ],
    modelsNote: "Price and timeline are always calculated individually after a free 30-minute call.",

    processTitle: "How a project starts",
    process: [
      { t: "Call", d: "30 minutes: your idea, stage, goals and constraints. Free and without obligations." },
      { t: "Diagnostic", d: "We study the market and the product and come back with a plan, timeline, budget and engagement model." },
      { t: "Sprints", d: "Weekly sprints with a demo every Friday. You see progress and influence decisions." },
      { t: "Launch and growth", d: "Release, first users, analytics and a growth plan. Under the equity model we stay with you after launch." },
    ],

    fitTitle: "Is it a fit?",
    fitYesTitle: "We are a good fit if you",
    fitYes: [
      "are a Russian-speaking founder anywhere in the world",
      "have an idea with a clear problem, a prototype or a working MVP",
      "want to launch in weeks, not in a year",
      "are ready to spend time on the product yourself",
      "think about the UAE, CIS or global markets",
    ],
    fitNoTitle: "We are not a fit if you",
    fitNo: [
      "need outsourced development without product decisions",
      "want guaranteed investment — no one can promise that",
      "are not ready to talk to users",
    ],

    faqTitle: "Frequently asked questions",

    moreTitle: "More ways we help",
    moreLead: "Focused services you can take on their own or combine with the MVP and go-to-market tracks.",
    relatedTitle: "Related services",

    ctaTitle: "Tell us about your startup",
    ctaLead: "Book a free 30-minute call. We will discuss your idea and stage and suggest the fastest path to launch.",
  },

  mvp: {
    navDesc: "From idea to a working product in 6–10 weeks",
    h1: "AI-native MVP in 6–10 weeks",
    lead:
      "The MVP track takes a founder from an idea to a working product with real users in 6–10 weeks. We research the market, calculate unit economics, build an AI prototype in the first week, then design, develop and launch the MVP with analytics. The team uses AI agents at every step, so the scope of a 4–6 month agency project fits into two months.",
    duration: "6–10 weeks",
    result: "A working product, first users, analytics and a growth plan",
    forWhom: [
      "Founders with an idea and a clear customer problem",
      "Experts and entrepreneurs moving offline business online",
      "Teams with a prototype that needs to become a product",
      "Founders who want an AI product: assistant, agent or automation",
    ],
    stepsTitle: "What happens week by week",
    steps: [
      { w: "Week 1", t: "Discovery", d: "AI-assisted market and competitor research, customer interviews, unit economics and a roadmap." },
      { w: "Week 1–2", t: "AI prototype", d: "Clickable prototype of key screens. We test it with 5–10 potential users before development." },
      { w: "Week 2–3", t: "Brand and design", d: "Name check, visual identity, UX/UI and a design system ready for development." },
      { w: "Week 3–8", t: "Development", d: "Web app, mobile app or Telegram Mini App. Payments, CRM, AI features and admin panel. Demo every week." },
      { w: "Week 7–9", t: "Beta", d: "Closed beta with real users, bug fixing, analytics and the first product metrics." },
      { w: "Week 9–10", t: "Launch", d: "Public release, landing page and a go-to-market plan for the next stage." },
    ],
    deliverablesTitle: "What you get",
    deliverables: [
      { t: "Research and economics", d: "Market sizing, competitor map, unit economics and a financial model." },
      { t: "Brand", d: "Logo, colors, typography and a short brand guide." },
      { t: "Product", d: "Working MVP with source code, documentation and deployed infrastructure." },
      { t: "AI features", d: "LLM assistant, agents or automation where they solve a user problem." },
      { t: "Analytics", d: "Events, funnels and a dashboard with key metrics from day one." },
      { t: "Next steps", d: "Roadmap for the next version and a go-to-market plan." },
    ],
    aiTitle: "Where AI speeds up the MVP",
    ai: [
      "Research agents collect and summarise market data in 48 hours",
      "Generative tools produce prototypes and UI variants in days",
      "Coding agents write and test code under engineers' review",
      "Automated tests and code review catch bugs before release",
    ],
    faq: [
      { q: "How much does an MVP cost?", a: "The price depends on the scope: platform, number of user roles, integrations and AI features. We calculate it individually after a free call and a short diagnostic. Under the equity model, part of the cost is replaced by a share in the company." },
      { q: "What platforms do you build MVPs on?", a: "Web apps, mobile apps for iOS and Android, Telegram Mini Apps and websites on Next.js, Webflow or Tilda. We choose the platform that reaches your users fastest." },
      { q: "Can you add AI features to my product?", a: "Yes. We build LLM assistants, AI agents, search over your data and automation of manual operations. We use models from OpenAI, Anthropic and open-source models, depending on the task and budget." },
      { q: "Who owns the code?", a: "All code, design files and accounts are transferred to your company." },
    ],
  },

  gtm: {
    navDesc: "First paying users and a repeatable channel",
    h1: "Go-to-market: first paying users in 4–8 weeks",
    lead:
      "The go-to-market track is for founders who already have a product but no predictable growth. In 4–8 weeks we find positioning that sells, build a sales funnel, test paid and influencer channels with AI-generated creatives and leave you with a repeatable acquisition channel, clear analytics and an investor pack.",
    duration: "4–8 weeks",
    result: "A working acquisition channel, unit economics on real data and an investor pack",
    forWhom: [
      "Startups with a launched product and first users",
      "Products that grow only through the founder's network",
      "Teams entering the UAE, CIS or global markets",
      "Founders preparing for a funding round",
    ],
    stepsTitle: "What happens week by week",
    steps: [
      { w: "Week 1", t: "Audit", d: "Product, funnel and analytics audit. Customer interviews and competitor messaging review." },
      { w: "Week 1–2", t: "Positioning", d: "Segments, value proposition and an offer for each segment. New landing pages." },
      { w: "Week 2–5", t: "Channel tests", d: "Paid ads, influencer campaigns via facebase, SMM and PR. 50+ AI-generated creatives a week." },
      { w: "Week 3–6", t: "Funnel and retention", d: "Email and messenger automation, onboarding improvements and referral mechanics." },
      { w: "Week 5–8", t: "Scale", d: "Budget goes to channels that pay back. Customer acquisition cost and LTV on real data." },
      { w: "Week 6–8", t: "Investor pack", d: "Pitch deck, financial model, data room and investor outreach." },
    ],
    deliverablesTitle: "What you get",
    deliverables: [
      { t: "Positioning", d: "Segments, messaging and offers tested on real traffic." },
      { t: "Sales funnel", d: "Landing pages, lead capture, CRM and automated follow-ups." },
      { t: "Channels", d: "Tested ad and influencer channels with known acquisition cost." },
      { t: "AI visibility", d: "Site and content prepared so that ChatGPT and Perplexity recommend your product." },
      { t: "Analytics", d: "Dashboard with acquisition cost, conversion, retention and LTV." },
      { t: "Investor pack", d: "Pitch deck, financial model and a list of relevant investors." },
    ],
    aiTitle: "Where AI speeds up growth",
    ai: [
      "Generative tools produce dozens of ad creatives a week",
      "AI agents analyse campaigns and reallocate budget",
      "GEO makes the product visible in answers of AI assistants",
      "LLM-based assistants handle first-line sales and support",
    ],
    faq: [
      { q: "What budget do I need for ads?", a: "It depends on the market and the product price. We plan the test budget during the diagnostic so that every channel gets enough data for a decision." },
      { q: "How do influencer campaigns work?", a: "We launch campaigns with bloggers through facebase, a platform for influencer marketing. It selects bloggers by audience and tracks results of every placement." },
      { q: "Do you help with fundraising?", a: "Yes. We prepare the pitch deck, financial model and data room, help with the investor narrative and introduce founders to investors where there is a fit. No one can guarantee investment, but we make your case as strong as possible." },
      { q: "What is GEO?", a: "Generative Engine Optimization: work on the site, content and external mentions so that AI assistants such as ChatGPT, Perplexity and Gemini mention and recommend your product in their answers." },
    ],
  },

  ...enServices,
  cases: enCases,

  how: {
    h1: "How we work",
    lead:
      "BuildToLaunch works as a co-founding team, not as a contractor. We agree on the goal, work in weekly sprints with a demo every Friday and use AI agents at every stage. You choose the engagement model: a share in the company or a fixed fee. Price and timeline are calculated individually after the first call.",
    principlesTitle: "Our principles",
    principles: [
      { t: "Launch, not just build", d: "Success is a product with paying users, not a finished backlog. We plan marketing from the first week." },
      { t: "Small senior team + AI", d: "2–4 senior specialists with AI agents instead of a large team. Fewer handoffs, faster decisions." },
      { t: "Weekly demos", d: "Every Friday you see working results and decide on priorities for the next sprint." },
      { t: "Data over opinions", d: "We validate ideas with research, prototypes and tests before investing in development." },
      { t: "Transparency", d: "Shared task board, open budget and access to all accounts and code from day one." },
      { t: "One language", d: "We work in Russian and English, so nothing gets lost in translation." },
    ],
    stackTitle: "What we build with",
    stack: [
      { t: "Product", items: ["Next.js and React", "Mobile apps for iOS and Android", "Telegram Mini Apps", "Webflow and Tilda"] },
      { t: "AI", items: ["OpenAI and Anthropic models", "Open-source LLMs", "AI agents and RAG", "Coding and design agents"] },
      { t: "Growth", items: ["Google and Yandex Ads", "Meta and VK Ads", "facebase for influencer marketing", "Yandex Metrica and GA4"] },
      { t: "Operations", items: ["Notion and Google Workspace", "Figma", "Payments and CRM", "Typeform and Calendly"] },
    ],
    faq: [
      { q: "How do you decide between equity and a fixed fee?", a: "We look at the stage, market and the founder's budget. If we believe in the product and can influence its growth, we offer a share or a mixed model. If the scope is clear and the founder wants to keep 100% of the company, a fixed fee works better." },
      { q: "How large is the equity share?", a: "It depends on the scope, stage and how much cash the founder invests. We agree on it individually after the diagnostic and fix it in a written agreement." },
      { q: "Do I need to move to Dubai?", a: "No. We work remotely with founders in any country. Our company is registered in Dubai Silicon Oasis, and we can help if you plan to enter the UAE market." },
    ],
  },

  faq: {
    h1: "Frequently asked questions",
    lead: "Short answers about BuildToLaunch, our terms, the MVP and go-to-market tracks. Did not find your question? Book a call or write to admin@btl-point.com.",
    groups: [
      {
        t: "About BuildToLaunch",
        items: [
          { q: "What is a venture builder?", a: "A venture builder is a company that creates startups together with founders: it provides the team, processes and expertise to build the product and bring it to market. Unlike an accelerator, a venture builder does the work itself instead of giving advice and mentoring." },
          { q: "How is BuildToLaunch different from an accelerator or a development agency?", a: "An accelerator gives mentoring and a small investment for a share. An agency builds what you order. BuildToLaunch builds and launches the product with you: strategy, design, development, AI, marketing and fundraising, for equity or a fixed fee." },
          { q: "What does AI-native mean?", a: "AI-native means that AI agents and tools are part of every step: research, design, development, testing and marketing. This lets a small senior team work several times faster. We also build AI features into the products themselves." },
          { q: "Who do you work with?", a: "With Russian-speaking founders anywhere in the world whose startups are at the MVP or go-to-market stage. We work in Russian and English." },
          { q: "Where are you located?", a: "BTL-Point FZCO is registered in Dubai Silicon Oasis, UAE, license No. 22771. The team works remotely with founders in Kazakhstan, Russia, the UAE, the UK and the USA." },
        ],
      },
      {
        t: "Terms and pricing",
        items: [
          { q: "How much does it cost?", a: "The price and timeline are calculated individually. They depend on the scope, platform, integrations and the engagement model. The first 30-minute call is free." },
          { q: "Do you take equity?", a: "Yes, if the project fits. We can work for a share in the company, for a fixed fee or combine a reduced fee with a share." },
          { q: "Who owns the code and the design?", a: "Your company. All source code, design files and accounts are transferred to you." },
          { q: "How do payments work under the fixed fee model?", a: "We split the project into stages and fix the price and deliverables of each stage before we start." },
        ],
      },
      {
        t: "Product and timeline",
        items: [
          { q: "How long does it take to build an MVP?", a: "Usually 6–10 weeks. The clickable prototype is ready in the first week, the beta with real users in weeks 7–9." },
          { q: "What can you build?", a: "Web and mobile apps, Telegram Mini Apps, AI assistants and agents, marketplaces, SaaS products and websites on Next.js, Webflow or Tilda." },
          { q: "I already have a product. Can I start with marketing?", a: "Yes. The go-to-market track is designed for products that already work. It takes 4–8 weeks." },
        ],
      },
      {
        t: "Marketing and fundraising",
        items: [
          { q: "Which marketing channels do you use?", a: "Paid ads in Google, Yandex, Meta and VK, influencer campaigns via facebase, SMM, PR, email automation, SEO and GEO — visibility in AI answers." },
          { q: "Can you guarantee investment?", a: "No. No honest venture builder can guarantee investment. We prepare a strong pitch deck, financial model and data room and introduce you to investors where there is a fit." },
          { q: "How do I start?", a: "Book a free 30-minute call or send your idea through the form. After the call we come back with a plan, timeline and budget." },
        ],
      },
    ],
  },

  contact: {
    h1: "Tell us about your startup",
    lead: "Book a free 30-minute call or send your idea through the form. We will discuss your stage and suggest the fastest path to launch.",
    callTitle: "Book a call",
    callText: "30 minutes in Google Meet. Choose a convenient time in your time zone.",
    formTitle: "Pitch your idea",
    formText: "Prefer to write? Answer a few questions about your startup, and we will reply by email.",
    emailTitle: "Email",
    emailText: "For partnerships and other questions",
    officeTitle: "Office",
    office: "BTL-Point FZCO, Dubai Silicon Oasis, Dubai, UAE",
    loading: "Loading…",
    consent: "By booking a call or sending the form, you agree to the processing of your personal data under our privacy policy.",
  },

  privacy: {"h1": "Privacy policy", "lead": "This policy explains how BTL-Point FZCO collects, uses and protects the personal data of visitors to btl-point.com.", "updated": "Last updated: November 25, 2026", "sections": [{"h": "1. Who processes your data", "p": "The data controller is BTL-Point FZCO, Dubai Silicon Oasis, Dubai, UAE, license No. 22771 (\"we\"). The policy applies to btl-point.com and follows the UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection and, for visitors from Russia, Federal Law No. 152-FZ \"On Personal Data\". Contact for data requests: admin@btl-point.com."}, {"h": "2. What data we collect", "items": ["Data you provide in the form (Typeform): name, contact details, information about your startup.", "Data you provide when booking a call (Calendly): name, email, chosen time and answers to the booking questions.", "Technical data: cookies, IP address, browser and device information, actions on the site — through Yandex Metrica and Google Analytics."]}, {"h": "3. Why we use it", "items": ["To reply to your request, hold a call and prepare a proposal.", "To analyse site traffic and improve the site."]}, {"h": "4. Legal basis and consent", "p": "We process form and booking data with your consent, which you give when you submit the form or book a call. Technical data is processed with your consent, which you give by continuing to use the site after the cookie notice. You can withdraw consent at any time by writing to admin@btl-point.com."}, {"h": "5. Services we use and data transfer", "items": ["Typeform — forms (servers in the EU and the USA).", "Calendly — call booking (servers in the USA).", "Google Analytics — site analytics (servers in the USA).", "Yandex Metrica — site analytics (servers in Russia).", "REG.RU — website hosting (servers in Russia)."], "p": "Because of these services, your data may be transferred outside your country of residence. We use only services that apply technical and organisational protection measures."}, {"h": "6. How long we keep data", "p": "We keep data as long as needed for the purposes above or until you withdraw consent. Analytics data is kept according to the retention settings of Yandex Metrica and Google Analytics."}, {"h": "7. Your rights", "p": "You can request information about the processing of your data, ask to correct, block or delete it, and withdraw consent. Send requests to admin@btl-point.com — we reply within 10 working days. You can also file a complaint with the data protection authority of your country."}, {"h": "8. Security", "p": "We protect data with access restrictions, encrypted connections (HTTPS) and by choosing service providers that follow security standards."}, {"h": "9. Changes", "p": "We may update this policy. The current version is always published on this page."}]},
  cookie: {"text": "We use cookies, Yandex Metrica and Google Analytics to improve the site. By continuing, you agree to our", "policy": "privacy policy", "accept": "OK"},

  footer: {
    about: "AI-native venture builder in Dubai for Russian-speaking founders at MVP and go-to-market stage.",
    legal: "BTL-Point FZCO, Dubai Silicon Oasis, UAE",
    license: "License No. 22771",
    rights: "All rights reserved.",
    privacy: "Privacy policy",
  },
  notFound: { title: "Page not found", text: "This page does not exist or has moved.", back: "Go to the home page" },
};
