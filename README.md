# btl-point.com — сайт BuildToLaunch

AI-native венчур билдер в Дубае. Три языка: английский (основной, в корне), русский (`/ru/`), арабский (`/ar/`, RTL).

## Стек
Next.js 16 (App Router, статический экспорт) + Tailwind CSS 4 + shadcn/ui (radix + cva) + lucide-react.
Шрифты локально: Geologica (латиница и кириллица), Readex Pro (арабский). Ни одного запроса к Google Fonts.
Весь текст рендерится в HTML без JavaScript: меню, выбор языка и FAQ работают на `<details>`, анимации — на CSS.
Светлая тема по умолчанию (палитра в духе Notion), тёмная — по переключателю в шапке, выбор запоминается.
Calendly и Typeform открываются в попапе (`src/components/modals.tsx`, кнопки с `data-modal="call" | "idea"`); без JavaScript кнопки ведут прямо на Calendly и Typeform.

## Команды
```bash
npm install
npm run dev       # http://localhost:3020
npm run build     # типограф для RU → статический сайт в out/
npm run preview   # просмотр out/ на http://localhost:3021
```

## Где что править
- `src/content/en.ts`, `ru.ts`, `ar.ts` — все тексты сайта; услуги — `*-services.ts`, кейсы — `cases-*.ts` (факты только с сайтов компаний и от команды). Структура общая (`src/content/types.ts`), поэтому TypeScript не даст забыть перевод.
- `src/lib/site.ts` — юрлицо, домен, почта, Calendly, Typeform, ID Метрики и GA4, коды верификации, `sameAs` (добавьте ссылки на соцсети, когда появятся).
- `src/views/*` — вёрстка страниц, `src/components/*` — шапка, подвал, логотип, трек запуска, встраивания.
- `src/app/globals.css` — токены светлой и тёмной темы, анимации (blur-in заголовка, трек, появление блоков при прокрутке, бегущая строка, spotlight, попап).
- `src/components/site-script.tsx` — переключатель темы, попапы, подсветка карточек.
- `public/` — favicon, иконки, `og.png` (1200×630), `logo.png` для Schema.org.

## Страницы
| Страница | EN | RU | AR |
|---|---|---|---|
| Главная | `/` | `/ru/` | `/ar/` |
| MVP-трек | `/mvp/` | `/ru/mvp/` | `/ar/mvp/` |
| Выход на рынок | `/go-to-market/` | `/ru/go-to-market/` | `/ar/go-to-market/` |
| Вопросы | `/faq/` | `/ru/faq/` | `/ar/faq/` |
| Кейсы | `/cases/`, `/cases/facebase/`, `/cases/fox-river/` | `/ru/cases/…` | `/ar/cases/…` |
| Контакты (Calendly и Typeform в попапе) | `/contact/` | `/ru/contact/` | `/ar/contact/` |

## SEO, AEO и GEO (генерируется при сборке)
- `<link rel="alternate" hreflang>` на каждой странице и в `sitemap.xml` (en, ru, ar, x-default), canonical, Open Graph, Twitter Card.
- JSON-LD на каждой странице: Organization + ProfessionalService (юрлицо, адрес DSO, лицензия, рынки), WebSite, WebPage, BreadcrumbList; на треках — Service и FAQPage; на `/faq/` — FAQPage.
- Прямой ответ «Что такое BuildToLaunch?» в первом экране после hero, таблица сравнения, FAQ с текстом ответов в HTML.
- `/robots.txt` — явный доступ для GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, YandexBot и других.
- `/llms.txt`, `/llms-full.txt` (EN) + `/ru/llms.txt`, `/ru/llms-full.txt`, `/ar/llms.txt`, `/ar/llms-full.txt`.
- Аналитика: Яндекс Метрика 101652948 (вебвизор, карта кликов) и GA4 G-93EXS8W55T — перенесены со старого сайта.
  Цели: `cta_call`, `cta_idea`, `header_call`, `modal_call`, `modal_idea`, `calendly_scheduled` (запись через Calendly), `email_click`. Создайте их в Метрике как JavaScript-события.

## Деплой в Yandex Cloud Object Storage
1. Создайте бакет с именем домена `btl-point.com`, публичный доступ на чтение объектов.
2. Бакет → «Веб-сайт» → «Хостинг»: главная страница `index.html`, страница ошибки `404.html`.
3. Залейте содержимое `out/` в корень бакета (через консоль или CLI):
   ```bash
   aws s3 sync out/ s3://btl-point.com --endpoint-url=https://storage.yandexcloud.net --delete
   # llms.txt с кодировкой UTF-8, чтобы русский и арабский читались в браузере:
   for f in llms.txt llms-full.txt ru/llms.txt ru/llms-full.txt ar/llms.txt ar/llms-full.txt; do
     aws s3 cp out/$f s3://btl-point.com/$f --endpoint-url=https://storage.yandexcloud.net --content-type "text/plain; charset=utf-8"
   done
   ```
4. HTTPS: Certificate Manager → сертификат Let's Encrypt для `btl-point.com` и `www.btl-point.com`, затем подключите его в настройках бакета (HTTPS).
5. DNS: для домена в корне удобнее Cloud DNS (ANAME на `btl-point.com.website.yandexcloud.net`); `www` — CNAME на тот же адрес или редирект в бакете.
6. После запуска: добавьте сайт в Яндекс Вебмастер и Google Search Console (коды верификации уже в `<head>`), отправьте `sitemap.xml`.

Все ссылки на сайте заканчиваются на `/` — Object Storage отдаёт `папка/index.html` для таких адресов.

## Тексты
Русские тексты проходят Главред (`node scripts/glavred.mjs файл`) и Типограф (запускается сам перед каждой сборкой, `npm run typograf:check` — проверка).
Арабский перевод сделан без носителя — при возможности покажите его носителю языка.

## Кейсы
- Тексты: `src/content/cases-{en,ru,ar}.ts`. Блок «Что сделала команда» выводится, только если заполнен `role`.
- Обложки: `src/components/case-cover.tsx` (SVG в стиле иллюстраций услуг). PNG для соцсетей — `public/cases/<slug>.png`, пересобрать скриншотом обложки после правок.
- Новый кейс: добавить slug в `caseSlugs` (`src/content/types.ts`), тексты в три файла и сцену в `case-cover.tsx`.
