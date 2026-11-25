import { CaseView } from "@/views/cases";
import { caseMetadata } from "@/lib/i18n";
import { caseSlugs, type CaseSlug, type Locale } from "@/content/types";

type P = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return caseSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  return caseMetadata(lang as Locale, slug as CaseSlug);
}

export default async function Page({ params }: P) {
  const { lang, slug } = await params;
  return <CaseView locale={lang as Locale} slug={slug as CaseSlug} />;
}
