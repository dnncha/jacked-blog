import Link from 'next/link'
import { appStoreUrl } from '../tools/toolData.mjs'

const pageUrl = 'https://jacked.coach/methodology/'
const pageTitle = 'Training Calculator Methodology'
const pageDescription = 'How Surpass turns reps, RIR, rep ranges, recent performance, and weekly hard-set targets into clear next-set guidance with explicit assumptions and privacy limits.'

const principles = [
  {
    number: '01',
    title: 'Start with a valid signal',
    copy: 'A recent set gives the method weight, reps, rep range, and reps in reserve when available. Missing or uncertain inputs reduce confidence instead of being disguised as precision.',
  },
  {
    number: '02',
    title: 'Choose the smallest useful move',
    copy: 'The next action can be add reps, add a small amount of load, hold steady, or reduce the target. The result depends on the range and effort target, not load alone.',
  },
  {
    number: '03',
    title: 'Keep context beside the set',
    copy: 'RIR, recent performance, rest timing, and weekly hard-set coverage make a number more useful than a one-off max estimate.',
  },
]

const methodNotes = [
  ['Next-set guidance', 'The method compares completed reps and RIR with the target range. Reaching the top of the range at the intended effort can justify a small load increase; otherwise, the safer action is usually more reps or the same load.'],
  ['Estimated one-rep max', 'Where the tool needs an e1RM, it combines common formulas such as Epley and Brzycki when the inputs are valid. An estimate is training context, not a tested personal record.'],
  ['RIR and RPE', 'RIR means the clean reps you believe remained. The simple conversion is RPE = 10 − RIR. It is useful only when execution and effort estimates are reasonably consistent.'],
  ['Weekly hard sets', 'The volume checker counts hard working sets by muscle and compares them with the selected target. It is a planning signal, not a direct measurement of muscle growth or recovery.'],
  ['Warm-ups and plates', 'The utility tools solve practical loading decisions from the target weight, bar, available plates, and exercise context. Rounding is made visible when the exact load is not possible.'],
]

const limitations = [
  'A calculator cannot see technique, range of motion, fatigue, pain, sleep, or the actual quality of a set.',
  'RIR is an estimate. High-rep sets, unfamiliar exercises, changing equipment, and inconsistent execution make the estimate noisier.',
  'Strength standards are practical reference points, not official rankings or guarantees of performance.',
  'Training guidance should be adjusted when a movement hurts, a clinician has given different advice, or the input no longer describes the current session.',
]

const faqs = [
  ['Does Surpass claim to predict muscle growth?', 'No. Surpass uses training history, effort, and volume as decision context. The tools do not directly measure muscle growth or guarantee an outcome.'],
  ['Is an estimated 1RM the same as a personal record?', 'No. An e1RM is calculated from a submaximal set. A personal record is a result you actually performed and logged.'],
  ['Are calculator inputs sent to a server?', 'The calculator inputs are handled in the browser. The privacy-safe web analytics contract records only bounded tool and context metadata, not exercise names, weights, reps, RIR, CSV contents, or result numbers.'],
]

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Surpass training methodology' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/og-image.png'],
  },
}

export default function MethodologyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: pageTitle,
        description: pageDescription,
        url: pageUrl,
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jacked.coach/' },
            { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://jacked.coach/tools/' },
            { '@type': 'ListItem', position: 3, name: 'Methodology', item: pageUrl },
          ],
        },
      },
    ],
  }

  return (
    <div style={{ background: '#050507', color: '#F2F4F8', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section style={{ width: 'min(1120px, calc(100% - 32px))', margin: '0 auto', padding: '56px 0 42px' }}>
        <p style={{ margin: '0 0 12px', color: '#FFD60A', fontSize: '0.84rem', fontWeight: 700 }}>
          Surpass / Methodology
        </p>
        <h1 style={{ maxWidth: '860px', margin: 0, fontSize: 'clamp(2.4rem, 6vw, 4.6rem)', lineHeight: 0.98, letterSpacing: '-0.025em', fontWeight: 850 }}>
          A clear method for the next useful decision.
        </h1>
        <p style={{ maxWidth: '720px', margin: '20px 0 0', color: '#A8B3C2', fontSize: 'clamp(1.04rem, 1.8vw, 1.22rem)', lineHeight: 1.65 }}>
          Surpass turns a recent set into training context: what to try next, how hard to take it, and how the work fits the week. This page explains the logic, the assumptions, and where the method stops.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '28px' }}>
          <Link href="/tools" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '48px', padding: '0 20px', borderRadius: '10px', background: '#FFD60A', color: '#050507', textDecoration: 'none', fontWeight: 800 }}>
            Try the free tools
          </Link>
          <a href={appStoreUrl('methodology', 'hero_cta')} target="_blank" rel="noopener noreferrer" data-global-cta="methodology_hero" data-app-store-placement="methodology_hero" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '48px', padding: '0 20px', borderRadius: '10px', border: '1px solid #2A2E38', background: '#12141A', color: '#F2F4F8', textDecoration: 'none', fontWeight: 750 }}>
            Start free on iPhone
          </a>
        </div>
      </section>

      <section style={{ width: 'min(1120px, calc(100% - 32px))', margin: '0 auto', padding: '12px 0 56px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '14px' }}>
          {principles.map((principle) => (
            <article key={principle.number} style={{ padding: '24px', minHeight: '190px', border: '1px solid #2A2E38', borderRadius: '14px', background: '#12141A' }}>
              <p style={{ margin: 0, color: '#FFD60A', fontSize: '0.82rem', fontWeight: 750 }}>{principle.number}</p>
              <h2 style={{ margin: '20px 0 10px', color: '#F2F4F8', fontSize: '1.18rem', lineHeight: 1.22 }}>{principle.title}</h2>
              <p style={{ margin: 0, color: '#A8B3C2', lineHeight: 1.65 }}>{principle.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ width: 'min(920px, calc(100% - 32px))', margin: '0 auto', padding: '10px 0 64px' }}>
        <p style={{ margin: '0 0 10px', color: '#FFD60A', fontSize: '0.84rem', fontWeight: 700 }}>The decision layers</p>
        <h2 style={{ margin: 0, fontSize: 'clamp(1.85rem, 4.2vw, 3rem)', lineHeight: 1.04, letterSpacing: '-0.025em' }}>Useful context beats false precision.</h2>
        <div style={{ marginTop: '28px', borderTop: '1px solid #2A2E38' }}>
          {methodNotes.map(([title, copy]) => (
            <article key={title} style={{ display: 'grid', gridTemplateColumns: 'minmax(150px, 0.38fr) 1fr', gap: '28px', padding: '22px 0', borderBottom: '1px solid #2A2E38' }}>
              <h3 style={{ margin: 0, color: '#F2F4F8', fontSize: '1.05rem' }}>{title}</h3>
              <p style={{ margin: 0, color: '#A8B3C2', lineHeight: 1.68 }}>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ width: 'min(1120px, calc(100% - 32px))', margin: '0 auto', padding: '0 0 64px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          <article style={{ padding: '28px', borderRadius: '16px', border: '1px solid #2A2E38', background: '#1A1D24', color: '#F2F4F8' }}>
            <p style={{ margin: '0 0 10px', color: '#FF8A3D', fontSize: '0.84rem', fontWeight: 750 }}>Assumptions</p>
            <h2 style={{ margin: '0 0 16px', fontSize: '1.85rem', lineHeight: 1.08 }}>The input still matters.</h2>
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#A8B3C2', lineHeight: 1.68 }}>
              {limitations.map((limitation) => <li key={limitation} style={{ marginBottom: '9px' }}>{limitation}</li>)}
            </ul>
          </article>
          <article style={{ padding: '28px', borderRadius: '16px', border: '1px solid #2A2E38', background: '#12141A' }}>
            <p style={{ margin: '0 0 10px', color: '#00FF87', fontSize: '0.84rem', fontWeight: 750 }}>Privacy</p>
            <h2 style={{ margin: '0 0 16px', color: '#F2F4F8', fontSize: '1.85rem', lineHeight: 1.08 }}>The web tool stays local.</h2>
            <p style={{ margin: 0, color: '#A8B3C2', lineHeight: 1.68 }}>
              Calculator inputs are handled in the browser. The site’s optional analytics records only bounded tool and context metadata. It does not send entered exercise names, weights, reps, RIR, bodyweight, CSV contents, email addresses, or result numbers.
            </p>
            <p style={{ margin: '16px 0 0', color: '#A8B3C2', lineHeight: 1.68 }}>
              Read the full <Link href="/privacy" style={{ color: '#FFD60A' }}>Privacy Policy</Link> before using the tools.
            </p>
          </article>
        </div>
      </section>

      <section style={{ width: 'min(920px, calc(100% - 32px))', margin: '0 auto', padding: '0 0 64px' }}>
        <h2 style={{ margin: '0 0 22px', fontSize: 'clamp(1.85rem, 4.2vw, 2.75rem)', lineHeight: 1.05 }}>Common questions</h2>
        <div style={{ display: 'grid', gap: '12px' }}>
          {faqs.map(([question, answer]) => (
            <article key={question} style={{ padding: '20px 22px', border: '1px solid #2A2E38', borderRadius: '14px', background: '#12141A' }}>
              <h3 style={{ margin: '0 0 8px', color: '#F2F4F8', fontSize: '1.05rem' }}>{question}</h3>
              <p style={{ margin: 0, color: '#A8B3C2', lineHeight: 1.65 }}>{answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ width: 'min(920px, calc(100% - 32px))', margin: '0 auto', padding: '0 0 88px' }}>
        <div style={{ padding: '30px', borderRadius: '18px', background: '#12141A', border: '1px solid #2A2E38' }}>
          <p style={{ margin: '0 0 10px', color: '#FFD60A', fontSize: '0.84rem', fontWeight: 750 }}>Put it to work</p>
          <h2 style={{ margin: '0 0 12px', color: '#F2F4F8', fontSize: 'clamp(1.7rem, 3.8vw, 2.5rem)', lineHeight: 1.08 }}>Check the method. Then build with intent.</h2>
          <p style={{ maxWidth: '670px', margin: '0 0 22px', color: '#A8B3C2', lineHeight: 1.68 }}>Use a calculator for one decision, or run the complete session in Surpass with targets, rest timing, history, and progress review together.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <Link href="/tools" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '46px', padding: '0 18px', borderRadius: '10px', background: '#FFD60A', color: '#050507', textDecoration: 'none', fontWeight: 800 }}>
              Explore the training tools
            </Link>
            <Link href="/research/#experiments" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '46px', padding: '0 18px', borderRadius: '10px', border: '1px solid #2A2E38', background: '#1A1D24', color: '#F2F4F8', textDecoration: 'none', fontWeight: 700 }}>
              Inspect Surpass Research Lab
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
