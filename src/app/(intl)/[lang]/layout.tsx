import { RootHtml } from "@/components/root-html";
import { baseMetadata, viewport as vp } from "@/lib/base-metadata";
import type { Locale } from "@/content/types";

export const metadata = baseMetadata;
export const viewport = vp;
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ lang: "ru" }, { lang: "ar" }];
}

export default async function IntlLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <RootHtml locale={lang as Locale}>{children}</RootHtml>;
}
