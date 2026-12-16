import HowToGuidePage from "@/components/HowToGuidePage";
import { getGuideBySlug } from "@/content/guides";
import { buildGuideMetadata } from "@/lib/guideMetadata";

const guide = getGuideBySlug("download")!;

export const metadata = buildGuideMetadata(guide);

export default function DownloadPage() {
  return <HowToGuidePage guide={guide} />;
}
