import { TrackView } from "@/views/track";
import { pageMetadata } from "@/lib/i18n";
import type { Locale } from "@/content/types";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, "influencers");
}

export default async function Page({ params }: P) {
  const { lang } = await params;
  return <TrackView locale={lang as Locale} page="influencers" />;
}
