import IdeaList from '@/components/ideas/IdeaList';
import JoinBand from '@/components/sections/JoinBand';
import PageTitle from '@/components/sections/PageTitle';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { getIdeas, getPageHead } from '@/lib/content';

export const metadata = {
  title: 'Campaigns and solutions',
  description: 'What members of Give Back To Gurugram want to start and fix in the city.',
};

export default async function IdeasPage() {
  const [head, ideas] = await Promise.all([getPageHead('ideas'), getIdeas()]);
  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Campaigns and solutions' }]}
        title={head.title}
        text={head.text}
      >
        <Button href="/my-ideas">Share your idea</Button>
      </PageTitle>
      <Section flush>
        <IdeaList ideas={ideas} />
      </Section>
      <JoinBand />
    </>
  );
}
