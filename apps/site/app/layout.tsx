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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Pixxels Design System',
  authors: [{ name: 'Roghith JM' }],
  creator: 'Roghith JM',
  description:
    'A design system that is the same in Figma and in code. Tokens, icons and React components, free to use and modify.',
  openGraph: {
    type: 'website',
    siteName: 'Pixxels Design System',
    title: 'Pixxels Design System',
    description:
      'A design system that is the same in Figma and in code. Tokens, icons and React components, free to use and modify.',
  },
  twitter: { card: 'summary', title: 'Pixxels Design System' },
};
export const viewport: Viewport = { themeColor: '#432282' };

// Runs before the page paints, so the loader never flashes on repeat visits.
const bootScript = `try{var d=document.documentElement;var r=/(^|\\/)docs(\\/|$)/.test(location.pathname)||matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r){d.classList.add('has-loader');history.scrollRestoration='manual';scrollTo(0,0)}if(r){d.classList.add('reduce-motion')}}catch(e){}`;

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
