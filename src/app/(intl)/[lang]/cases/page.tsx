import { CasesView } from "@/views/cases";
import { pageMetadata } from "@/lib/i18n";
import type { Locale } from "@/content/types";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, "cases");
}

export default async function Page({ params }: P) {
  const { lang } = await params;
  return <CasesView locale={lang as Locale} />;
}
