import { HomeView } from "@/views/home";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata("en", "home");

export default function Page() {
  return <HomeView locale="en" />;
}
