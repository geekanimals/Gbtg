import DirectoryList from '@/components/directory/DirectoryList';
import AppTitle from '@/components/layout/AppTitle';
import { getOrganisations } from '@/lib/content';
import { organisationTypes, toListItem } from '@/lib/organisations';

export const metadata = { title: 'Stakeholder Directory' };

export default async function CityOsDirectoryPage() {
  const organisations = await getOrganisations();
  return (
    <>
      <AppTitle
        title="Stakeholder Directory"
        text="Organisations we have profiled. What each one gives and asks for is added when it joins a table."
      />
      <DirectoryList organisations={organisations.map(toListItem)} types={organisationTypes} />
    </>
  );
}
