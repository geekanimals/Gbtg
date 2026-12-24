import GuidePage, { guideMetadata } from '@/components/guides/GuidePage';
import JoinButton from '@/components/member/JoinButton';

export const generateMetadata = guideMetadata('benefits');

export default function BenefitsPage() {
  return <GuidePage slug="benefits" action={<JoinButton variant="yellow">Join free</JoinButton>} />;
}
