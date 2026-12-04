import Link from 'next/link'

const pageUrl = 'https://jacked.coach/about/'

export const metadata = {
  title: 'About',
  description:
    'Surpass is an adaptive hypertrophy tracker for iPhone built by Donncha O’Toole. Fast set logging, next-set targets, weekly muscle coverage, and local-first privacy.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'About Surpass',
    description:
      'Built by Donncha O’Toole for lifters who want measurable muscle growth on iPhone with fast set logging and zero mandatory accounts.',
    url: pageUrl,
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
    title: 'About Surpass',
    description:
      'Built by Donncha O’Toole for lifters who want measurable muscle growth on iPhone with fast set logging and zero mandatory accounts.',
    images: ['/og-image.png'],
  },
}

const appStoreUrl = 'https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=surpass_coach_about&mt=8'

const aboutSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      name: 'About Surpass',
      url: pageUrl,
      mainEntity: { '@id': `${pageUrl}#org` },
    },
    {
      '@type': 'Organization',
      '@id': `${pageUrl}#org`,
      name: 'Surpass',
      url: 'https://jacked.coach/',
      logo: 'https://jacked.coach/icon-512.png',
      founder: { '@id': `${pageUrl}#founder` },
      sameAs: ['https://apps.apple.com/app/id6757132605'],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        url: 'https://jacked.coach/support/',
      },
    },
    {
      '@type': 'Person',
      '@id': `${pageUrl}#founder`,
      name: "Donncha O'Toole",
      jobTitle: 'Creator of Surpass',
      url: pageUrl,
      worksFor: { '@id': `${pageUrl}#org` },
    },
  ],
}

export default function About() {
  return (
    <div style={{ background: '#050507', color: '#F2F4F8', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />

      <section style={{ width: 'min(920px, calc(100% - 32px))', margin: '0 auto', padding: '64px 0 84px' }}>
        <p style={{ margin: '0 0 12px', color: '#FFD60A', fontSize: '0.84rem', fontWeight: 700 }}>
          About Surpass
        </p>
        <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.4rem)', lineHeight: 0.98, fontWeight: 850, margin: '0 0 22px', letterSpacing: '-0.025em' }}>
          Built for lifters who care about the next set.
        </h1>

        <p style={{ fontSize: '1.14rem', lineHeight: 1.7, color: '#A8B3C2', margin: '0 0 32px', maxWidth: '68ch' }}>
          Surpass is an iPhone hypertrophy tracker focused on one job: tell you the exact weight and reps to beat today — and why — without slowing down between sets or locking routines behind an account wall.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', margin: '28px 0 40px' }}>
          {[
            ['Clear next-set targets', 'See what you lifted last time alongside today’s adaptive load and rep target across 9 progression systems.'],
            ['Fast set logging', 'Use a custom keypad with inline plates per side, +5/-5 bumps, optional RIR, and a Lock Screen rest timer that never stops your music.'],
            ['Weekly muscle coverage', 'Track hard working sets across every muscle group, adjust sessions with Gym Profiles or Time-Crunch mode, and trigger one-tap deloads.'],
            ['Local-first & 5-app CSV', 'Import full history from Hevy, Strong, FitNotes, JEFIT, or Boostcamp on device. Keep unlimited routines free with private iCloud sync.'],
          ].map(([title, copy]) => (
            <div key={title} style={{ padding: '22px', borderRadius: '14px', border: '1px solid #2A2E38', background: '#12141A' }}>
              <h2 style={{ fontSize: '1.08rem', margin: '0 0 8px', color: '#F2F4F8' }}>{title}</h2>
              <p style={{ margin: 0, color: '#A8B3C2', lineHeight: 1.62, fontSize: '0.96rem' }}>{copy}</p>
            </div>
          ))}
        </div>

        <section style={{ padding: '28px', borderRadius: '16px', border: '1px solid #2A2E38', background: '#12141A', marginBottom: '28px' }}>
          <p style={{ margin: '0 0 8px', color: '#FFD60A', fontSize: '0.84rem', fontWeight: 700 }}>Creator</p>
          <h2 style={{ margin: '0 0 12px', fontSize: '1.65rem', lineHeight: 1.15, color: '#F2F4F8' }}>Donncha O&apos;Toole</h2>
          <p style={{ margin: '0 0 12px', color: '#A8B3C2', lineHeight: 1.7 }}>
            Surpass is designed, engineered, and maintained independently by Donncha O&apos;Toole. Every training calculator, progression model overview, and guide in the{' '}
            <Link href="/blog" style={{ color: '#FFD60A' }}>Training Library</Link> is built to support the same practical rule used inside the app: make progressive overload legible while you are still holding the barbell.
          </p>
          <p style={{ margin: 0, color: '#A8B3C2', lineHeight: 1.7 }}>
            Questions or bug reports go straight to support via the{' '}
            <Link href="/support" style={{ color: '#FFD60A' }}>Support page</Link>. You can also read our{' '}
            <Link href="/methodology" style={{ color: '#FFD60A' }}>Calculator Methodology</Link>.
          </p>
        </section>

        <section style={{ padding: '32px', background: '#1A1D24', border: '1px solid #2A2E38', color: '#F2F4F8', borderRadius: '18px' }}>
          <h2 style={{ margin: '0 0 10px', fontSize: '1.85rem', lineHeight: 1.1 }}>Try Surpass on iPhone</h2>
          <p style={{ margin: '0 0 22px', color: '#A8B3C2', lineHeight: 1.68 }}>
            Free unlimited logging, unlimited routines, inline bar math, and 5-app CSV import—no account required. Surpass Pro ($7.99/mo, $39.99/yr, or $99.99 lifetime) unlocks full adaptive progression and weekly muscle coverage planning.
          </p>
          <a
            href={appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-global-cta="about_final"
            data-app-store-placement="about_final"
            data-copy-version="about_promise_v1"
            aria-label="Start free with Surpass on iPhone"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '48px',
              padding: '0 22px',
              background: '#FFD60A',
              color: '#050507',
              borderRadius: '10px',
              textDecoration: 'none',
              fontWeight: 800,
            }}
          >
            Start free on iPhone
          </a>
        </section>
      </section>
    </div>
  )
}
