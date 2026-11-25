import { llmsFullTxt } from "@/lib/llms";
import type { Locale } from "@/content/types";
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ lang: "ru" }, { lang: "ar" }];
}
export async function GET(_: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return new Response(llmsFullTxt(lang as Locale), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
