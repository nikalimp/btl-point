import { FaqView } from "@/views/faq";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata("en", "faq");

export default function Page() {
  return <FaqView locale="en" />;
}
