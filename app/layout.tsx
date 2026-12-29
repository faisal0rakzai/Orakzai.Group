import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import Footer from '@/components/layout/footer';
import SidebarShell from '@/components/layout/sidebar-shell';
import { SITE } from '@/lib/site';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — Building Beyond Boundaries`,
    template: `%s — ${SITE.name}`,
  },
  description: `${SITE.name} is a diversified business group founded in ${SITE.founded}, uniting independent companies across technology, materials and consumer brands, alongside a philanthropic foundation.`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans">
        <SidebarShell />
        <div className="site-content">
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
