import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import Link from 'next/link'
import { buildAppStoreUrl } from '../campaign.mjs'
import DesktopQrHandoff from '../components/DesktopQrHandoff'

const RESEARCH_CSS_VERSION = createHash('sha256')
  .update(readFileSync(path.join(process.cwd(), 'public', 'research.css')))
  .digest('hex')
  .slice(0, 10)

const APP_STORE_RESEARCH_HERO = buildAppStoreUrl('surpass_coach_research_hero')
const APP_STORE_RESEARCH_FINAL = buildAppStoreUrl('surpass_coach_research_final')

const pageUrl = 'https://jacked.coach/research/'
const pageTitle = 'Surpass Research Lab - Real-World Lifting Experiments'
const pageDescription =
  'Stop guessing what builds muscle. Surpass Research Lab pairs fast offline progression models on iPhone with upcoming free, opt-in 2-week self-tests.'

export const metadata = {
  title: { absolute: pageTitle },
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
        alt: 'Surpass Research Lab - Real-World Lifting Experiments',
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
    index: '01 · Live today',
    title: 'Next-set rep prediction',
    copy: 'Estimates how many reps you have left and how much fatigue will drop your next set. Runs offline on your iPhone in under a millisecond.',
  },
  {
    index: '02 · Live today',
    title: 'Fatigue and stall checks',
    copy: 'Watches your last 4 weeks of volume, strength trend, HRV, and joint soreness so you know when to deload before a stall drags on.',
  },
  {
    index: '03 · Live today',
    title: 'Machine and cable swaps',
    copy: 'Converts your working weight when a machine or cable stack is taken so you keep progressing without guessing.',
  },
  {
    index: '04 · Live today',
    title: '12-week rule stress tests',
    copy: 'We test every progression rule across simulated lifters (including ego lifters and rough recovery weeks) before shipping updates to iOS.',
  },
]

const waveOneStudies = [
  {
    protocolLabel: 'Test 01 · Extra sets',
    code: 'study_volume_dose_v1',
    status: 'Wave 1 · Coming next',
    title: 'Do 2 extra weekly sets help you grow faster?',
    copy: 'Compares your normal weekly sets against adding 1.5 to 2 hard sets on one priority muscle across two 2-week blocks.',
    arms: 'Normal sets vs +1.5-2.0 sets',
    window: '4 weeks (2w normal / 2w extra)',
    safety: 'Stops early if fatigue spikes',
    outcome: 'Strength trend and rep retention on your chosen muscle',
    gymFloorPreview: 'Push A adds 1 temporary bonus set on Incline DB Press with a 1-tap Skip button. Your saved routine stays untouched.',
    rollbackRule: 'Pauses bonus sets automatically if joint soreness climbs or estimated 1RM drops more than 4% across two sessions in a row.',
  },
  {
    protocolLabel: 'Test 02 · Rest time',
    code: 'study_rest_interval_v1',
    status: 'Wave 1 · Coming next',
    title: 'Short rest vs longer rest on your lifts',
    copy: 'Pairs shorter and longer rest timers on your Lock Screen across two 2-week blocks so you see how rest length affects your reps and strength.',
    arms: '90s vs 150s iso · 150s vs 210s comp',
    window: '4 weeks (2w short / 2w long)',
    safety: '60-240s range, 1-tap skip',
    outcome: 'Rep drop-off between sets, total hard reps, and workout length',
    gymFloorPreview: 'Your rest timer defaults to 150s for two weeks, then 210s for two weeks on compound lifts. Tap +30s or Skip anytime.',
    rollbackRule: 'Manual skips stay logged cleanly. If you use Short on Time mode, that session exits the test automatically.',
  },
  {
    protocolLabel: 'Test 03 · Adding weight',
    code: 'study_ceiling_progression_v1',
    status: 'Wave 1 · Coming next',
    title: 'Add weight now vs push 1-2 extra reps first',
    copy: 'Tests whether jumping weight as soon as you hit your rep target beats pushing 1 to 2 extra reps before moving up.',
    arms: '+1 weight jump vs +1-2 extra reps',
    window: '4 weeks (2w jump / 2w extra reps)',
    safety: 'Max +1 jump · rolls back on stall',
    outcome: 'Strength trend and how often you stall over two training blocks',
    gymFloorPreview: 'Hit 3x10 at 185 lb: Block A sets 190 lb next time, while Block B keeps 185 lb until you hit 11-12 reps.',
    rollbackRule: 'Never jumps more than one weight step. Rolls back to your baseline load after two missed rep targets.',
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
    kicker: '01 · Opt-in only',
    title: 'Off by default and free for everyone',
    copy: 'Nothing leaves your iPhone for Research Lab today. When Wave 1 opens in the app, every test will be free, off by default, and separate from Surpass Pro.',
  },
  {
    kicker: '02 · Anonymous',
    title: 'No account and no personal info',
    copy: 'We never send your name, email, GPS location, gym name, workout notes, photos, or Apple Health data. Opted-in uploads will use only a random device ID.',
  },
  {
    kicker: '03 · Clean data',
    title: 'Verified uploads and signed model updates',
    copy: 'Wave 1 uploads will use Apple App Attest so fake scripts cannot corrupt results, and future model updates will be cryptographically signed and checked on your phone.',
  },
  {
    kicker: '04 · Full control',
    title: 'Inspect the data and delete it in one tap',
    copy: 'Before opting in, you can read the exact JSON payload, delete your contributed data remotely in one tap, or stay on the bundled offline models.',
    showPayloadPreview: true,
  },
]

const joinSteps = [
  {
    num: 'STEP 01',
    title: 'Install Surpass free on iPhone',
    copy: 'Log unlimited workouts and routines with inline plate math and Lock Screen rest timers, with no account wall.',
  },
  {
    num: 'STEP 02',
    title: 'Import your log to build a 20-session baseline',
    copy: 'Bring your history from Hevy, Strong, FitNotes, JEFIT, or Boostcamp in 60 seconds and check your baseline progress in History -> Telemetry Lab.',
  },
  {
    num: 'STEP 03',
    title: 'Join Wave 1 when it opens in the app',
    copy: 'Follow the RSS feed for the Wave 1 release note. When enrollment opens, all 3 tests will be free and opt-in.',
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
            Surpass Research Lab · Wave 1 Specs Published
          </p>
          <h1 className="research-title">
            Stop guessing what builds muscle.{' '}
            <span className="research-title-accent">Test it on your own workouts.</span>
          </h1>
          <p className="research-lead">
            Most lifting advice comes from 8-week studies on 24 college students. Surpass already runs fast offline progression models on your iPhone. Next, we are adding free, opt-in 2-week self-tests so you can see what actually moves your lifts.
          </p>
          <div className="research-cta-row">
            <a
              href={APP_STORE_RESEARCH_HERO}
              target="_blank"
              rel="noopener noreferrer"
              className="research-primary-cta"
              data-global-cta="research_hero"
            >
              Install Surpass Free on iPhone
            </a>
            <a href="#experiments" className="research-secondary-cta">
              See the 3 Wave 1 tests
            </a>
            <a href="/research/feed.xml" className="research-secondary-cta">
              Follow Wave 1 RSS
            </a>
          </div>
          <div style={{ marginTop: 18 }}>
            <DesktopQrHandoff
              url={APP_STORE_RESEARCH_HERO}
              title="Scan to start on iPhone"
              caption="Build your 20-session baseline free in Surpass"
            />
          </div>
          <p className="research-proof-line">
            Live today: 10 progression models + offline fatigue and load checks. Coming next: free opt-in Wave 1 self-tests.
          </p>
        </section>

        <div className="research-stat-strip" aria-label="Research Lab facts">
          <div className="research-stat-cell">
            <p className="research-stat-value">&lt; 1 ms</p>
            <p className="research-stat-label">Offline on-device predictions running in Surpass today</p>
          </div>
          <div className="research-stat-cell">
            <p className="research-stat-value">3 tests</p>
            <p className="research-stat-label">4-week A/B self-tests planned for Wave 1</p>
          </div>
          <div className="research-stat-cell">
            <p className="research-stat-value">50+ lifters</p>
            <p className="research-stat-label">Minimum sample size before we publish any group finding</p>
          </div>
          <div className="research-stat-cell">
            <p className="research-stat-value">Free · Opt-in</p>
            <p className="research-stat-label">Every Wave 1 test stays free forever and off by default</p>
          </div>
        </div>

        <section id="experiments" className="research-band">
          <div className="research-band-head">
            <p className="research-band-eyebrow">Wave 1 Tests</p>
            <h2 className="research-band-title">The first 3 real-world lifting tests</h2>
            <p className="research-band-lead">
              Each test compares you against yourself across two 2-week blocks. Open any card to see what changes in a workout and when it stops early.
            </p>
          </div>

          <div className="research-status-bar" role="status" aria-label="Wave 1 status">
            <div className="research-status-item">
              <span className="research-status-label">Status</span>
              <strong>Specs published · In-app opt-in coming next</strong>
            </div>
            <div className="research-status-item">
              <span className="research-status-label">Progress</span>
              <strong>0 / 50 lifters · 0 / 150 paired blocks</strong>
            </div>
            <div className="research-status-item">
              <span className="research-status-label">Who can join</span>
              <strong>Free for all lifters · 20+ logged sessions recommended</strong>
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
                    <dt>Length</dt>
                    <dd>{study.window}</dd>
                  </div>
                  <div className="research-protocol-row">
                    <dt>Safety</dt>
                    <dd>{study.safety}</dd>
                  </div>
                </dl>
                <details className="research-details">
                  <summary>See workout preview &amp; rules</summary>
                  <div className="research-details-body">
                    <p><strong>ID:</strong> <code>{study.code}</code></p>
                    <p><strong>Measured:</strong> {study.outcome}</p>
                    <p><strong>In your workout:</strong> {study.gymFloorPreview}</p>
                    <p><strong>Safety stop:</strong> {study.rollbackRule}</p>
                  </div>
                </details>
              </article>
            ))}
          </div>

          <div className="research-gate-note">
            <strong>No early cherry-picking:</strong> Group results stay hidden until a test reaches at least 50 opted-in lifters and 150 completed paired blocks. Until Wave 1 opens, this page shows honest zero progress.
          </div>
        </section>

        <section id="live-engine" className="research-band">
          <div className="research-band-head">
            <p className="research-band-eyebrow">Live Today</p>
            <h2 className="research-band-title">What already runs on your phone right now</h2>
            <p className="research-band-lead">
              You do not have to wait for Wave 1. Surpass already runs 10 progression models and 4 offline prediction models locally on your iPhone.
            </p>
          </div>
          <div className="research-two-grid">
            {liveOnDeviceModels.map((item) => (
              <article className="research-card research-card-featured" key={item.title}>
                <p className="research-card-kicker">{item.index}</p>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
          <p className="research-proof-line" style={{ marginTop: 20 }}>
            Want the plain math behind next-set targets, e1RM, and weekly sets?{' '}
            <Link href="/methodology" className="research-inline-link">Read the methodology</Link>.
          </p>
          <p className="research-proof-line" style={{ marginTop: 10 }}>
            New published meta-analysis:{' '}
            <Link href="/most-attractive-male-muscles" className="research-inline-link">
              What Muscle Groups Women Find Most Sexually Attractive on Men (19 studies, N &gt; 180,000)
            </Link>.
          </p>
        </section>

        <section id="privacy-spec" className="research-band">
          <div className="research-band-head">
            <p className="research-band-eyebrow">Privacy</p>
            <h2 className="research-band-title">How Wave 1 keeps your training log private</h2>
            <p className="research-band-lead">
              No Research Lab data leaves your iPhone in the current release. Before Wave 1 opens, we will update our <Link href="/privacy" className="research-inline-link">Privacy Policy</Link> to match the rules below.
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
            <p className="research-band-eyebrow">Get Ready</p>
            <h2 className="research-band-title">Build your baseline before Wave 1 opens</h2>
            <p className="research-band-lead">
              Import your existing workouts now so your baselines are ready on your phone the day Wave 1 turns on.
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
              <h2>Ready to train, or already using Surpass?</h2>
              <p>
                Install Surpass free and import your CSV in 60 seconds. Already using Surpass or reading on desktop? Follow the RSS feed for the Wave 1 launch note.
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
              <DesktopQrHandoff
                url={APP_STORE_RESEARCH_FINAL}
                title="Scan on iPhone"
                caption="Open Surpass directly in the App Store"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
