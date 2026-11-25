import { PrivacyView } from "@/views/privacy";
import { pageMetadata } from "@/lib/i18n";
import type { Locale } from "@/content/types";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, "privacy");
}

export default async function Page({ params }: P) {
  const { lang } = await params;
  return <PrivacyView locale={lang as Locale} />;
}
