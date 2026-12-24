import PageTitle from '@/components/sections/PageTitle';
import RichText from '@/components/ui/RichText';
import Section from '@/components/ui/Section';
import { getLegalPage } from '@/lib/content';

export const metadata = {
  title: 'Privacy Policy',
  description: 'How we collect, use and protect your information.',
};

export default async function PrivacyPage() {
  const { privacy } = await getLegalPage();
  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy' }]}
        title="Privacy policy"
        text="How we collect, use and protect your information."
      />
      <Section flush>
        <div style={{ maxWidth: 820 }}>
          <RichText blocks={privacy} />
        </div>
      </Section>
    </>
  );
}
