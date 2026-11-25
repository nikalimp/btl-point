import { FaqView } from "@/views/faq";
import { pageMetadata } from "@/lib/i18n";
import type { Locale } from "@/content/types";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, "faq");
}

export default async function Page({ params }: P) {
  const { lang } = await params;
  return <FaqView locale={lang as Locale} />;
}
