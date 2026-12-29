import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import Footer from '@/components/layout/footer';
import SidebarShell from '@/components/layout/sidebar-shell';
import { SITE } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-serif', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Orakzai Group — Building Businesses. Engineering the Future.', template: '%s — Orakzai Group' },
  description: 'Orakzai Group is a diversified business and technology group bringing together ventures, ideas and people to build for the long term.',
  applicationName: 'Orakzai Group',
  openGraph: { type: 'website', siteName: SITE.name, title: 'Orakzai Group — Building Businesses. Engineering the Future.', description: 'A diversified business and technology group building for the long term.' },
  twitter: { card: 'summary_large_image', title: 'Orakzai Group — Building Businesses. Engineering the Future.', description: 'A diversified business and technology group building for the long term.' },
  robots: { index: true, follow: true },
};

const organization = {
  '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name,
  description: 'A diversified business and technology group bringing together ventures, ideas and people to build for the long term.',
  foundingDate: SITE.founded,
  subOrganization: SITE.ventures.map((v) => ({ '@type': 'Organization', name: v.name, url: v.href })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${inter.variable} ${cormorant.variable}`}><body className="font-sans"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} /><a className="skip-link" href="#main-content">Skip to content</a><SidebarShell/><main id="main-content">{children}</main><Footer/></body></html>;
}
