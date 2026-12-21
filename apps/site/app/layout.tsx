import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/nunito-sans';
import '@fontsource/roboto-mono/400.css';
import '@fontsource/roboto-mono/500.css';
import '@pixxels/react/styles.css';
import '@pixxels/tokens/utilities.css';
import './site.css';
import './pinned-states.css';
import { Providers } from '@/components/Providers';
import Loader from '@/components/Loader';
import Nav from '@/components/Nav';
import PixelCursor from '@/components/PixelCursor';
import Footer from '@/components/Footer';
import MotionRoot from '@/components/MotionRoot';
import SiteOnly from '@/components/SiteOnly';
import { SITE_URL } from '@/lib/base';

const OG_IMAGE = `${SITE_URL}/og-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Pixxels Design System',
  authors: [{ name: 'Roghith JM' }],
  creator: 'Roghith JM',
  description:
    'A design system that is the same in Figma and in code. Tokens, icons, React components and web components, free to use and modify.',
  openGraph: {
    type: 'website',
    siteName: 'Pixxels Design System',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Pixxels Design System' }],
    title: 'Pixxels Design System',
    description:
      'A design system that is the same in Figma and in code. Tokens, icons, React components and web components, free to use and modify.',
  },
  alternates: { canonical: './' },
  twitter: {
    card: 'summary_large_image',
    title: 'Pixxels Design System',
    images: [OG_IMAGE],
  },
};
export const viewport: Viewport = { themeColor: '#432282' };

// Runs before the page paints, so the loader never flashes on repeat visits.
const bootScript = `try{var d=document.documentElement;var r=/(^|\\/)docs(\\/|$)/.test(location.pathname)||matchMedia('(prefers-reduced-motion: reduce)').matches;var l=/(^|\\/)(licence|terms|privacy|contributing|third-party-notices)(\\/|$)/.test(location.pathname);if(!r&&!l){d.classList.add('has-loader');history.scrollRestoration='manual';scrollTo(0,0)}if(r){d.classList.add('reduce-motion')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Providers>
          <SiteOnly>
            <Loader />
          </SiteOnly>
          <SiteOnly>
            <div className="progress-bar" aria-hidden="true">
              <span />
            </div>
          </SiteOnly>
          <SiteOnly>
            <Nav />
          </SiteOnly>
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteOnly>
            <Footer />
          </SiteOnly>
          <SiteOnly>
            <MotionRoot />
          </SiteOnly>
          <SiteOnly>
            <PixelCursor />
          </SiteOnly>
        </Providers>
      </body>
    </html>
  );
}
