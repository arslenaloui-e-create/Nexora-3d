import './globals.css';
import 'lenis/dist/lenis.css';
import type { Metadata, Viewport } from 'next';
import { getSession } from '@/lib/auth';
import { getSite } from '@/lib/site';
import { spaceGrotesk, inter } from '@/lib/fonts';
import { Providers } from '@/components/providers';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { LoadingScreen } from '@/components/animations/LoadingScreen';
import { PageTransition } from '@/components/animations/PageTransition';
import GridBackground from '@/components/sections/GridBackground';
import { Analytics } from "@vercel/analytics/next"

const rawBase = process.env.APP_URL || 'http://localhost:3000';
const base = /^https?:\/\//i.test(rawBase) ? rawBase : `https://${rawBase}`;

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: {
    default: 'Nexora 3D — Conception mécanique, CAO et impression 3D à Tunis',
    template: '%s · Nexora 3D',
  },
  description:
    'Conception mécanique, modélisation CAO, prototypage et impression 3D à Tunis. Devis en ligne et suivi de projet dans votre espace client.',
  openGraph: {
    type: 'website',
    locale: 'fr_TN',
    siteName: 'Nexora 3D',
    images: ['/logo.jpg'],
  },
  icons: { icon: '/logo.jpg' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#071321',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [session, site] = await Promise.all([getSession(), getSite()]);

  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[var(--nexora-bg)] text-[var(--nexora-text)] font-body antialiased">
        <Providers>
          <LoadingScreen />
          <CustomCursor />
          <GridBackground />
          <a
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-[#00A9FF] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
            href="#contenu"
          >
            Aller au contenu
          </a>
          <Navbar
            role={session?.role ?? null}
            logoPath={site.logoPath}
          />
          <div id="contenu">
            <PageTransition>{children}</PageTransition>
          </div>
          <Footer site={site} />
        </Providers>
      </body>
    </html>
  );
}
