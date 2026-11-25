import type { Locale } from "@/content/types";
import { locales, serviceKeys, type PageKey, type ServiceKey } from "@/content/types";
import { abs, caseHref, getDict, href, pageKeys } from "./i18n";
import { site } from "./site";

// llms.txt — карта сайта для нейросетей в простом тексте. Неразрывные пробелы типографа → обычные.
const plain = (s: string) => s.replace(/ /g, " ");
const file = (l: Locale, name: string) => abs(`${l === "en" ? "/" : `/${l}/`}${name}`);

export function llmsTxt(locale: Locale) {
  const d = getDict(locale);
  const h = d.home;
  const label = { en: "English", ru: "Русский", ar: "العربية" };
  return plain(`# ${site.name}

> ${h.lead}

${h.answer}

${h.facts.map((f) => `- ${f.k}: ${f.v}`).join("\n")}
- Email: ${site.email}
- ${d.footer.legal}, ${d.footer.license}

## ${d.nav.services}
${serviceKeys.map((k) => `- [${d.meta[k].title}](${abs(href(locale, k))}): ${d.meta[k].description}`).join("\n")}

## ${d.cases.h1}
${d.cases.items.map((x) => `- [${x.h1}](${abs(caseHref(locale, x.slug))}): ${x.meta.description}`).join("\n")}

## ${d.nav.home}
${(pageKeys.filter((k) => !serviceKeys.includes(k as ServiceKey)) as PageKey[]).map((k) => `- [${d.meta[k].title}](${abs(href(locale, k))}): ${d.meta[k].description}`).join("\n")}

## ${d.nav.language}
${locales.map((l) => `- [${label[l]}](${file(l, "llms.txt")})`).join("\n")}

## Optional
- [llms-full.txt](${file(locale, "llms-full.txt")})
- Booking: ${site.calendly}
`);
}

export function llmsFullTxt(locale: Locale) {
  const d = getDict(locale);
  const h = d.home;
  const track = (k: ServiceKey) => {
    const p = d[k];
    return `## ${p.h1}
URL: ${abs(href(locale, k))}

${p.lead}

${p.duration} — ${p.result}

${d.home.fitYesTitle}:
${p.forWhom.map((x) => `- ${x}`).join("\n")}

${p.stepsTitle}:
${p.steps.map((s) => `- ${s.w} — ${s.t}: ${s.d}`).join("\n")}

${p.deliverablesTitle}:
${p.deliverables.map((x) => `- ${x.t}: ${x.d}`).join("\n")}

${p.aiTitle}:
${p.ai.map((x) => `- ${x}`).join("\n")}

${p.faq.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}`;
  };
  return plain(`${llmsTxt(locale)}
---

## ${h.answerTitle}
${h.answer}

## ${h.tracksTitle}
${h.tracks.map((t) => `### ${t.name} (${t.duration})\n${t.who}. ${t.result}.\n${t.points.map((p) => `- ${p}`).join("\n")}`).join("\n\n")}

## ${h.aiTitle}
${h.aiLead}
${h.aiPractices.map((p) => `- ${p.t}: ${p.d}`).join("\n")}

${h.compareTitle}:
${h.compareRows.map((r) => `- ${r[0]}: ${h.compareCols[1]} — ${r[1]}; ${h.compareCols[2]} — ${r[2]}`).join("\n")}
${h.compareNote}

## ${h.servicesTitle}
${h.services.map((s) => `### ${s.t}\n${s.items.map((i) => `- ${i}`).join("\n")}`).join("\n\n")}

## ${h.modelsTitle}
${h.models.map((m) => `### ${m.t}\n${m.d}\n${m.points.map((p) => `- ${p}`).join("\n")}`).join("\n\n")}
${h.modelsNote}

## ${h.processTitle}
${h.process.map((s, i) => `${i + 1}. ${s.t}: ${s.d}`).join("\n")}

${serviceKeys.map(track).join("\n\n")}

# ${d.cases.h1}

${d.cases.items
  .map(
    (x) => `## ${x.h1}\nURL: ${abs(caseHref(locale, x.slug))}\n${x.name}: ${x.url}\n\n${x.lead}\n\n${x.about.map((a) => `${a.t}: ${a.p}`).join("\n\n")}\n\n${x.featuresTitle}:\n${x.features.map((f) => `- ${f.t}: ${f.d}`).join("\n")}\n\n${x.factsTitle} (${x.factsNote}):\n${x.facts.map((f) => `- ${f.k}: ${f.v}`).join("\n")}${x.role ? `\n\n${x.roleTitle}:\n${x.role.map((r) => `- ${r.t}: ${r.d}`).join("\n")}` : ""}`,
  )
  .join("\n\n")}

## ${d.how.principlesTitle}
${d.how.principles.map((p) => `- ${p.t}: ${p.d}`).join("\n")}

## ${d.faq.h1}
${d.faq.groups.map((g) => `### ${g.t}\n${g.items.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}`).join("\n\n")}

## ${d.contact.h1}
- ${d.contact.callTitle}: ${site.calendly}
- ${d.contact.formTitle}: ${site.typeform}
- Email: ${site.email}
- ${d.contact.office}
`);
}
