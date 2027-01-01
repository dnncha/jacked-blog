import Link from 'next/link'
import Script from 'next/script'
import { IBM_Plex_Mono, Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google'
import WebAnalytics from './components/WebAnalytics'
import { buildAppStoreUrl } from './campaign.mjs'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://jacked.coach'),
  title: {
    default: 'Surpass — Adaptive Strength & Hypertrophy Instrument for iPhone',
    template: '%s | Surpass',
  },
  description:
    'Get stronger. Every session. Every set adapts to beat your last with 10 deterministic progression models, live plate math, muscle coverage, and 5-app CSV import.',
  authors: [{ name: 'Surpass', url: 'https://jacked.coach/about/' }],
  creator: 'Surpass',
  publisher: 'Surpass',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jacked.coach',
    siteName: 'Surpass',
    title: 'Surpass — Get stronger. Every session.',
    description:
      'Every set adapts to beat your last. Free unlimited iPhone strength logging with zero account wall, live bar plate math, muscle map, and 5-app CSV import.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Surpass adaptive strength and hypertrophy instrument for iPhone',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Surpass — Get stronger. Every session.',
    description:
      'Every set adapts to beat your last. Free unlimited iPhone strength logging with zero account wall, live bar plate math, muscle map, and 5-app CSV import.',
    images: [
      {
        url: '/og-image.png',
        alt: 'Surpass adaptive strength and hypertrophy instrument for iPhone',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    types: {
      'application/rss+xml': 'https://jacked.coach/feed.xml',
    },
  },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/surpass-app-icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="alternate" type="application/rss+xml" title="Surpass training library RSS feed" href="/feed.xml" />
        <meta name="apple-itunes-app" content="app-id=6757132605, affiliate-data=pt=128406689&ct=smart_banner&mt=8" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(a){var c=/bot|crawler|spider|Google-InspectionTool/i.test(a);var t=/Macintosh/.test(a)&&navigator.maxTouchPoints>1;var s=c?null:/iPhone|iPad|iPod/.test(a)||t?'ios':/Macintosh/.test(a)?'mac':null;if(s){document.documentElement.dataset.store=s;}})(navigator.userAgent);",
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <WebAnalytics />
        <Script src="/surpass-analytics.js" strategy="afterInteractive" />
        <header className="site-header">
          <nav className="site-header-nav" aria-label="Primary navigation">
            <Link href="/" className="site-header-logo" aria-label="Surpass home">
              <img
                src="/surpass-icon.png"
                alt=""
                width="24"
                height="24"
                className="site-header-mark"
              />
              <span>SURPASS</span>
            </Link>
            <div className="site-header-links site-header-desktop-links">
              <Link href="/#hiw" className="site-header-link" data-nav-section="how_it_works">
                How it works
              </Link>
              <Link href="/research" className="site-header-link site-header-link-lab" data-nav-section="research_lab">
                <span className="site-header-lab-dot" aria-hidden="true" />
                Research Lab
              </Link>
              <Link href="/exercises" className="site-header-link" data-nav-section="exercises">
                Exercises
              </Link>
              <Link href="/tools" className="site-header-link" data-nav-section="tools">
                Tools
              </Link>
              <Link href="/blog" className="site-header-link" data-nav-section="training_library">
                Library
              </Link>
              <a
                href={buildAppStoreUrl('surpass_coach')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Surpass on iPhone"
                className="site-header-cta site-header-cta-desktop"
                data-global-cta="header"
                data-app-store-placement="header"
                data-copy-version="header_promise_v1"
              >
                Start free
              </a>
            </div>
            <div className="site-header-mobile-actions">
              <a
                href={buildAppStoreUrl('surpass_coach_mobile')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Surpass on iPhone"
                className="site-header-cta site-header-cta-mobile"
                data-global-cta="header_mobile"
                data-app-store-placement="header_mobile"
                data-copy-version="header_promise_v1"
              >
                Start free
              </a>
              <details className="site-header-menu">
                <summary className="site-header-menu-toggle" aria-label="Open navigation">
                  Menu
                </summary>
                <div className="site-header-menu-panel">
                  <Link href="/#hiw" className="site-header-link" data-nav-section="how_it_works">
                    How it works
                  </Link>
                  <Link href="/research" className="site-header-link site-header-link-lab" data-nav-section="research_lab">
                    <span className="site-header-lab-dot" aria-hidden="true" />
                    Research Lab
                  </Link>
                  <Link href="/programs" className="site-header-link" data-nav-section="programs">
                    Programs
                  </Link>
                  <Link href="/exercises" className="site-header-link" data-nav-section="exercises">
                    Exercises
                  </Link>
                  <Link href="/muscles" className="site-header-link">
                    Muscles
                  </Link>
                  <Link href="/tools" className="site-header-link" data-nav-section="tools">
                    Tools
                  </Link>
                  <Link href="/blog" className="site-header-link" data-nav-section="training_library">
                    Training Library
                  </Link>
                  <Link href="/about" className="site-header-link" data-nav-section="about">
                    About
                  </Link>
                  <Link href="/support" className="site-header-link" data-nav-section="support">
                    Support
                  </Link>
                </div>
              </details>
            </div>
          </nav>
        </header>
        <main id="main-content" tabIndex={-1} className="site-main">
          {children}
        </main>
        <footer className="site-footer" style={{ color: '#808A99' }}>
          <div className="site-footer-inner">
            <div className="site-footer-top">
              <Link href="/" className="site-footer-brand">
                <img
                  src="/surpass-icon.png"
                  alt=""
                  width="22"
                  height="22"
                  className="site-header-mark"
                />
                <span>SURPASS</span>
              </Link>
              <p className="site-footer-tagline">
                Get stronger. Every session. Every set adapts to beat your last.
              </p>
            </div>
            <div className="site-footer-links">
              <Link href="/research" className="site-footer-link">
                Research Lab
              </Link>
              <Link href="/methodology" className="site-footer-link">
                Methodology
              </Link>
              <Link href="/workout-tracker" className="site-footer-link">
                Workout tracker
              </Link>
              <Link href="/progressive-overload" className="site-footer-link">
                Progressive overload
              </Link>
              <Link href="/hypertrophy-app" className="site-footer-link">
                Hypertrophy app
              </Link>
              <Link href="/import-workout-history" className="site-footer-link">
                Import CSV
              </Link>
              <Link href="/surpass-vs-hevy" className="site-footer-link">
                Surpass vs Hevy
              </Link>
              <Link href="/hevy-alternative" className="site-footer-link">
                Hevy alternative
              </Link>
              <Link href="/strong-alternative" className="site-footer-link">
                Strong alternative
              </Link>
              <Link href="/programs" className="site-footer-link">
                Programs
              </Link>
              <Link href="/doggcrapp-training" className="site-footer-link">
                Doggcrapp guide
              </Link>
              <Link href="/most-attractive-male-muscles" className="site-footer-link">
                Attractive muscles study
              </Link>
              <Link href="/exercises" className="site-footer-link">
                Exercises
              </Link>
              <Link href="/muscles" className="site-footer-link">
                Muscles
              </Link>
              <Link href="/tools" className="site-footer-link">
                Tools
              </Link>
              <Link href="/blog" className="site-footer-link">
                Training Library
              </Link>
              <Link href="/about" className="site-footer-link">
                About
              </Link>
              <Link href="/press" className="site-footer-link">
                Press Kit
              </Link>
              <Link href="/support" className="site-footer-link">
                Support
              </Link>
              <Link href="/accessibility/" className="site-footer-link">
                Accessibility
              </Link>
              <Link href="/privacy" className="site-footer-link">
                Privacy
              </Link>
              <Link href="/terms" className="site-footer-link">
                Terms
              </Link>
            </div>
            <p className="site-footer-copy">© 2027 Surpass. Adaptive strength &amp; hypertrophy instrument for iPhone.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
