import GuidePage, { guideMetadata } from '@/components/guides/GuidePage';

export const generateMetadata = guideMetadata('your-city');

export default function YourCityPage() {
  return <GuidePage slug="your-city" />;
}
