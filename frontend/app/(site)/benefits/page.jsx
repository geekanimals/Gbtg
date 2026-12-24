import GuidePage, { guideMetadata } from '@/components/guides/GuidePage';
import Button from '@/components/ui/Button';

export const generateMetadata = guideMetadata('benefits');

export default function BenefitsPage() {
  return (
    <GuidePage
      slug="benefits"
      action={
        <Button href="/signup" variant="yellow">
          Join free
        </Button>
      }
    />
  );
}
