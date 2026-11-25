import { ContactView } from "@/views/contact";
import { pageMetadata } from "@/lib/i18n";
import type { Locale } from "@/content/types";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, "contact");
}

export default async function Page({ params }: P) {
  const { lang } = await params;
  return <ContactView locale={lang as Locale} />;
}
