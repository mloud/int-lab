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
  alternates: {
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  title: {
    default: 'IntLab | Výukový portál informatiky',
    template: '%s | IntLab',
  },
  description:
    'Interaktivní výukový portál informatiky pro ZŠ, SŠ a IT obory — vizualizace, simulátory operačních systémů, programování, pracovní listy a webové učebnice micro:bit, Scratch a AI.',
  applicationName: 'IntLab',
  authors: [{ name: 'Michal Louda' }],
  keywords: [
    'IntLab',
    'výuka informatiky',
    'informatika ZŠ',
    'operační systémy',
    'programování',
    'micro:bit učebnice',
    'Scratch učebnice',
    'tvorba aplikací s AI',
    'simulátory informatiky',
    'střední škola IT',
  ],
  openGraph: {
    type: 'website',
    locale: 'cs_CZ',
    url: 'https://mloud.github.io/int-lab/',
    siteName: 'IntLab',
    title: 'IntLab | Interaktivní výukový portál informatiky',
    description:
      'Zdarma pro školy a učitele: simulátory operačních systémů, programování, pracovní listy a interaktivní webové učebnice micro:bit, Scratch a AI.',
    images: [
      {
        url: 'og-banner.png',
        width: 1200,
        height: 630,
        alt: 'IntLab – Interaktivní výukový portál informatiky pro ZŠ, SŠ a IT obory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IntLab | Interaktivní výukový portál informatiky',
    description:
      'Zdarma pro školy a učitele: simulátory operačních systémů, programování, pracovní listy a interaktivní webové učebnice.',
    images: ['og-banner.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://mloud.github.io/int-lab/#website',
      url: 'https://mloud.github.io/int-lab/',
      name: 'IntLab – Výukový portál informatiky',
      description:
        'Interaktivní výukový portál informatiky pro ZŠ, SŠ a IT obory se simulátory, pracovními listy a webovými učebnicemi.',
      inLanguage: 'cs',
      author: {
        '@type': 'Person',
        name: 'Michal Louda',
      },
    },
    {
      '@type': 'CollectionPage',
      '@id': 'https://mloud.github.io/int-lab/#portal',
      url: 'https://mloud.github.io/int-lab/',
      name: 'IntLab | Interaktivní výukový portál informatiky',
      inLanguage: 'cs',
      isAccessibleForFree: true,
      educationalLevel: ['Základní škola (2. stupeň)', 'Střední škola', 'IT obory'],
      about: ['Informatika', 'Operační systémy', 'Programování', 'BBC micro:bit', 'Scratch', 'AI'],
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
