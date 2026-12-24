import localFont from 'next/font/local';
import GlobalStyle from '@/components/layout/GlobalStyle';
import MemberProvider from '@/components/member/MemberProvider';
import { getSite } from '@/lib/content';

const poppins = localFont({
  variable: '--font-poppins',
  display: 'swap',
  src: [
    { path: './fonts/Poppins-Regular.woff2', weight: '400' },
    { path: './fonts/Poppins-Medium.woff2', weight: '500' },
    { path: './fonts/Poppins-SemiBold.woff2', weight: '600' },
  ],
});

export async function generateMetadata() {
  const site = await getSite();
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name}: Let’s fix Gurugram, together`, template: `%s | ${site.name}` },
    description: site.description,
    openGraph: { siteName: site.name, type: 'website', images: ['/images/site/hero-saplings.jpg'] },
  };
}

export const viewport = { themeColor: '#123d2a' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={poppins.variable}>
      <body>
        <GlobalStyle />
        <MemberProvider>{children}</MemberProvider>
      </body>
    </html>
  );
}
