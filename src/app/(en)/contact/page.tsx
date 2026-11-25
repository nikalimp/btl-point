import { ContactView } from "@/views/contact";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata("en", "contact");

export default function Page() {
  return <ContactView locale="en" />;
}
