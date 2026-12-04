import type { Metadata } from "next";
import { ExpertTalksView } from "@/components/shared/expert-talks-view";

export const metadata: Metadata = {
  title: "IRILLIC Expert Talks",
  description:
    "Expert Talks: IRILLIC Spotlight conversations, webinars, Beyond the Patient videos and short messages from surgeons across India.",
};

/**
 * Frontend Expert Talks page (/expert-talks) showcasing surgeon videos,
 * series/topic/speaker filters, and in-page modal playback.
 */
export default function ExpertTalksPage() {
  return (
    <main id="main" className="et-page">
      <ExpertTalksView />
    </main>
  );
}
