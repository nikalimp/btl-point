import { CaseView } from "@/views/cases";
import { caseMetadata } from "@/lib/i18n";
import { caseSlugs, type CaseSlug } from "@/content/types";

type P = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return caseSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  return caseMetadata("en", slug as CaseSlug);
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  return <CaseView locale="en" slug={slug as CaseSlug} />;
}
