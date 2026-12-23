import DirectoryList from '@/components/directory/DirectoryList';
import PageTitle from '@/components/sections/PageTitle';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { organisations, organisationTypes, toListItem } from '@/lib/organisations';

export const metadata = {
  title: 'City Directory',
  description: `${organisations.length} organisations of Gurugram: who they are and what they do for the city.`,
};

export default function DirectoryPage() {
  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'City Directory' }]}
        title="Find who does what in Gurugram."
        text="Public bodies, companies, schools, NGOs and media we have profiled. A profile is not an endorsement and does not mean a signed partnership."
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
