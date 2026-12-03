import Link from 'next/link'
import Script from 'next/script'
import WebAnalytics from './components/WebAnalytics'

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
    <html lang="en">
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
            left: 14px;
            top: 14px;
            z-index: 200;
            width: auto;
            height: auto;
            padding: 10px 16px;
            border-radius: 10px;
            background: #FFD60A;
            color: #050507;
            font-weight: 800;
            text-decoration: none;
            outline: 2px solid #F2F4F8;
          }
          .site-header {
            position: sticky;
            top: 0;
            z-index: 100;
            padding: 10px 18px;
            background: #0A0C10;
            border-bottom: 1px solid #2A2E38;
          }
          .site-header-nav {
            width: min(1160px, 100%);
            min-height: 52px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 18px;
          }
          .site-header-logo {
            color: #FFD60A;
            text-decoration: none;
            font-size: 1.02rem;
            font-weight: 900;
            letter-spacing: 0.14em;
            line-height: 1;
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
            padding: 9px 10px;
            color: #A8B3C2;
            text-decoration: none;
            font-size: 0.85rem;
            font-weight: 650;
            border-radius: 9px;
            transition: color 140ms ease, background 140ms ease;
          }
          :focus-visible {
            outline: 2px solid #FFD60A;
            outline-offset: 2px;
          }
          .site-header-link:hover,
          .site-header-link:focus-visible {
            color: #F2F4F8;
            background: #1A1D24;
          }
          .site-header-cta {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-height: 40px;
            padding: 0 15px;
            margin-left: 6px;
            color: #050507;
            background: #FFD60A;
            border: 1px solid #FFD60A;
            border-radius: 10px;
            text-decoration: none;
            font-size: 0.84rem;
            font-weight: 800;
            white-space: nowrap;
            transition: background 140ms ease, transform 140ms ease;
          }
          .site-header-cta:hover,
          .site-header-cta:focus-visible {
            background: #ffe047;
            transform: translateY(-1px);
          }
          .site-header-cta:focus-visible {
            outline: 2px solid #F2F4F8;
          }
          .site-header-cta-mobile { display: none; }
          .site-header-menu { position: relative; }
          .site-header-menu summary { list-style: none; }
          .site-header-menu summary::-webkit-details-marker { display: none; }
          .site-header-menu-toggle {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-height: 38px;
            padding: 0 12px;
            border: 1px solid #2A2E38;
            border-radius: 10px;
            color: #F2F4F8;
            background: #12141A;
            cursor: pointer;
            font-size: 0.82rem;
            font-weight: 700;
          }
          .site-header-menu-toggle:focus-visible {
            outline: 2px solid #FFD60A;
            outline-offset: 2px;
          }
          .site-header-menu-panel {
            position: absolute;
            top: calc(100% + 10px);
            right: 0;
            z-index: 110;
            display: grid;
            min-width: 210px;
            padding: 8px;
            border: 1px solid #2A2E38;
            border-radius: 12px;
            background: #12141A;
          }
          .site-header-menu-panel .site-header-link {
            display: block;
            padding: 11px 12px;
            color: #F2F4F8;
            font-size: 0.9rem;
          }
          .site-header-menu-panel .site-header-link:hover,
          .site-header-menu-panel .site-header-link:focus-visible {
            background: #1A1D24;
          }
          @media (max-width: 760px) {
            .site-header { padding: 8px 12px; }
            .site-header-nav { min-height: 48px; gap: 8px; }
            .site-header-desktop-links { display: none; }
            .site-header-mobile-actions { display: flex; }
            .site-header-cta-mobile { display: inline-flex; min-height: 44px; padding: 0 12px; margin-left: 0; font-size: 0.8rem; }
            .site-header-menu-toggle { min-height: 44px; }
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
            '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
          lineHeight: 1.6,
          color: '#F2F4F8',
          backgroundColor: '#050507',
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
              SURPASS
            </Link>
            <div className="site-header-links site-header-desktop-links">
              <Link href="/#hiw" className="site-header-link" data-nav-section="how_it_works">
                How it works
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
            backgroundColor: '#050507',
          }}
        >
          {children}
        </main>
        <footer
          style={{
            backgroundColor: '#0A0C10',
            borderTop: '1px solid #2A2E38',
            color: '#808A99',
            padding: '2.2rem 1.5rem',
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.15rem', flexWrap: 'wrap', marginBottom: '0.95rem' }}>
            <Link href="/workout-tracker" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Workout tracker
            </Link>
            <Link href="/progressive-overload" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Progressive overload
            </Link>
            <Link href="/hypertrophy-app" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Hypertrophy app
            </Link>
            <Link href="/import-workout-history" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Import CSV
            </Link>
            <Link href="/surpass-vs-hevy" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Surpass vs Hevy
            </Link>
            <Link href="/hevy-alternative" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Hevy alternative
            </Link>
            <Link href="/strong-alternative" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Strong alternative
            </Link>
            <Link href="/programs" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Programs
            </Link>
            <Link href="/exercises" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Exercises
            </Link>
            <Link href="/muscles" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Muscles
            </Link>
            <Link href="/tools" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Tools
            </Link>
            <Link href="/methodology" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Methodology
            </Link>
            <Link href="/blog" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Training Library
            </Link>
            <Link href="/press" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Press Kit
            </Link>
            <Link href="/support" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Support
            </Link>
            <Link href="/privacy" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Privacy
            </Link>
            <Link href="/terms" style={{ color: '#A8B3C2', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 650 }}>
              Terms
            </Link>
          </div>
          <p style={{ margin: 0, fontSize: '0.88rem' }}>© 2026 Surpass. Adaptive hypertrophy tracker for iPhone.</p>
        </footer>
      </body>
    </html>
  )
}
