import { buildAppStoreUrl } from '../campaign.mjs'
import DesktopQrHandoff from '../components/DesktopQrHandoff'

const APP_STORE_URL = buildAppStoreUrl('press_kit')

export const metadata = {
  title: 'Press and Creator Kit',
  description: 'Surpass product facts, 6.0 screenshots, brand marks, pricing, and CSV import details for editorial and creator coverage.',
  alternates: { canonical: 'https://jacked.coach/press/' },
  openGraph: {
    title: 'Surpass Press and Creator Kit',
    description: 'Product facts and downloadable iPhone app screenshots for Surpass, an adaptive hypertrophy tracker for iPhone.',
    url: 'https://jacked.coach/press/',
    images: [{
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'Surpass workout tracker for iPhone',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Surpass Press and Creator Kit',
    description: 'Product facts and downloadable iPhone app screenshots for Surpass, an adaptive hypertrophy tracker for iPhone.',
    images: ['/og-image.png'],
  },
}

const facts = [
  ['Platform', 'Native iPhone and iPad app (iOS 17+)'],
  ['Pricing', 'Free unlimited logging & routines; Surpass Pro $7.99/mo, $39.99/yr, or $99.99 lifetime'],
  ['Account & privacy', 'No account required; workout history is stored locally on the iPhone with private iCloud sync'],
  ['Progression', 'Progression options include Double Progression, RIR-Based, Wave Loading, 5/3/1, GZCLP, and Doggcrapp'],
  ['Workout flow', 'Inline plate math, optional RIR, Lock Screen timer (music-safe), Gym Profiles, and Time-Crunch'],
  ['Imports', 'On-device CSV import with preview from Hevy, Strong, FitNotes, JEFIT, and Boostcamp'],
]

const screens = [
  {
    title: 'Strength plans that adapt every set',
    copy: '17 structured plans calibrated on real lifts, with previous set and today’s adaptive target side-by-side.',
    image: '/marketing/screens/surpass-01-960.webp',
    imageAlt: 'Surpass 6.0 preview showing adaptive strength plans and active workout logger',
  },
  {
    title: 'Zero bar math',
    copy: 'Color-coded Olympic barbell sleeve inline on every set with custom gym plate inventory.',
    image: '/marketing/screens/surpass-02-960.webp',
    imageAlt: 'Surpass 6.0 preview showing the color-coded Olympic plate loader',
  },
  {
    title: 'Adapts to your biology',
    copy: 'Front and back weekly muscle coverage map with priority hard-set tracking across 14 muscles.',
    image: '/marketing/screens/surpass-03-960.webp',
    imageAlt: 'Surpass 6.0 preview showing the weekly muscle coverage map',
  },
  {
    title: 'Performance telemetry cockpit',
    copy: 'Calibrated Strength Score, ACWR workload corridor, weekly tonnage, density, and RIR zone.',
    image: '/marketing/screens/surpass-04-960.webp',
    imageAlt: 'Surpass 6.0 preview of the Performance Telemetry cockpit with ACWR workload ratio',
  },
  {
    title: 'Watch your 1RM climb',
    copy: 'Personal 1RM–12RM load matrix, smooth estimated 1RM curves, and per-lift progression breakdowns.',
    image: '/marketing/screens/surpass-05-960.webp',
    imageAlt: 'Surpass 6.0 preview showing Estimated 1RM chart and Rep-Max Load Matrix',
  },
  {
    title: 'Judge the numbers',
    copy: 'Today screen organized by Gym Profile and Short on Time scaling, with 60-second 5-app CSV import.',
    image: '/marketing/screens/surpass-06-960.webp',
    imageAlt: 'Surpass 6.0 preview of the Today screen with Gym Profile and Push A split',
  },
]

const buttonStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '48px',
  padding: '0 20px',
  borderRadius: '10px',
  textDecoration: 'none',
  fontWeight: 800,
}

export default function PressPage() {
  return (
    <div style={{ background: '#050507', color: '#F2F4F8', minHeight: '100vh' }}>
      <section style={{ width: 'min(1120px, calc(100% - 32px))', margin: '0 auto', padding: '56px 0 84px' }}>
        <p style={{ margin: '0 0 14px', color: '#FFD60A', fontSize: '0.84rem', fontWeight: 700 }}>
          Press and creator kit
        </p>
        <h1 style={{ maxWidth: '880px', margin: '0 0 20px', fontSize: 'clamp(2.5rem, 6vw, 4.8rem)', fontWeight: 850, letterSpacing: '-0.025em', lineHeight: 0.98 }}>
          Get stronger. Every session.
        </h1>
        <p style={{ maxWidth: '720px', margin: '0 0 28px', color: '#A8B3C2', fontSize: 'clamp(1.04rem, 2vw, 1.24rem)', lineHeight: 1.65 }}>
          Surpass is the fast gym log for iPhone that tells you the exact weight to beat — and why. Built with local-first iCloud sync and zero mandatory accounts.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '56px' }}>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-global-cta="press_kit_hero"
            data-app-store-placement="press_kit_hero"
            data-copy-version="press_promise_v1"
            aria-label="Start free with Surpass on iPhone"
            style={{ ...buttonStyle, color: '#050507', background: '#FFD60A' }}
          >
            Start free on iPhone
          </a>
          <a href="#clips" style={{ ...buttonStyle, color: '#F2F4F8', background: '#12141A', border: '1px solid #2A2E38' }}>
            See product screens
          </a>
          <DesktopQrHandoff
            url={APP_STORE_URL}
            title="Scan on iPhone"
            caption="Open Surpass directly in the App Store"
          />
        </div>

        <section aria-labelledby="training-demo" style={{ maxWidth: '740px', marginBottom: '56px', lineHeight: 1.65 }}>
          <h2 id="training-demo">Show 12 weeks of lifting in 20 seconds</h2>
          <p>Open the free training report and tap “Try example data”. Show the weekly bars, then select “Gains” to compare two sets at the same weight. Switch to “Repeated 3×” to show the bench press at 80 kg for eight reps three times in a row.</p>
          <p>Keep the example label visible when recording. With your own Hevy or Strong export, you can share just the card and keep lift names and weights private.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center', margin: '24px 0' }}>
            <video controls playsInline preload="metadata" width="270" height="480" aria-label="Example training report showing weekly sets, rep gains and repeated results" style={{ maxWidth: '100%', height: 'auto', borderRadius: '12px' }} src="/marketing/surpass-training-report.mp4" />
            <div style={{ flex: '1 1 240px' }}>
              <p>Vertical MP4 · 1080 × 1920 · 20 seconds · Silent</p>
              <p>The example shows 35 lifting days and 318 weighted sets. Three of nine lifts gained reps at the same weight.</p>
              <a href="/marketing/surpass-training-report.mp4" download="surpass-training-report.mp4" style={{ ...buttonStyle, color: '#050507', background: '#FFD60A' }}>Download the demo</a>
            </div>
          </div>
          <a style={{ color: '#FFD60A', fontWeight: 750 }} href="/training-audit/" data-nav-section="training_audit">Open the training report →</a>
        </section>

        <section aria-labelledby="product-footage" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 'clamp(28px, 5vw, 64px)', alignItems: 'center', marginBottom: '72px' }}>
          <div>
            <p style={{ color: '#FFD60A', fontWeight: 700, fontSize: '0.84rem', margin: '0 0 10px' }}>Hero product screen</p>
            <h2 id="product-footage" style={{ margin: '0 0 14px', fontSize: 'clamp(1.85rem, 3.6vw, 2.8rem)', lineHeight: 1.04, letterSpacing: '-0.025em' }}>High-resolution captures, ready to share.</h2>
            <p style={{ margin: '0 0 24px', color: '#A8B3C2', lineHeight: 1.68 }}>
              These Surpass 6.0 previews use prepared demo data. Check the current App Store listing for features available today.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a
                href="/marketing/screens/surpass-01-960.webp"
                download
                style={{ ...buttonStyle, color: '#050507', background: '#FFD60A' }}
              >
                Download hero screen
              </a>
              <a
                href="/surpass-app-icon.svg"
                download
                style={{ ...buttonStyle, color: '#F2F4F8', background: '#12141A', border: '1px solid #2A2E38' }}
              >
                Download SVG icon
              </a>
            </div>
          </div>
          <img
            src="/marketing/screens/surpass-web-01-640.webp"
            alt="Surpass iPhone workout log showing adaptive target and previous set"
            width={640}
            height={1391}
            style={{ display: 'block', width: 'min(100%, 350px)', height: 'auto', margin: '0 auto', borderRadius: '26px', border: '1px solid #2A2E38', background: '#0A0C10' }}
          />
        </section>

        <section aria-labelledby="product-facts" style={{ marginBottom: '72px' }}>
          <p style={{ color: '#FFD60A', fontWeight: 700, fontSize: '0.84rem', margin: '0 0 10px' }}>Product facts</p>
          <h2 id="product-facts" style={{ margin: '0 0 22px', fontSize: 'clamp(1.85rem, 3.6vw, 2.8rem)', lineHeight: 1.04, letterSpacing: '-0.025em' }}>The short version.</h2>
          <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '12px', margin: 0 }}>
            {facts.map(([label, value]) => (
              <div key={label} style={{ padding: '20px', borderRadius: '14px', border: '1px solid #2A2E38', background: '#12141A' }}>
                <dt style={{ color: '#FFD60A', fontSize: '0.82rem', fontWeight: 750, marginBottom: '6px' }}>{label}</dt>
                <dd style={{ margin: 0, color: '#F2F4F8', lineHeight: 1.55, fontWeight: 600 }}>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="clips" aria-labelledby="short-clips" style={{ marginBottom: '72px', scrollMarginTop: '90px' }}>
          <p style={{ color: '#FFD60A', fontWeight: 700, fontSize: '0.84rem', margin: '0 0 10px' }}>Share-ready screens</p>
          <h2 id="short-clips" style={{ margin: '0 0 12px', fontSize: 'clamp(1.85rem, 3.6vw, 2.8rem)', lineHeight: 1.04, letterSpacing: '-0.025em' }}>Six Surpass 6.0 preview screens.</h2>
          <p style={{ maxWidth: '68ch', margin: '0 0 26px', color: '#A8B3C2', lineHeight: 1.68 }}>
            Every product screen is a Surpass 6.0 capture ready for editorial or creator review.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '16px' }}>
            {screens.map((screen) => (
              <article key={screen.image} style={{ padding: '16px', borderRadius: '18px', border: '1px solid #2A2E38', background: '#12141A' }}>
                <img
                  src={screen.image}
                  alt={screen.imageAlt}
                  width={960}
                  height={2086}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '12px', background: '#0A0C10' }}
                />
                <div style={{ padding: '16px 4px 4px' }}>
                  <h3 style={{ margin: '0 0 6px', fontSize: '1.12rem', lineHeight: 1.25 }}>{screen.title}</h3>
                  <p style={{ margin: '0 0 14px', color: '#A8B3C2', lineHeight: 1.55, fontSize: '0.94rem' }}>{screen.copy}</p>
                  <a href={screen.image} download style={{ color: '#FFD60A', fontWeight: 750, textDecoration: 'none' }}>Download WebP</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="usage-notes" style={{ padding: 'clamp(24px, 5vw, 38px)', background: '#12141A', border: '1px solid #2A2E38', color: '#F2F4F8', borderRadius: '18px' }}>
          <h2 id="usage-notes" style={{ margin: '0 0 12px', fontSize: 'clamp(1.6rem, 3.2vw, 2.3rem)', lineHeight: 1.1 }}>Editorial notes</h2>
          <p style={{ margin: '0 0 12px', color: '#A8B3C2', lineHeight: 1.68 }}>
            The screenshots use prepared demo data and may be cropped or captioned for editorial coverage. Surpass records user-entered training data; it does not provide form coaching from video or guarantee strength or muscle gain.
          </p>
          <p style={{ margin: 0, color: '#A8B3C2', lineHeight: 1.68 }}>
            For interviews, reviewer access, or written responses, reach out via <a href="mailto:support@jacked.coach" style={{ color: '#FFD60A' }}>support@jacked.coach</a>.
          </p>
        </section>
      </section>
    </div>
  )
}
