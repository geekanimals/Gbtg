import DirectoryList from '@/components/directory/DirectoryList';
import PageTitle from '@/components/sections/PageTitle';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { getOrganisations, getPageHead } from '@/lib/content';
import { organisationTypes, toListItem } from '@/lib/organisations';

export const metadata = {
  title: 'City Directory',
  description: `Organisations of Gurugram: who they are and what they do for the city.`,
};

export default async function DirectoryPage() {
  const head = await getPageHead('directory');
  const organisations = await getOrganisations();
  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'City Directory' }]}
        title={head.title}
        text={head.text}
      >
        <Button href="/partners" variant="line" icon="plus">
          Add your organisation
        </Button>
      </PageTitle>
      <Section flush>
        <DirectoryList organisations={organisations.map(toListItem)} types={organisationTypes} />
      </Section>
    </>
  );
}
