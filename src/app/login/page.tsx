import HowToGuidePage from "@/components/HowToGuidePage";
import { getGuideBySlug } from "@/content/guides";
import { buildGuideMetadata } from "@/lib/guideMetadata";

const guide = getGuideBySlug("login")!;

export const metadata = buildGuideMetadata(guide);

export default function LoginPage() {
  return <HowToGuidePage guide={guide} />;
}
