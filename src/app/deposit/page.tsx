import HowToGuidePage from "@/components/HowToGuidePage";
import { getGuideBySlug } from "@/content/guides";
import { buildGuideMetadata } from "@/lib/guideMetadata";

const guide = getGuideBySlug("deposit")!;

export const metadata = buildGuideMetadata(guide);

export default function DepositPage() {
  return <HowToGuidePage guide={guide} />;
}
