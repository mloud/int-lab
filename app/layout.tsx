import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import { CurriculumProvider } from '@/components/providers/CurriculumContext';
import GlobalTextZoom from '@/components/ui/GlobalTextZoom';
import GlobalScrollToTop from '@/components/ui/GlobalScrollToTop';
import GlobalCodeCopy from '@/components/ui/GlobalCodeCopy';
import GlobalPageTitle from '@/components/ui/GlobalPageTitle';

export const metadata: Metadata = {
  metadataBase: new URL('https://mloud.github.io/int-lab/'),
  title: {
    default: 'IntLab | Výukový portál informatiky',
    template: '%s | IntLab',
  },
  description:
    'Interaktivní výukový portál informatiky pro ZŠ, SŠ a IT obory — vizualizace, simulátory operačních systémů, programování, laboratorní listy a webové učebnice.',
  applicationName: 'IntLab',
  authors: [{ name: 'Michal Louda' }],
  keywords: [
    'IntLab',
    'výuka informatiky',
    'operační systémy',
    'programování',
    'micro:bit',
    'simulátory',
    'střední škola IT',
  ],
  openGraph: {
    type: 'website',
    locale: 'cs_CZ',
    siteName: 'IntLab',
    title: 'IntLab | Výukový portál informatiky',
    description:
      'Interaktivní simulátory, praktické laboratoře, webové učebnice a výukové nástroje pro výuku informatiky.',
    images: [
      {
        url: 'intlab-icon-512.png',
        width: 512,
        height: 512,
        alt: 'IntLab – Výukový portál informatiky',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'IntLab | Výukový portál informatiky',
    description:
      'Interaktivní simulátory, praktické laboratoře, webové učebnice a výukové nástroje pro výuku informatiky.',
    images: ['intlab-icon-512.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#4f46e5',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="cs">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CurriculumProvider>
          <GlobalPageTitle />
          {children}
          <GlobalTextZoom />
          <GlobalScrollToTop />
          <GlobalCodeCopy />
        </CurriculumProvider>

        {/* Cloudflare Web Analytics - měření návštěvnosti bez cookies */}
        {process.env.NEXT_PUBLIC_CF_BEACON && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={`{"token": "${process.env.NEXT_PUBLIC_CF_BEACON}"}`}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
