import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import Link from 'next/link'

const RESEARCH_CSS_VERSION = createHash('sha256')
  .update(readFileSync(path.join(process.cwd(), 'public', 'research.css')))
  .digest('hex')
  .slice(0, 10)

const APP_STORE_RESEARCH_HERO =
  'https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=surpass_coach_research_hero&mt=8'
const APP_STORE_RESEARCH_FINAL =
  'https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=surpass_coach_research_final&mt=8'

const pageUrl = 'https://jacked.coach/research/'
const pageTitle = 'Surpass Research Lab — The Open Hypertrophy Experiment'
const pageDescription =
  'Stop guessing what builds muscle. Surpass Research Lab is building the largest opt-in, real-world N-of-1 hypertrophy experiment inside an iPhone lifting app — shipping stronger on-device models straight back to every lifter.'

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Surpass Research Lab — The Open Hypertrophy Experiment',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/og-image.png'],
  },
}

const thesisCards = [
  {
    index: '01',
    title: 'University studies are stuck at N = 24',
    copy: 'Most hypertrophy debates cite 8-week trials on two dozen college students doing fixed programs. Population averages hide massive individual differences in volume tolerance, recovery speed, and rep response.',
  },
  {
    index: '02',
    title: 'Your body is an N = 1 experiment',
    copy: 'Whether you progress faster on 12 weekly sets or 16, 90-second rest or 3 minutes, or pushing extra reps before adding weight depends on your own recovery curve — not an influencer’s clip.',
  },
  {
    index: '03',
    title: 'Every real set makes the engine sharper',
    copy: 'Opted-in, anonymized trajectories train heavy longitudinal models in the cloud and distill verified, lightweight updates back to every Surpass install — keeping the gym floor 100% offline and instant.',
  },
]

const personalBenefits = [
  {
    kicker: 'Personal clarity',
    title: 'Your own N-of-1 training verdict',
    copy: 'Join bounded 2-week within-user crossover blocks and see what actually accelerates your own lifts and recovery, instead of losing months to conflicting advice.',
  },
  {
    kicker: 'Compounding edge',
    title: 'Stronger models shipped straight to your phone',
    copy: 'As the real-world lifting dataset grows, signed over-the-air model packs upgrade next-set load targets, fatigue detection, and cross-machine swaps for every lifter automatically.',
  },
  {
    kicker: 'Zero friction',
    title: 'Instant and offline under the bar',
    copy: 'Live set targets run in under a millisecond on your iPhone. Study blocks never mutate your saved templates, never add mid-workout surveys, and stay 1-tap overridable.',
  },
  {
    kicker: 'Founding cohort',
    title: 'Start Wave 1 with months of baseline ready',
    copy: 'Lifters who download Surpass now and import their Hevy, Strong, FitNotes, JEFIT, or Boostcamp CSV enter Wave 1 with clean multi-month history already calibrated on device.',
  },
]

const waveOneStudies = [
  {
    code: 'study_volume_dose_v1',
    status: 'Wave 1 protocol',
    title: 'Weekly Volume Dose Crossover',
    copy: 'Tests whether adding +1.5 to +2.0 hard sets per week on a chosen priority muscle outperforms holding baseline volume across paired 2-week blocks — delivered as temporary session-only bonus sets so saved templates stay untouched.',
    arms: 'Hold baseline vs +1.5–2.0 sets',
    window: 'Paired 2-week crossover',
    safety: 'Capped below fatigue ceiling',
  },
  {
    code: 'study_rest_interval_v1',
    status: 'Wave 1 protocol',
    title: 'Rest Interval Crossover',
    copy: 'Settles the short-vs-long rest debate on your own exercises by pairing shorter and longer rest targets directly inside the Lock Screen timer and measuring rep retention and session-to-session progression velocity.',
    arms: '90s vs 150s iso · 150s vs 210s comp',
    window: 'Paired 2-week crossover',
    safety: 'Bounded 60–240s, 1-tap skip',
  },
  {
    code: 'study_ceiling_progression_v1',
    status: 'Wave 1 protocol',
    title: 'Rep-Ceiling Progression Crossover',
    copy: 'Compares adding the next equipment increment immediately at the top of your rep range versus pushing +1 to +2 extra reps before jumping weight — revealing which trigger drives faster sustained e1RM gains without stalling.',
    arms: '+1 increment vs +1–2 ceiling reps',
    window: 'Paired 2-week crossover',
    safety: 'Max +1 jump · auto-rollback on stall',
  },
]

const privacyGuarantees = [
  {
    kicker: '01 · Consent',
    title: 'Off by default, zero surprise uploads',
    copy: 'Contributing workout trajectories and enrolling in any study track are strictly opt-in. Your training log remains private on device and in your personal iCloud by default.',
  },
  {
    kicker: '02 · Anonymity',
    title: 'Zero accounts, zero PII on the wire',
    copy: 'No email, no name, no GPS coordinates, no gym names, no workout notes, and no raw HealthKit uploads. Submissions use a random device-only contributor ID.',
  },
  {
    kicker: '03 · Integrity',
    title: 'Hardware-attested data & signed model packs',
    copy: 'Production submissions are protected with Apple App Attest so spoofed scripts cannot poison studies, and every over-the-air model pack is Ed25519-signed and sanity-checked on device before activation.',
  },
  {
    kicker: '04 · Control',
    title: '1-tap remote deletion & bundled fallback',
    copy: 'Delete your contributed trajectory remotely in one tap at any time, inspect sample payloads before opting in, or pin the bundled on-device baseline weights whenever you want.',
  },
]

const joinSteps = [
  {
    num: 'STEP 01',
    title: 'Download Surpass free on iPhone',
    copy: 'Get unlimited workout logging, unlimited routines, inline plate math, and Lock Screen rest timers free forever — with zero account wall.',
  },
  {
    num: 'STEP 02',
    title: 'Import your history in 60 seconds',
    copy: 'Bring years of sets from Hevy, Strong, FitNotes, JEFIT, or Boostcamp so your exercise baselines and progression curves are already live on device.',
  },
  {
    num: 'STEP 03',
    title: 'Train now, opt into Wave 1 when it opens',
    copy: 'Every session you log today builds your personal baseline. When Research Lab Wave 1 goes live in-app, founding lifters can opt into any study track in one tap.',
  },
]

export default function ResearchLabPage() {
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
            { '@type': 'ListItem', position: 2, name: 'Research Lab', item: pageUrl },
          ],
        },
      },
    ],
  }

  return (
    <div className="research-shell">
      <link rel="stylesheet" href={`/research.css?v=${RESEARCH_CSS_VERSION}`} precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="research-main">
        <section className="research-hero">
          <p className="research-kicker">
            <span className="research-dot" aria-hidden="true" />
            Surpass Research Lab · Wave 1 Forming
          </p>
          <h1 className="research-title">
            Stop guessing what builds muscle.{' '}
            <span className="research-title-accent">Prove it on your own body.</span>
          </h1>
          <p className="research-lead">
            Most hypertrophy advice comes from 8-week studies on 24 college students or conflicting social clips. We are building the largest opt-in, real-world N-of-1 hypertrophy experiment inside a lifting app — training stronger models on real sets and shipping them straight back to your iPhone.
          </p>
          <div className="research-cta-row">
            <a
              href={APP_STORE_RESEARCH_HERO}
              target="_blank"
              rel="noopener noreferrer"
              className="research-primary-cta"
              data-global-cta="research_hero"
            >
              Join as a Founding Lifter — Free on iPhone
            </a>
            <a href="#experiments" className="research-secondary-cta">
              Inspect Wave 1 protocols
            </a>
          </div>
          <p className="research-proof-line">
            Live today: fast offline adaptive tracker + on-device neural engine · Rolling out next: opt-in Research Lab Wave 1
          </p>
        </section>

        <div className="research-stat-strip" aria-label="Research Lab architecture metrics">
          <div className="research-stat-cell">
            <p className="research-stat-value">3 studies</p>
            <p className="research-stat-label">Pre-registered within-user crossover protocols in Wave 1</p>
          </div>
          <div className="research-stat-cell">
            <p className="research-stat-value">&lt; 1 ms</p>
            <p className="research-stat-label">Offline on-device inference under the bar — zero cloud lag</p>
          </div>
          <div className="research-stat-cell">
            <p className="research-stat-value">50+ / 150+</p>
            <p className="research-stat-label">Minimum lifters &amp; paired blocks before any cohort finding publishes</p>
          </div>
          <div className="research-stat-cell">
            <p className="research-stat-value">Zero PII</p>
            <p className="research-stat-label">Strictly opt-in, anonymous, hardware-attested, 1-tap remote delete</p>
          </div>
        </div>

        <section className="research-band">
          <div className="research-band-head">
            <p className="research-band-eyebrow">The Thesis</p>
            <h2 className="research-band-title">Why lifting apps are about to leave static spreadsheets behind</h2>
            <p className="research-band-lead">
              Manual loggers just remember what you lifted last week. Static coaching apps lock you into one rigid formula. Surpass is built to close the loop between real-world training data and the next set on your bar.
            </p>
          </div>
          <div className="research-three-grid">
            {thesisCards.map((item) => (
              <article className="research-card" key={item.index}>
                <p className="research-card-kicker">{item.index}</p>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="research-band">
          <div className="research-band-head">
            <p className="research-band-eyebrow">What You Get</p>
            <h2 className="research-band-title">Built to give serious lifters an unfair personal edge</h2>
            <p className="research-band-lead">
              You don’t join Research Lab out of charity. You join because knowing how your own body responds to volume, rest, and load jumps saves years of spinning your wheels.
            </p>
          </div>
          <div className="research-two-grid">
            {personalBenefits.map((item) => (
              <article className="research-card research-card-featured" key={item.title}>
                <p className="research-card-kicker">{item.kicker}</p>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experiments" className="research-band">
          <div className="research-band-head">
            <p className="research-band-eyebrow">Pre-Registered Wave 1</p>
            <h2 className="research-band-title">The first 3 open hypertrophy experiments</h2>
            <p className="research-band-lead">
              Every Wave 1 study is a bounded, within-user crossover — meaning you are compared against yourself across paired 2-week blocks, never tossed into a multi-month control group.
            </p>
          </div>
          <div className="research-three-grid">
            {waveOneStudies.map((study) => (
              <article className="research-card" key={study.code}>
                <p className="research-card-kicker">
                  <span>{study.code}</span>
                  <span className="research-badge">{study.status}</span>
                </p>
                <h3>{study.title}</h3>
                <p>{study.copy}</p>
                <dl className="research-protocol-meta">
                  <div className="research-protocol-row">
                    <dt>Arms</dt>
                    <dd>{study.arms}</dd>
                  </div>
                  <div className="research-protocol-row">
                    <dt>Design</dt>
                    <dd>{study.window}</dd>
                  </div>
                  <div className="research-protocol-row">
                    <dt>Guardrail</dt>
                    <dd>{study.safety}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <div className="research-gate-note">
            <strong>Published only when the math is real:</strong> Cohort results stay hidden until a study crosses its pre-registered threshold (at least 50 opted-in lifters and 150 completed paired blocks per randomized study, or 100+ lifters and 10,000+ working sets for observational models), complete with uncertainty intervals. Before a gate passes, we publish honest collection progress — never cherry-picked early spikes.
          </div>
        </section>

        <section className="research-band">
          <div className="research-band-head">
            <p className="research-band-eyebrow">Trust By Architecture</p>
            <h2 className="research-band-title">Open science without sacrificing privacy</h2>
            <p className="research-band-lead">
              You should never have to trade your personal identity or training ownership to benefit from better hypertrophy science.
            </p>
          </div>
          <div className="research-two-grid">
            {privacyGuarantees.map((item) => (
              <article className="research-card" key={item.title}>
                <p className="research-card-kicker">{item.kicker}</p>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="research-band">
          <div className="research-band-head">
            <p className="research-band-eyebrow">Founding Cohort</p>
            <h2 className="research-band-title">Get your baseline ready before Wave 1 opens</h2>
            <p className="research-band-lead">
              The fastest way to benefit on day one is to move your training history into Surpass now — it takes one minute and costs nothing.
            </p>
          </div>
          <div className="research-steps">
            {joinSteps.map((step) => (
              <article className="research-step" key={step.num}>
                <p className="research-step-num">{step.num}</p>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>

          <div className="research-final-cta">
            <div>
              <h2>Be early to the next generation of hypertrophy training</h2>
              <p>
                Download Surpass free on iPhone, import your Hevy or Strong CSV in 60 seconds, and lock in your baseline for Research Lab Wave 1.
              </p>
            </div>
            <div className="research-cta-row" style={{ paddingTop: 0 }}>
              <a
                href={APP_STORE_RESEARCH_FINAL}
                target="_blank"
                rel="noopener noreferrer"
                className="research-primary-cta"
                data-global-cta="research_final"
              >
                Start free on iPhone
              </a>
              <Link href="/import-workout-history" className="research-secondary-cta">
                See 5-app CSV import
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
