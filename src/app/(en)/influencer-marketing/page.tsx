import { TrackView } from "@/views/track";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata("en", "influencers");

export default function Page() {
  return <TrackView locale="en" page="influencers" />;
}
