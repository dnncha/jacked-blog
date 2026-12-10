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
  'Stop guessing what builds muscle. Surpass Research Lab pairs a live <1 ms on-device neural engine with upcoming free, opt-in N-of-1 hypertrophy crossovers inside Surpass for iPhone.'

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

const liveOnDeviceModels = [
  {
    index: '01 · SetCapacityNet',
    title: 'Next-set rep & RIR forecasting',
    copy: 'Predicts expected reps, proximity to failure, and fatigue drop-off across working sets in under 1 ms locally on iPhone using compiled Swift weights.',
  },
  {
    index: '02 · RecoveryDynamicsNet',
    title: 'Readiness & 2-week overreach risk',
    copy: 'Tracks 4-week volume ratios, e1RM velocity, rep drop-off, HRV z-score, and joint irritation to flag stalls before they turn into wasted weeks.',
  },
  {
    index: '03 · MachineTransferNet',
    title: 'Cross-gym & rush-hour load swaps',
    copy: 'Translates working loads when a cable stack or machine is taken so you keep progressing without losing a session to guesswork.',
  },
  {
    index: '04 · jacked_lab Simulator',
    title: '12-week Monte Carlo policy stress tests',
    copy: 'Every progression rule is stress-tested across 10 lifter archetypes (including ego lifters, poor recovery, and return-from-break) before shipping to iOS.',
  },
]

const waveOneStudies = [
  {
    protocolLabel: 'Protocol 01 · Volume Dose',
    code: 'study_volume_dose_v1',
    status: 'Pre-registered · Ships in Wave 1',
    title: 'Weekly Volume Dose Crossover',
    copy: 'Tests whether adding +1.5 to +2.0 hard sets per week on one priority muscle outperforms holding baseline volume across paired 2-week blocks.',
    arms: 'Hold baseline vs +1.5–2.0 sets',
    window: '4 weeks (2w A / 2w B)',
    safety: 'Capped below fatigue ceiling',
    outcome: 'Session-to-session e1RM velocity & rep retention on target muscle exercises',
    gymFloorPreview: 'Push A adds 1 temporary bonus set on Incline DB Press marked "Wave 1 · Skip in 1 tap". Your saved template is never modified.',
    rollbackRule: 'Auto-pauses bonus sets if soreness/joint pain spikes or working e1RM drops >4% across two consecutive sessions.',
  },
  {
    protocolLabel: 'Protocol 02 · Rest Intervals',
    code: 'study_rest_interval_v1',
    status: 'Pre-registered · Ships in Wave 1',
    title: 'Rest Interval Crossover',
    copy: 'Settles short-vs-long rest on your own lifts by pairing shorter and longer rest targets in the Lock Screen timer and tracking rep retention.',
    arms: '90s vs 150s iso · 150s vs 210s comp',
    window: '4 weeks (2w A / 2w B)',
    safety: 'Bounded 60–240s, 1-tap skip',
    outcome: 'Set-to-set rep drop-off, total effective reps, and session duration impact',
    gymFloorPreview: 'Rest timer pre-sets to 150s (Arm A) for two weeks, then 210s (Arm B) for two weeks on compound lifts. Tap +30s or Skip anytime.',
    rollbackRule: 'Overrides are logged cleanly without penalizing the lifter; any session over your Time-Crunch budget exits the block automatically.',
  },
  {
    protocolLabel: 'Protocol 03 · Rep Ceiling',
    code: 'study_ceiling_progression_v1',
    status: 'Pre-registered · Ships in Wave 1',
    title: 'Rep-Ceiling Progression Crossover',
    copy: 'Compares adding the next gym weight increment immediately at the top of your rep range versus pushing +1 to +2 extra reps before jumping load.',
    arms: '+1 increment vs +1–2 ceiling reps',
    window: '4 weeks (2w A / 2w B)',
    safety: 'Max +1 jump · auto-rollback on stall',
    outcome: 'Sustained e1RM slope and stall frequency over two consecutive mesocycles',
    gymFloorPreview: 'Hit 3×10 at 185 lb: Arm A prescribes 190 lb next session; Arm B holds 185 lb to 11–12 reps before moving to 190 lb.',
    rollbackRule: 'Never jumps more than one equipment increment; rolls back to baseline load immediately on two missed rep floors.',
  },
]

const sampleWaveOnePayload = `{
  "schema_version": "research_wave1_v1",
  "contributor_id": "anon_9f4c2b8a-7e11-4d30-b9c1",
  "study_id": "study_rest_interval_v1",
  "block_arm": "long_rest_150_210",
  "week_index": 3,
  "sessions": [
    {
      "day_offset": 14,
      "exercise_archetype": "incline_dumbbell_press",
      "is_compound": true,
      "sets": [
        { "set_index": 1, "load_kg": 34.0, "reps": 10, "rir": 2, "rest_s": 210 },
        { "set_index": 2, "load_kg": 34.0, "reps": 9, "rir": 1, "rest_s": 210 }
      ]
    }
  ],
  "excluded_fields": ["name", "email", "gps", "gym_name", "notes", "photos", "healthkit"]
}`

const privacyGuarantees = [
  {
    kicker: '01 · Consent (Live & Wave 1)',
    title: 'Off by default, free for every lifter',
    copy: 'Today, zero Research Lab data leaves your iPhone. When Wave 1 launches in-app, every study track will be free, strictly opt-in, and separate from Surpass Pro.',
  },
  {
    kicker: '02 · Anonymity (Wave 1 Spec)',
    title: 'Zero accounts, zero PII on the wire',
    copy: 'No email, name, GPS coordinates, gym names, workout notes, photos, or raw HealthKit uploads. Opted-in submissions will carry only a random device-only contributor ID.',
  },
  {
    kicker: '03 · Integrity (Wave 1 Spec)',
    title: 'App Attest uploads & Ed25519-signed packs',
    copy: 'Wave 1 ingestion is specified to require Apple App Attest so spoofed scripts cannot poison cohorts, and future over-the-air model packs will be Ed25519-signed and sanity-checked on device.',
  },
  {
    kicker: '04 · Control (Wave 1 Spec)',
    title: 'Inspect payloads, remote delete & baseline pin',
    copy: 'Before opting in, lifters will be able to inspect the exact anonymized JSON payload, delete contributed trajectories remotely in one tap, or pin bundled on-device weights.',
    showPayloadPreview: true,
  },
]

const joinSteps = [
  {
    num: 'STEP 01',
    title: 'Install Surpass free on iPhone',
    copy: 'Get unlimited workout logging, unlimited routines, inline plate math, Lock Screen rest timers, and the 4-model on-device engine free forever.',
  },
  {
    num: 'STEP 02',
    title: 'Build or import your 20-session baseline',
    copy: 'Import Hevy, Strong, FitNotes, JEFIT, or Boostcamp CSV history in 60 seconds and track your baseline readiness in History → Telemetry Lab.',
  },
  {
    num: 'STEP 03',
    title: 'Opt into Wave 1 when enrollment opens',
    copy: 'Subscribe to the Research Lab RSS feed for the Wave 1 release note. When enrollment opens in-app, all 3 study tracks will be free and 1-tap opt-in.',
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
      <link rel="alternate" type="application/rss+xml" title="Surpass Research Lab updates" href="/research/feed.xml" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="research-main">
        <section className="research-hero">
          <p className="research-kicker">
            <span className="research-dot" aria-hidden="true" />
            Surpass Research Lab · Wave 1 Spec Published
          </p>
          <h1 className="research-title">
            Stop guessing what builds muscle.{' '}
            <span className="research-title-accent">Prove it on your own body.</span>
          </h1>
          <p className="research-lead">
            Most hypertrophy advice comes from 8-week trials on 24 college students. Surpass already ships 4 offline neural models and 10 progression systems on iPhone today—and is building free, opt-in N-of-1 crossover experiments inside the app next.
          </p>
          <div className="research-cta-row">
            <a
              href={APP_STORE_RESEARCH_HERO}
              target="_blank"
              rel="noopener noreferrer"
              className="research-primary-cta"
              data-global-cta="research_hero"
            >
              Install Surpass &amp; Build Baseline — Free
            </a>
            <a href="#experiments" className="research-secondary-cta">
              Inspect Wave 1 protocols
            </a>
            <a href="/research/feed.xml" className="research-secondary-cta">
              Follow Wave 1 RSS
            </a>
          </div>
          <p className="research-proof-line">
            Live in iOS today: 4 compiled on-device neural nets (&lt; 1 ms offline) + 10 progression models · Shipping next: free opt-in Wave 1 study enrollment
          </p>
        </section>

        <div className="research-stat-strip" aria-label="Research Lab metrics">
          <div className="research-stat-cell">
            <p className="research-stat-value">4 nets · &lt; 1 ms</p>
            <p className="research-stat-label">Live on-device neural models running offline in Surpass today</p>
          </div>
          <div className="research-stat-cell">
            <p className="research-stat-value">3 protocols</p>
            <p className="research-stat-label">Pre-registered 4-week N-of-1 crossovers scheduled for Wave 1</p>
          </div>
          <div className="research-stat-cell">
            <p className="research-stat-value">50+ / 150+</p>
            <p className="research-stat-label">Minimum lifters &amp; paired blocks before any cohort result publishes</p>
          </div>
          <div className="research-stat-cell">
            <p className="research-stat-value">Free · Opt-in</p>
            <p className="research-stat-label">All Wave 1 study tracks stay free forever—never paywalled behind Pro</p>
          </div>
        </div>

        <section id="experiments" className="research-band">
          <div className="research-band-head">
            <p className="research-band-eyebrow">Pre-Registered Wave 1</p>
            <h2 className="research-band-title">The first 3 open hypertrophy experiments</h2>
            <p className="research-band-lead">
              Every Wave 1 study is a bounded, within-user crossover: you are compared against yourself across paired 2-week blocks, never tossed into a multi-month control group. Open any protocol below to inspect the exact workout mechanics and rollback rules.
            </p>
          </div>

          <div className="research-status-bar" role="status" aria-label="Wave 1 collection status">
            <div className="research-status-item">
              <span className="research-status-label">Enrollment status</span>
              <strong>Pre-registered spec · In-app opt-in shipping next</strong>
            </div>
            <div className="research-status-item">
              <span className="research-status-label">Cohort progress</span>
              <strong>0 / 50 lifters · 0 / 150 paired blocks</strong>
            </div>
            <div className="research-status-item">
              <span className="research-status-label">Eligibility</span>
              <strong>Free for all lifters · 20+ baseline sessions recommended</strong>
            </div>
          </div>

          <div className="research-three-grid">
            {waveOneStudies.map((study) => (
              <article className="research-card" key={study.code}>
                <p className="research-card-kicker">
                  <span>{study.protocolLabel}</span>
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
                <details className="research-details">
                  <summary>Inspect protocol &amp; gym-floor preview</summary>
                  <div className="research-details-body">
                    <p><strong>Protocol ID:</strong> <code>{study.code}</code></p>
                    <p><strong>Primary outcome:</strong> {study.outcome}</p>
                    <p><strong>Under the bar:</strong> {study.gymFloorPreview}</p>
                    <p><strong>Auto-rollback:</strong> {study.rollbackRule}</p>
                  </div>
                </details>
              </article>
            ))}
          </div>

          <div className="research-gate-note">
            <strong>Published only when the math is real:</strong> Cohort results stay hidden until a study crosses its pre-registered threshold (at least 50 opted-in lifters and 150 completed paired blocks per randomized study, or 100+ lifters and 10,000+ working sets for observational models), complete with uncertainty intervals. Until enrollment opens, this status bar reports honest zero progress—never cherry-picked early spikes.
          </div>
        </section>

        <section id="live-engine" className="research-band">
          <div className="research-band-head">
            <p className="research-band-eyebrow">Live On-Device Today</p>
            <h2 className="research-band-title">What already runs locally in Surpass right now</h2>
            <p className="research-band-lead">
              You do not have to wait for Wave 1 to train with Surpass’s engine. Four compiled Swift neural models and 10 deterministic progression systems already run offline in under a millisecond on your iPhone.
            </p>
          </div>
          <div className="research-two-grid">
            {liveOnDeviceModels.map((item) => (
              <article className="research-card research-card-featured" key={item.index}>
                <p className="research-card-kicker">{item.index}</p>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
          <p className="research-proof-line" style={{ marginTop: 20 }}>
            Want the deterministic math behind next-set targets, e1RM, and weekly hard sets?{' '}
            <Link href="/methodology" className="research-inline-link">Read the progression methodology</Link>.
          </p>
        </section>

        <section id="privacy-spec" className="research-band">
          <div className="research-band-head">
            <p className="research-band-eyebrow">Trust By Architecture</p>
            <h2 className="research-band-title">Wave 1 privacy &amp; integrity architecture</h2>
            <p className="research-band-lead">
              No Research Lab data leaves your iPhone in the current release. Before Wave 1 opt-in ships, our <Link href="/privacy" className="research-inline-link">Privacy Policy</Link> will update to cover the exact architecture below.
            </p>
          </div>
          <div className="research-two-grid">
            {privacyGuarantees.map((item) => (
              <article className="research-card" key={item.title}>
                <p className="research-card-kicker">{item.kicker}</p>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                {item.showPayloadPreview ? (
                  <details className="research-details">
                    <summary>Inspect sample Wave 1 JSON payload</summary>
                    <pre className="research-code-block"><code>{sampleWaveOnePayload}</code></pre>
                  </details>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section className="research-band">
          <div className="research-band-head">
            <p className="research-band-eyebrow">Founding Cohort</p>
            <h2 className="research-band-title">Lock in your baseline before Wave 1 opens</h2>
            <p className="research-band-lead">
              Import your existing log now so your exercise baselines and progression curves are already calibrated on device when Wave 1 switches on.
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
              <h2>Ready for Wave 1—or already logging in Surpass?</h2>
              <p>
                New lifters can install Surpass free and import a 5-app CSV in 60 seconds. Already using Surpass or on desktop? Follow the Research Lab RSS feed for the Wave 1 launch drop.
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
              <a href="/research/feed.xml" className="research-secondary-cta">
                Research Lab RSS
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
