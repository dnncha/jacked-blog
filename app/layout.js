import Link from 'next/link'
import Script from 'next/script'
import { Geist, Geist_Mono } from 'next/font/google'
import WebAnalytics from './components/WebAnalytics'

const geistSans = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://jacked.coach'),
  title: {
    default: 'Surpass — Adaptive Hypertrophy Tracker for iPhone',
    template: '%s | Surpass',
  },
  description:
    'The fast gym log for iPhone that tells you the exact weight to beat — and why. Adaptive targets, plate math, muscle map, and 5-app CSV import.',
  authors: [{ name: "Donncha O'Toole", url: 'https://jacked.coach/about/' }],
  creator: "Donncha O'Toole",
  publisher: 'Surpass',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jacked.coach',
    siteName: 'Surpass',
    title: 'Surpass — Adaptive Hypertrophy Tracker for iPhone',
    description:
      'Get bigger on purpose. Free unlimited iPhone gym logging with no account wall, plate math, muscle map, and 5-app CSV import.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Surpass adaptive hypertrophy tracker for iPhone',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Surpass — Adaptive Hypertrophy Tracker for iPhone',
    description:
      'Get bigger on purpose. Free unlimited iPhone gym logging with no account wall, plate math, muscle map, and 5-app CSV import.',
    images: ['/og-image.png'],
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
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="alternate" type="application/rss+xml" title="Surpass training library RSS feed" href="/feed.xml" />
        <meta name="apple-itunes-app" content="app-id=6757132605, affiliate-data=pt=128406689&ct=smart_banner&mt=8" />
        <style
          dangerouslySetInnerHTML={{
            __html: `
          *, *::before, *::after {
            box-sizing: border-box;
          }
          :root {
            --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
          }
          .skip-link {
            position: absolute;
            left: -9999px;
            top: auto;
            width: 1px;
            height: 1px;
            overflow: hidden;
          }
          .skip-link:focus-visible {
            position: fixed;
            left: 16px;
            top: 16px;
            z-index: 200;
            width: auto;
            height: auto;
            padding: 8px 16px;
            border-radius: 8px;
            background: #FFD60A;
            color: #11100C;
            font-weight: 500;
            text-decoration: none;
            outline: 2px solid #EDEEEF;
          }
          .site-header {
            position: sticky;
            top: 0;
            z-index: 100;
            padding: 0 24px;
            background: rgba(12, 13, 15, 0.88);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border-bottom: 1px solid rgba(237, 238, 240, 0.08);
          }
          .site-header-nav {
            width: min(1160px, 100%);
            min-height: 60px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 24px;
          }
          .site-header-logo {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            color: #EDEEEF;
            text-decoration: none;
            font-size: 1rem;
            font-weight: 600;
            letter-spacing: -0.02em;
            line-height: 1;
          }
          .site-header-logo::before {
            content: '';
            width: 8px;
            height: 8px;
            border-radius: 2px;
            background: #FFD60A;
            flex-shrink: 0;
          }
          .site-header-links {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 4px;
          }
          .site-header-mobile-actions {
            display: none;
            align-items: center;
            gap: 8px;
            margin-left: auto;
          }
          .site-header-link {
            padding: 8px 12px;
            color: #A1A4AB;
            text-decoration: none;
            font-size: 0.875rem;
            font-weight: 400;
            border-radius: 8px;
            transition: color 150ms var(--ease-out), background-color 150ms var(--ease-out);
          }
          :focus-visible {
            outline: 2px solid #FFD60A;
            outline-offset: 2px;
          }
          .site-header-link:hover,
          .site-header-link:focus-visible {
            color: #EDEEEF;
            background-color: rgba(237, 238, 240, 0.06);
          }
          .site-header-cta {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-height: 36px;
            padding: 0 16px;
            margin-left: 8px;
            color: #11100C;
            background-color: #FFD60A;
            border: 1px solid #FFD60A;
            border-radius: 8px;
            text-decoration: none;
            font-size: 0.875rem;
            font-weight: 500;
            white-space: nowrap;
            transition: background-color 150ms var(--ease-out), transform 150ms var(--ease-out);
          }
          .site-header-cta:hover,
          .site-header-cta:focus-visible {
            background-color: #F2CB05;
          }
          .site-header-cta:active {
            transform: scale(0.98);
          }
          .site-header-cta:focus-visible {
            outline: 2px solid #EDEEEF;
          }
          .site-header-cta-mobile { display: none; }
          .site-header-menu { position: relative; }
          .site-header-menu summary { list-style: none; }
          .site-header-menu summary::-webkit-details-marker { display: none; }
          .site-header-menu-toggle {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-height: 36px;
            padding: 0 12px;
            border: 1px solid rgba(237, 238, 240, 0.12);
            border-radius: 8px;
            color: #EDEEEF;
            background: #141518;
            cursor: pointer;
            font-size: 0.875rem;
            font-weight: 500;
            transition: background-color 150ms var(--ease-out), border-color 150ms var(--ease-out);
          }
          .site-header-menu-toggle:hover {
            background: #1C1D22;
            border-color: rgba(237, 238, 240, 0.2);
          }
          .site-header-menu-toggle:focus-visible {
            outline: 2px solid #FFD60A;
            outline-offset: 2px;
          }
          .site-header-menu-panel {
            position: absolute;
            top: calc(100% + 8px);
            right: 0;
            z-index: 110;
            display: grid;
            gap: 2px;
            min-width: 220px;
            padding: 8px;
            border: 1px solid rgba(237, 238, 240, 0.1);
            border-radius: 12px;
            background: #141518;
          }
          .site-header-menu-panel .site-header-link {
            display: block;
            padding: 10px 12px;
            color: #EDEEEF;
            font-size: 0.875rem;
          }
          .site-header-menu-panel .site-header-link:hover,
          .site-header-menu-panel .site-header-link:focus-visible {
            background: #1C1D22;
          }
          .site-footer-link {
            color: #A1A4AB;
            text-decoration: none;
            font-size: 0.875rem;
            font-weight: 400;
            transition: color 150ms var(--ease-out);
          }
          .site-footer-link:hover,
          .site-footer-link:focus-visible {
            color: #EDEEEF;
          }
          @media (max-width: 760px) {
            .site-header { padding: 0 16px; }
            .site-header-nav { min-height: 56px; gap: 12px; }
            .site-header-desktop-links { display: none; }
            .site-header-mobile-actions { display: flex; }
            .site-header-cta-mobile { display: inline-flex; min-height: 40px; padding: 0 12px; margin-left: 0; font-size: 0.8125rem; }
            .site-header-menu-toggle { min-height: 40px; }
            .site-header-menu-panel .site-header-link { padding: 12px; }
          }
        `,
          }}
        />
      </head>
      <body
        style={{
          margin: 0,
          fontFamily:
            'var(--font-sans), -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
          lineHeight: 1.55,
          color: '#EDEEEF',
          backgroundColor: '#0C0D0F',
          WebkitFontSmoothing: 'antialiased',
        }}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <WebAnalytics />
        <Script src="/surpass-analytics.js" strategy="lazyOnload" />
        <header className="site-header">
          <nav className="site-header-nav" aria-label="Primary navigation">
            <Link href="/" className="site-header-logo">
              Surpass
            </Link>
            <div className="site-header-links site-header-desktop-links">
              <Link href="/#hiw" className="site-header-link" data-nav-section="how_it_works">
                How it works
              </Link>
              <Link href="/research" className="site-header-link" data-nav-section="research">
                Research Lab
              </Link>
              <Link href="/programs" className="site-header-link" data-nav-section="programs">
                Programs
              </Link>
              <Link href="/exercises" className="site-header-link" data-nav-section="exercises">
                Exercises
              </Link>
              <Link href="/tools" className="site-header-link" data-nav-section="tools">
                Tools
              </Link>
              <Link href="/blog" className="site-header-link" data-nav-section="training_library">
                Training Library
              </Link>
              <Link href="/about" className="site-header-link site-header-optional" data-nav-section="about">
                About
              </Link>
              <Link href="/support" className="site-header-link site-header-optional" data-nav-section="support">
                Support
              </Link>
              <a
                href="https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=surpass_coach&mt=8"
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
                href="https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=surpass_coach_mobile&mt=8"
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
                  <Link href="/research" className="site-header-link" data-nav-section="research">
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
        <main
          id="main-content"
          tabIndex={-1}
          style={{
            margin: '0 auto',
            padding: 0,
            minHeight: 'calc(100vh - 200px)',
            backgroundColor: '#0C0D0F',
          }}
        >
          {children}
        </main>
        <footer
          style={{
            backgroundColor: '#0C0D0F',
            borderTop: '1px solid rgba(237, 238, 240, 0.08)',
            color: '#808A99',
            padding: '40px 24px',
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px 20px', flexWrap: 'wrap', marginBottom: '16px', maxWidth: '960px', marginInline: 'auto' }}>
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
            <Link href="/exercises" className="site-footer-link">
              Exercises
            </Link>
            <Link href="/muscles" className="site-footer-link">
              Muscles
            </Link>
            <Link href="/tools" className="site-footer-link">
              Tools
            </Link>
            <Link href="/methodology" className="site-footer-link">
              Methodology
            </Link>
            <Link href="/research" className="site-footer-link">
              Research Lab
            </Link>
            <Link href="/blog" className="site-footer-link">
              Training Library
            </Link>
            <Link href="/press" className="site-footer-link">
              Press Kit
            </Link>
            <Link href="/support" className="site-footer-link">
              Support
            </Link>
            <Link href="/privacy" className="site-footer-link">
              Privacy
            </Link>
            <Link href="/terms" className="site-footer-link">
              Terms
            </Link>
          </div>
          <p style={{ margin: 0, fontSize: '0.8125rem' }}>© 2026 Surpass. Adaptive hypertrophy tracker for iPhone.</p>
        </footer>
      </body>
    </html>
  )
}
