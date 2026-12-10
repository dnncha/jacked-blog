import Link from 'next/link'

export default function LegalPage({ title, intro, updated, children, links = true }) {
  return (
    <div style={{ background: '#050507', color: '#F2F4F8', minHeight: '100vh' }}>
      <style>{`
        .static-page a {
          color: #FFD60A;
          text-decoration: none;
          font-weight: 700;
        }

        .static-page a:hover {
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .static-page h2 {
          margin: 2.35rem 0 0.65rem;
          color: #F2F4F8;
          font-size: 1.25rem;
          line-height: 1.25;
        }

        .static-page h3 {
          margin: 0 0 0.45rem;
          color: #F2F4F8;
          font-size: 1.02rem;
        }

        .static-page p,
        .static-page li {
          color: #A8B3C2;
          line-height: 1.7;
        }

        .static-page ul {
          margin: 0.75rem 0 1.25rem;
          padding-left: 1.2rem;
        }

        .static-card {
          border: 1px solid #2A2E38;
          border-radius: 14px;
          background: #12141A;
          padding: 22px;
        }

        .static-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          margin-top: 22px;
        }

        .static-note {
          margin: 30px 0 0;
          padding: 24px;
          border: 1px solid #2A2E38;
          border-radius: 14px;
          background: #12141A;
        }

        @media (max-width: 720px) {
          .static-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
      <section className="static-page" style={{ width: 'min(860px, calc(100% - 32px))', margin: '0 auto', padding: '56px 0 82px' }}>
        <Link href="/" style={{ display: 'inline-flex', marginBottom: '24px', color: '#A8B3C2', fontSize: '0.92rem' }}>
          Back to Surpass
        </Link>
        <h1 style={{ margin: 0, color: '#F2F4F8', fontSize: 'clamp(2.4rem, 6vw, 4.4rem)', lineHeight: 0.98, fontWeight: 850, letterSpacing: '-0.025em' }}>
          {title}
        </h1>
        {updated && <p style={{ margin: '14px 0 0', color: '#808A99', fontSize: '0.92rem', fontWeight: 650 }}>{updated}</p>}
        {intro && (
          <p style={{ maxWidth: '720px', margin: '20px 0 0', color: '#A8B3C2', fontSize: '1.1rem', lineHeight: 1.68 }}>
            {intro}
          </p>
        )}
        <div style={{ marginTop: '34px' }}>{children}</div>
        {links && (
          <div className="static-note">
            <h2 style={{ marginTop: 0 }}>Need something else?</h2>
            <p style={{ marginBottom: 0 }}>
              Go to <Link href="/support">Support</Link>, read the <Link href="/privacy">Privacy Policy</Link>, or review the <Link href="/terms">Terms of Service</Link>.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
