'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import AppScreenshot from './components/AppScreenshot'

const APP_STORE_URL_BASE = 'https://apps.apple.com/app/apple-store/id6757132605?pt=128406689'

const appStoreCampaigns = {
  hero: 'surpass_coach_home_hero_control',
  download: 'surpass_coach_home_download',
  final_cta: 'surpass_coach_home_final',
}

const HOMEPAGE_HERO_EXPERIMENT = Object.freeze({
  name: 'homepage_hero_cta',
  storageKey: 'surpass:experiment:homepage-hero-cta:v1',
})

const HOMEPAGE_COPY_VERSION = 'home_promise_v3'

const homepageHeroVariants = Object.freeze({
  control: Object.freeze({
    variant: 'control',
    campaign: appStoreCampaigns.hero,
    label: 'Start free on iPhone',
  }),
  outcome_v1: Object.freeze({
    variant: 'outcome_v1',
    campaign: 'surpass_coach_home_hero_outcome_v1',
    label: 'See your next set on iPhone',
  }),
})

let fallbackHomepageHeroVariant = ''

function validHomepageHeroVariant(value) {
  return value === 'control' || value === 'outcome_v1'
}

function randomHomepageHeroVariant() {
  try {
    const randomValues = new Uint32Array(1)
    const getRandomValues = globalThis.crypto?.getRandomValues
    if (typeof getRandomValues === 'function') {
      getRandomValues.call(globalThis.crypto, randomValues)
      return randomValues[0] % 2 === 0 ? 'control' : 'outcome_v1'
    }
  } catch {
    return Math.random() < 0.5 ? 'control' : 'outcome_v1'
  }

  return Math.random() < 0.5 ? 'control' : 'outcome_v1'
}

function readHomepageHeroVariant() {
  if (typeof window === 'undefined') return 'control'

  try {
    const stored = window.localStorage?.getItem(HOMEPAGE_HERO_EXPERIMENT.storageKey)
    if (validHomepageHeroVariant(stored)) return stored

    const assigned = randomHomepageHeroVariant()
    window.localStorage?.setItem(HOMEPAGE_HERO_EXPERIMENT.storageKey, assigned)
    return assigned
  } catch {
    if (!validHomepageHeroVariant(fallbackHomepageHeroVariant)) {
      fallbackHomepageHeroVariant = randomHomepageHeroVariant()
    }
    return fallbackHomepageHeroVariant
  }
}

const appStoreUrl = (placement, campaignOverride = '') => {
  const campaign = campaignOverride || appStoreCampaigns[placement] || 'surpass_coach'
  return `${APP_STORE_URL_BASE}&ct=${campaign}&mt=8`
}

const pillars = [
  {
    index: '01',
    label: 'Exact targets',
    title: 'Exact weight and reps to beat — plus why',
    copy: 'See today’s target beside your last set, powered by Adaptive, Double Progression, RIR-Based, Wave Loading, and 5 more progression models.',
  },
  {
    index: '02',
    label: 'Built for between sets',
    title: 'Two-tap logging with inline plate math',
    copy: 'Use a custom keypad with +5/-5 bumps, RIR chips, kg/lb switching, live plates per side, and Lock Screen rest timers that keep music playing.',
  },
  {
    index: '03',
    label: 'Balanced growth',
    title: 'Weekly muscle coverage and instant pivots',
    copy: 'Track hard weekly sets on a live body map, trigger one-tap deloads, switch Gym Profiles, or trim workouts when short on time.',
  },
  {
    index: '04',
    label: 'Local-first ownership',
    title: 'Unlimited routines with zero account wall',
    copy: 'Save unlimited routines free, keep workout history on device with iCloud sync, and browse 250+ exercises with no forced sign-up.',
  },
]

const walkthrough = [
  {
    index: '01',
    step: 'Walk in ready',
    screen: 4,
    title: 'Open today’s split with targets queued',
    copy: 'Pick a Gym Profile or Short on Time, check weekly sets, and start in one tap.',
    alt: 'Surpass Today screen showing Push A exercises, gym profile switcher, and weekly set targets',
  },
  {
    index: '02',
    step: 'Under the bar',
    screen: 2,
    title: 'Log faster without bar math',
    copy: 'See plates per side (45 + 25 + 5 + 2.5 lb), bump load, and keep music playing.',
    alt: 'Surpass custom weight keypad with live bar plate breakdown per side and +5 / -5 buttons',
  },
  {
    index: '03',
    step: 'Prove the trend',
    screen: 5,
    title: 'Track estimated 1RM and hard sets',
    copy: 'Watch estimated 1RM curves, Rep & Load Ladders, and live all-time PR alerts.',
    alt: 'Surpass Barbell Row analytics screen showing estimated 1RM curve and Rep & Load Ladder',
  },
]

const tierRows = [
  ['Unlimited workout logging & history', 'Free', 'Included'],
  ['Custom routines (unlimited vs 3–4 elsewhere)', 'Unlimited free', 'Unlimited'],
  ['Inline plate math & Lock Screen rest timer', 'Free', 'Included'],
  ['250+ exercises & 5-app CSV import', 'Free', 'Included'],
  ['Basic progression & guided preview', 'Free', 'Included'],
  ['Adaptive & 9 auto-progression models', 'Guided preview', 'Full + rationale'],
  ['Weekly muscle map & one-tap deload', '—', 'Included'],
  ['Gym Profiles & Time-Crunch scaling', '—', 'Included'],
  ['1RM curves & Rep & Load Ladders', 'Last-time only', 'Full analytics'],
]

const builtFor = [
  'Structured hypertrophy lifters wanting exact weight and rep targets every set',
  'Hevy, Strong, FitNotes, JEFIT, or Boostcamp switchers tired of routine caps',
  'Solo lifters who prefer speed over social feeds or mandatory accounts',
]

const notBuiltFor = [
  'Lifters wanting social feeds, workout selfies, or friend leaderboards',
  'People seeking random HIIT circuits, GPS run tracking, or diet coaching',
  'Anyone needing Android or web access — Surpass is focused on iPhone and iPad',
]

const faqs = [
  {
    question: 'What is free vs Surpass Pro?',
    answer:
      'Free includes unlimited logging, routines, inline plate math, Lock Screen timers, iCloud sync, and 5-app CSV import. Pro adds 9-model auto-progression, weekly muscle targets, deloads, Gym Profiles, and analytics.',
  },
  {
    question: 'How does Surpass calculate next-set targets?',
    answer:
      'It evaluates your recent sets, recovery trend, equipment rounding, and selected progression model to place an exact load and rep target beside what you lifted last time.',
  },
  {
    question: 'Can I import workouts from Hevy or Strong?',
    answer:
      'Yes. Export a CSV from Hevy, Strong, FitNotes, JEFIT, or Boostcamp and preview every workout, routine, and PR locally on your iPhone before saving.',
  },
  {
    question: 'Do I have to rate RIR on every set?',
    answer:
      'No. Weight and reps drive progression automatically. Optional RIR chips sit inside the keypad if you pick RIR-Based auto-progression.',
  },
  {
    question: 'Does Surpass require creating an account?',
    answer:
      'No. Your training history stays on your iPhone and syncs privately through your personal iCloud account.',
  },
  {
    question: 'Will rest timers pause my music?',
    answer:
      'No. Timers alert cleanly without stopping Spotify or Apple Music and stay interactive on your Lock Screen and Dynamic Island.',
  },
]

const curatedLinks = [
  ['/research', 'Surpass Research Lab'],
  ['/surpass-vs-hevy', 'Surpass vs Hevy'],
  ['/hevy-alternative', 'Hevy alternative'],
  ['/import-workout-history', 'Import 5-app CSV'],
  ['/tools', 'Free lifting calculators'],
  ['/exercises', 'Exercise library'],
  ['/muscles', 'Muscle groups guide'],
  ['/blog', 'Training guides'],
]

const researchWaveItems = [
  {
    code: '01 · Volume Dose',
    title: 'Hold baseline vs +2 hard sets',
    copy: 'Find out whether extra weekly sets actually speed up your progression or just add fatigue.',
  },
  {
    code: '02 · Rest Intervals',
    title: '90s vs 150s iso · 150s vs 210s comp',
    copy: 'Measure how rest length changes rep retention and strength gain on your own lifts.',
  },
  {
    code: '03 · Rep Ceiling',
    title: 'Add weight now vs push +1–2 reps',
    copy: 'Test which progression trigger keeps your e1RM climbing fastest without early stalls.',
  },
]

function AppStoreButton({
  href,
  children = 'Start free on iPhone',
  eyebrow = 'Free on the App Store',
  className = '',
  content,
  experiment = '',
  variant = '',
  heroPresentation = '',
  copyVersion = '',
  experimentReady = true,
  ariaLabel = '',
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel || undefined}
      data-global-cta={content}
      data-experiment={experiment || undefined}
      data-experiment-variant={variant || undefined}
      data-hero-presentation={heroPresentation || undefined}
      data-copy-version={copyVersion || undefined}
      data-experiment-ready={experiment ? String(experimentReady) : undefined}
      className={`app-store-button ${className}`.trim()}
    >
      <span>{children}</span>
      {eyebrow && <span className="app-store-button-sub">{eyebrow}</span>}
    </a>
  )
}

export default function HomeClient() {
  const heroActionsRef = useRef(null)
  const [showConversionDock, setShowConversionDock] = useState(false)
  const [homepageHeroVariant, setHomepageHeroVariant] = useState('control')
  const [homepageHeroExperimentReady, setHomepageHeroExperimentReady] = useState(false)

  const heroVariant = homepageHeroVariants[homepageHeroVariant] ?? homepageHeroVariants.control

  useEffect(() => {
    setHomepageHeroVariant(readHomepageHeroVariant())
    setHomepageHeroExperimentReady(true)
  }, [])

  useEffect(() => {
    const heroActions = heroActionsRef.current
    if (!heroActions) return undefined
    if (!('IntersectionObserver' in window)) {
      setShowConversionDock(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowConversionDock(!entry.isIntersecting)
      },
      { threshold: 0.15 },
    )
    observer.observe(heroActions)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="home-shell">
      <style
        dangerouslySetInnerHTML={{
          __html: '.conversion-dock[aria-hidden="true"] { display: none; } .conversion-dock .app-store-button > span { color: #11100c; }',
        }}
      />
      <div className="home-main">
        <section className="hero-band">
          <div className="hero-copy">
            <h1 className="hero-title">Get bigger on purpose</h1>
            <p className="hero-lead">
              The fast gym log that tells you the exact weight to beat — and why. Built for lifters training for measurable muscle growth on iPhone.
            </p>
            <div ref={heroActionsRef} className="hero-cta-row">
              <AppStoreButton
                href={appStoreUrl('hero', heroVariant.campaign)}
                content="homepage_hero"
                eyebrow=""
                experiment={HOMEPAGE_HERO_EXPERIMENT.name}
                variant={heroVariant.variant}
                heroPresentation="screen"
                copyVersion={HOMEPAGE_COPY_VERSION}
                experimentReady={homepageHeroExperimentReady}
              >
                {heroVariant.label}
              </AppStoreButton>
              <a href="#hiw" className="secondary-button" data-nav-section="how_it_works">
                See how it works
              </a>
            </div>
            <p className="hero-proof-line">
              Free unlimited logging · No account required · Import CSV from Hevy, Strong, FitNotes, JEFIT, or Boostcamp
            </p>
          </div>

          <div className="hero-media" data-analytics-media="app_preview">
            <div className="hero-phone-frame">
              <AppScreenshot
                index={1}
                variant="web"
                priority
                sizes="(max-width: 760px) 72vw, 370px"
                alt="Surpass workout logger showing Barbell Bench Press previous set 195 x 10 beside today's target 200 x 9"
              />
            </div>
          </div>
        </section>

        <section className="section-band">
          <div className="section-head">
            <h2 className="section-title">No spreadsheets, no random routines</h2>
            <p className="section-lead">
              Every detail during your session answers one question: what load and reps build the set you are about to do?
            </p>
          </div>
          <div className="bento-grid">
            {pillars.map((item) => (
              <article className="bento-card" key={item.title}>
                <p className="bento-kicker">
                  <span className="mono-index">{item.index}</span>
                  <span>{item.label}</span>
                </p>
                <h3 className="bento-title">{item.title}</h3>
                <p className="bento-copy">{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-band">
          <div className="research-spotlight">
            <div className="research-spotlight-head">
              <p className="research-spotlight-kicker">
                <span className="research-spotlight-dot" aria-hidden="true" />
                Surpass Research Lab · Wave 1 Forming
              </p>
              <h2 className="section-title">
                Stop guessing what grows muscle. Join the open N-of-1 hypertrophy experiment.
              </h2>
              <p className="section-lead">
                University studies average 24 untrained students for 8 weeks. We are building an opt-in, anonymous real-world hypertrophy lab inside Surpass — training stronger models on real logged sets and shipping signed updates straight back to your iPhone.
              </p>
              <div className="research-spotlight-actions">
                <Link href="/research" className="app-store-button" data-nav-section="research_lab">
                  <span>Explore Research Lab</span>
                </Link>
                <Link href="/import-workout-history" className="secondary-button">
                  Import your CSV for Wave 1
                </Link>
              </div>
            </div>
            <div className="research-spotlight-grid">
              {researchWaveItems.map((item) => (
                <article className="research-spotlight-card" key={item.code}>
                  <p className="mono-index">{item.code}</p>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
            <p className="research-spotlight-foot">
              100% opt-in &amp; anonymous · Zero accounts · Offline &lt; 1 ms inference under the bar · Founding lifters who import history now start Wave 1 with baselines ready.
            </p>
          </div>
        </section>

        <section id="hiw" className="section-band">
          <div className="section-head">
            <h2 className="section-title">Inside a session from warm-up to PR</h2>
            <p className="section-lead">
              Built for gym speed with chalky hands, loud headphones, and zero screen tapping friction.
            </p>
          </div>
          <div className="walkthrough-grid">
            {walkthrough.map((item) => (
              <article className="walkthrough-card" key={item.step}>
                <p className="walkthrough-step">
                  <span className="mono-index">{item.index}</span>
                  <span>{item.step}</span>
                </p>
                <div className="walkthrough-media">
                  <AppScreenshot
                    index={item.screen}
                    variant="web"
                    sizes="(max-width: 860px) 84vw, 340px"
                    alt={item.alt}
                  />
                </div>
                <h3>{item.title}</h3>
                <p className="walkthrough-copy">{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-band">
          <div className="section-head">
            <h2 className="section-title">Free vs Surpass Pro, clearly separated</h2>
            <p className="section-lead">
              Use Surpass forever as an unlimited gym log, or upgrade to Pro for automated hypertrophy programming.
            </p>
          </div>
          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">Capability</th>
                  <th scope="col">Free</th>
                  <th scope="col">Surpass Pro</th>
                </tr>
              </thead>
              <tbody>
                {tierRows.map(([feature, freeVal, proVal]) => (
                  <tr key={feature}>
                    <th scope="row">{feature}</th>
                    <td className={freeVal.toLowerCase().includes('free') ? 'compare-tag-free' : undefined}>{freeVal}</td>
                    <td className={proVal !== 'Included' ? 'compare-tag-pro' : undefined}>{proVal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pricing-strip">
            <p>
              <strong>Surpass Pro</strong> <span className="mono-figures">$7.99/month, $39.99/year, or $99.99 lifetime.</span> Save unlimited routines free.
            </p>
            <AppStoreButton
              href={appStoreUrl('download')}
              content="homepage_download"
              eyebrow=""
              experiment="homepage_lower_cta"
              variant="outcome_v1"
              copyVersion={HOMEPAGE_COPY_VERSION}
            >
              Start free on iPhone
            </AppStoreButton>
          </div>
        </section>

        <section id="switch" className="section-band">
          <div className="switch-split">
            <div className="switch-media">
              <AppScreenshot
                index={6}
                variant="web"
                sizes="(max-width: 860px) 84vw, 350px"
                alt="Surpass CSV import screen supporting Hevy, Strong, FitNotes, JEFIT, and Boostcamp"
              />
            </div>
            <div className="switch-panel">
              <div className="section-head" style={{ marginBottom: 0 }}>
                <h2 className="section-title">Switch in 60 seconds</h2>
                <p className="section-lead">
                  Bring years of sets, routines, and PRs from Hevy, Strong, FitNotes, JEFIT, or Boostcamp. Preview every mapped lift before saving, on device.
                </p>
              </div>
              <div className="fit-grid">
                <div className="fit-card fit-card-yes">
                  <h3>Built for</h3>
                  <ul className="fit-list">
                    {builtFor.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
                <div className="fit-card fit-card-no">
                  <h3>Not built for</h3>
                  <ul className="fit-list">
                    {notBuiltFor.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-band">
          <div className="section-head">
            <h2 className="section-title">Common questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <article className="faq-item" key={item.question}>
                <h3 className="faq-q">{item.question}</h3>
                <p className="faq-a">{item.answer}</p>
              </article>
            ))}
          </div>

          <div className="explore-strip">
            <h3>Explore Surpass guides and free tools</h3>
            <div className="explore-links">
              {curatedLinks.map(([href, label]) => (
                <Link href={href} className="explore-link" key={href}>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="final-cta-band">
            <div>
              <h2>Train with a number to beat today</h2>
              <p>Download free on iPhone. Import your CSV in one minute — no account required.</p>
            </div>
            <div className="final-cta-actions">
              <AppStoreButton
                href={appStoreUrl('final_cta')}
                content="homepage_final"
                eyebrow=""
                experiment="homepage_lower_cta"
                variant="outcome_v1"
                copyVersion={HOMEPAGE_COPY_VERSION}
              >
                Start free on iPhone
              </AppStoreButton>
            </div>
          </div>
        </section>
      </div>

      <div
        className={`conversion-dock${showConversionDock ? ' conversion-dock-visible' : ''}`}
        aria-hidden={!showConversionDock}
        aria-label="Download Surpass on iPhone"
      >
        <div className="conversion-dock-copy">
          <strong>Surpass for iPhone</strong>
          <span>Free unlimited routines · 5-app CSV import</span>
        </div>
        <AppStoreButton
          href={appStoreUrl('final_cta')}
          content="homepage_mobile_dock"
          eyebrow=""
          experiment="homepage_lower_cta"
          variant="outcome_v1"
          copyVersion={HOMEPAGE_COPY_VERSION}
          ariaLabel="Start free with Surpass on iPhone"
        >
          Start free
        </AppStoreButton>
      </div>
    </div>
  )
}
