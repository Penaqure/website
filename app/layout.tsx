import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter-tight/wght.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';
import { site } from '@/lib/data';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Penaqure — Where imagination meets implementation',
    template: '%s | Penaqure',
  },
  description:
    'Penaqure is an IT solutions studio in Dubai and Kozhikode. We design and build custom software, websites, web apps and mobile apps.',
  keywords: ['Penaqure', 'IT solutions', 'web development', 'mobile apps', 'Dubai', 'Kozhikode', 'Kerala', 'software'],
  openGraph: {
    title: 'Penaqure — Where imagination meets implementation',
    description: 'Custom software, web and mobile apps from Dubai and Kozhikode.',
    url: site.url,
    siteName: 'Penaqure',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#04060A',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="page">
          <RevealObserver />
          <Nav />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
