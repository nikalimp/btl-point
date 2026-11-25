import { CasesView } from "@/views/cases";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata("en", "cases");

export default function Page() {
  return <CasesView locale="en" />;
}
