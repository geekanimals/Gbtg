import GuidePage, { guideMetadata } from '@/components/guides/GuidePage';

export const generateMetadata = guideMetadata('visit');

export default function VisitPage() {
  return <GuidePage slug="visit" />;
}
