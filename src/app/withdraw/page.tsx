import HowToGuidePage from "@/components/HowToGuidePage";
import { getGuideBySlug } from "@/content/guides";
import { buildGuideMetadata } from "@/lib/guideMetadata";

const guide = getGuideBySlug("withdraw")!;

export const metadata = buildGuideMetadata(guide);

export default function WithdrawPage() {
  return <HowToGuidePage guide={guide} />;
}
