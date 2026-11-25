import { PrivacyView } from "@/views/privacy";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata("en", "privacy");

export default function Page() {
  return <PrivacyView locale="en" />;
}
