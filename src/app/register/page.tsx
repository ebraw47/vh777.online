import HowToGuidePage from "@/components/HowToGuidePage";
import { getGuideBySlug } from "@/content/guides";
import { buildGuideMetadata } from "@/lib/guideMetadata";

const guide = getGuideBySlug("register")!;

export const metadata = buildGuideMetadata(guide);

export default function RegisterPage() {
  return <HowToGuidePage guide={guide} />;
}
