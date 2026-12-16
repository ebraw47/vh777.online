import HowToGuidePage from "@/components/HowToGuidePage";
import { getGuideBySlug } from "@/content/guides";
import { buildGuideMetadata } from "@/lib/guideMetadata";

const guide = getGuideBySlug("install")!;

export const metadata = buildGuideMetadata(guide);

export default function InstallPage() {
  return <HowToGuidePage guide={guide} />;
}
