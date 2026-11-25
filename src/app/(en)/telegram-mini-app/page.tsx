import { TrackView } from "@/views/track";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata("en", "tma");

export default function Page() {
  return <TrackView locale="en" page="tma" />;
}
