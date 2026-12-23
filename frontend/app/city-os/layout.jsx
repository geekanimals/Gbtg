import AppShell from '@/components/layout/AppShell';
import SiteHeader from '@/components/layout/SiteHeader';
import { cityOsMenu } from '@/data/navigation';

export const metadata = {
  title: { default: 'City OS', template: '%s | City OS, Give Back To Gurugram' },
};

export default function CityOsLayout({ children }) {
  return (
    <>
      <SiteHeader />
      <main>
        <AppShell title="City OS" label="City OS menu" items={cityOsMenu}>
          {children}
        </AppShell>
      </main>
    </>
  );
}
