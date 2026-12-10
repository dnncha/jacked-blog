import Link from 'next/link'

export const metadata = {
  title: { absolute: 'Page not found | Surpass' },
  description: 'Find the Surpass workout tracker, training tools, or support you were looking for.',
  robots: {
    index: false,
    follow: true,
  },
}

const APP_STORE_URL = 'https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=surpass_404&mt=8'

export default function NotFound() {
  return (
    <section
      style={{
        width: 'min(920px, calc(100% - 32px))',
        minHeight: '62vh',
        margin: '0 auto',
        padding: 'clamp(72px, 13vw, 150px) 0 90px',
        color: '#F2F4F8',
      }}
    >
      <p style={{ margin: 0, color: '#FFD60A', fontSize: '0.84rem', fontWeight: 700, fontFamily: 'var(--font-mono), monospace' }}>
        Surpass / 404
      </p>
      <h1 style={{ maxWidth: '700px', margin: '14px 0 18px', fontSize: 'clamp(2.8rem, 6.5vw, 5.2rem)', lineHeight: 0.94, letterSpacing: '-0.02em' }}>
        That page missed the set.
      </h1>
      <p style={{ maxWidth: '600px', margin: 0, color: '#A8B3C2', fontSize: '1.08rem', lineHeight: 1.65 }}>
        The link may be old or incomplete. Start at the workout tracker, use a training tool, or open Surpass on iPhone.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 30 }}>
        <Link
          href="/"
          style={{ display: 'inline-flex', alignItems: 'center', minHeight: 50, padding: '0 22px', borderRadius: 999, background: '#FFD60A', color: '#050507', fontWeight: 700, textDecoration: 'none' }}
        >
          Back to Surpass
        </Link>
        <Link
          href="/tools"
          style={{ display: 'inline-flex', alignItems: 'center', minHeight: 50, padding: '0 22px', border: '1px solid #2A2E38', background: '#12141A', borderRadius: 999, color: '#F2F4F8', fontWeight: 600, textDecoration: 'none' }}
        >
          Browse training tools
        </Link>
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-global-cta="404_store"
          data-app-store-placement="not_found"
          style={{ display: 'inline-flex', alignItems: 'center', minHeight: 50, padding: '0 22px', border: '1px solid #2A2E38', background: '#12141A', borderRadius: 999, color: '#FFD60A', fontWeight: 600, textDecoration: 'none' }}
        >
          Get the iPhone app
        </a>
      </div>
    </section>
  )
}
