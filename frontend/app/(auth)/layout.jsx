import SiteHeader from '@/components/layout/SiteHeader';

export default function AuthLayout({ children }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
    </>
  );
}
