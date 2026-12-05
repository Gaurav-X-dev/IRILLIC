import {
  getNewRouteContent,
  getNewRouteMetadata,
} from "@/lib/new-route-content";
import { ExpertTalksView } from "@/components/shared/expert-talks-view";

export function generateMetadata() {
  return getNewRouteMetadata("expert-talks");
}

/**
 * Frontend Expert Talks page (/expert-talks) showcasing surgeon videos,
 * series/topic/speaker filters, and in-page modal playback.
 */
export default async function ExpertTalksPage() {
  const copy = await getNewRouteContent("expert-talks");
  return (
    <main id="main" className="et-page">
      <ExpertTalksView copy={copy} />
    </main>
  );
}
