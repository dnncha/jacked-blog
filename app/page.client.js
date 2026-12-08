'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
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

const HOMEPAGE_COPY_VERSION = 'home_promise_v4_racked'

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

const LOOP_PILLARS = [
  {
    verb: 'Prescribe',
    metric: '9 MODELS',
    title: 'Exact weight and reps to beat — plus why',
    copy: 'Every working set lands beside last time with a clear target calculated from your recent performance, recovery curve, and equipment rounding.',
  },
  {
    verb: 'Rack',
    metric: '< 1 MS',
    title: 'Zero bar math between sets',
    copy: 'Tap a custom keypad built for chalky hands: live color-coded plates per side, optional RIR chips, kg/lb switching, and Lock Screen rest timers that never pause music.',
  },
  {
    verb: 'Beat',
    metric: '14 MUSCLES',
    title: 'Turn sessions into strength proof',
    copy: 'Track hard weekly sets on a live body map, watch estimated 1RM curves climb, and close every workout with a strength-tier receipt.',
  },
]

const ENGINE_LIFTS = [
  { id: 'bench', name: 'Barbell Bench Press', defaultWeight: 195, defaultReps: 9, minRep: 7, maxRep: 9, step: 5 },
  { id: 'squat', name: 'Back Squat', defaultWeight: 265, defaultReps: 8, minRep: 5, maxRep: 8, step: 5 },
  { id: 'row', name: 'Barbell Row', defaultWeight: 175, defaultReps: 10, minRep: 8, maxRep: 10, step: 5 },
  { id: 'ohp', name: 'Overhead Press', defaultWeight: 125, defaultReps: 8, minRep: 6, maxRep: 8, step: 5 },
]

const ENGINE_MODELS = [
  { id: 'adaptive', label: 'Adaptive' },
  { id: 'double', label: 'Double Progression' },
  { id: 'rir', label: 'RIR-Based' },
  { id: 'wave', label: 'Wave Loading' },
]

const STANDARD_PLATES = [45, 35, 25, 10, 5, 2.5]

function computePlatesPerSide(totalLb, barLb = 45) {
  const load = Math.max(0, totalLb - barLb)
  let remaining = load / 2
  const plates = []
  for (const p of STANDARD_PLATES) {
    while (remaining >= p - 0.001 && plates.length < 8) {
      plates.push(p)
      remaining = Math.round((remaining - p) * 100) / 100
    }
  }
  return { plates, perSide: Math.round((load / 2) * 10) / 10 }
}

function estimate1RM(weight, reps) {
  if (reps <= 1) return weight
  return Math.round(weight * (1 + reps / 30) * 10) / 10
}

function computeNextSet({ lift, model, weight, reps, rir }) {
  const step = lift.step
  const prev1RM = estimate1RM(weight, reps)
  let nextWeight = weight
  let nextReps = reps
  let badge = 'TIER UP'
  let badgeTone = 'ion'
  let rationale = ''

  if (model === 'wave') {
    if (reps >= lift.maxRep) {
      nextWeight = weight + step * 2
      nextReps = Math.max(lift.minRep, reps - 2)
      badge = `WAVE +${step * 2} LB`
      rationale = `Top of the ${lift.minRep}–${lift.maxRep} wave cleared at ${weight} × ${reps}. Loading +${step * 2} lb and resetting to ${nextReps} reps drives peak mechanical tension.`
    } else {
      nextWeight = weight + step
      nextReps = Math.max(lift.minRep, reps - 1)
      badge = `STEP +${step} LB`
      rationale = `Mid-wave climb: adding +${step} lb while trimming 1 rep keeps bar speed crisp and builds toward your top set.`
    }
  } else if (model === 'rir') {
    if (rir >= 3) {
      nextWeight = weight + step * 2
      nextReps = reps
      badge = `LOAD +${step * 2} LB`
      rationale = `${rir} reps left in reserve signals clear headroom. Jumping +${step * 2} lb at ${reps} reps puts you right inside the RIR 1–2 hypertrophy window.`
    } else if (rir === 2) {
      nextWeight = weight + step
      nextReps = Math.max(lift.minRep, reps - 1)
      badge = `STEP +${step} LB`
      rationale = `Clean execution at RIR 2. Stepping +${step} lb to ${nextWeight} lb × ${nextReps} keeps proximity to failure dialed in without overshooting fatigue.`
    } else if (rir === 1) {
      nextWeight = weight
      nextReps = reps + 1
      badge = 'PUSH +1 REP'
      badgeTone = 'signal'
      rationale = `Near-maximal effort (RIR 1). Holding ${weight} lb and chasing +1 rep locks in adaptation before the next plate jump.`
    } else {
      nextWeight = weight
      nextReps = reps
      badge = 'CONSOLIDATE'
      badgeTone = 'signal'
      rationale = `Taken to failure (RIR 0). Holding ${weight} × ${reps} lets you own the load with 1 rep in reserve before stepping weight up.`
    }
  } else if (model === 'double') {
    if (reps >= lift.maxRep) {
      nextWeight = weight + step
      nextReps = Math.max(lift.minRep, lift.maxRep - 1)
      badge = `STEP +${step} LB`
      rationale = `Hit the ${lift.maxRep}-rep ceiling at ${weight} lb. Double Progression adds +${step} lb and resets your target to ${nextReps} reps.`
    } else {
      nextWeight = weight
      nextReps = reps + 1
      badge = 'ADD +1 REP'
      badgeTone = 'signal'
      rationale = `Still inside your ${lift.minRep}–${lift.maxRep} rep range. Hold ${weight} lb and earn ${nextReps} clean reps to trigger the next +${step} lb jump.`
    }
  } else {
    if (reps >= lift.maxRep && rir >= 1) {
      nextWeight = weight + step
      nextReps = rir >= 2 ? reps : Math.max(lift.minRep, reps - 1)
      badge = `TIER UP · +${step} LB`
      rationale = `Cleared ${weight} × ${reps} (RIR ${rir}) at the top of your ${lift.minRep}–${lift.maxRep} window. Stepping +${step} lb to ${nextWeight} × ${nextReps} raises projected e1RM cleanly.`
    } else if (rir >= 3) {
      nextWeight = weight + step
      nextReps = reps
      badge = `STEP +${step} LB`
      rationale = `High rep reserve (RIR ${rir}) shows under-dosed load. Adaptive steps +${step} lb right now at ${reps} reps so you don't waste a working week.`
    } else if (rir === 0) {
      nextWeight = weight
      nextReps = reps
      badge = 'HOLD & LOCK'
      badgeTone = 'signal'
      rationale = `Grind set at RIR 0. Adaptive holds ${weight} × ${reps} next session to stabilize bar speed and prevent early CNS stall.`
    } else {
      nextWeight = weight
      nextReps = reps + 1
      badge = 'BEAT BY +1 REP'
      badgeTone = 'signal'
      rationale = `Solid working set at ${weight} × ${reps} (RIR ${rir}). Chasing +1 rep at ${weight} lb pushes estimated 1RM up before stepping the bar.`
    }
  }

  const next1RM = estimate1RM(nextWeight, nextReps)
  const deltaPct = prev1RM > 0 ? Math.round(((next1RM - prev1RM) / prev1RM) * 1000) / 10 : 0
  const plateInfo = computePlatesPerSide(nextWeight)

  return {
    nextWeight,
    nextReps,
    badge,
    badgeTone,
    rationale,
    prev1RM,
    next1RM,
    deltaPct,
    plateInfo,
  }
}

const WALKTHROUGH_STEPS = [
  {
    index: '01',
    step: 'Walk in ready',
    screen: 4,
    metric: '25 / 32 WEEKLY SETS',
    title: 'Open today’s split with targets queued',
    copy: 'Switch Gym Profiles, trigger Short on Time when the floor is packed, check muscle readiness bars, and launch Push A in one tap.',
    alt: 'Racked Today screen showing weekly muscle progress bars, Gym Profile switcher, and Push A session ready to start',
  },
  {
    index: '02',
    step: 'Under the bar',
    screen: 1,
    metric: '195 × 9 → 200 × 9',
    title: 'Exact target beside last time, zero clutter',
    copy: 'Every set sits in high-contrast Signal Yellow with the live color-coded bar stack right in the header and one-tap completion.',
    alt: 'Racked active workout logger showing Barbell Bench Press previous set 195 x 9 beside today target 200 x 9 with Adaptive progression badge',
  },
  {
    index: '03',
    step: 'Zero bar math',
    screen: 2,
    metric: '45 + 25 + 5 + 2.5 / SIDE',
    title: 'Color-coded barbell sleeve in one tap',
    copy: 'See exact plates per side for your gym’s bar and plate inventory, bump +5 / -5 lb, and keep Spotify or Apple Music playing uninterrupted.',
    alt: 'Racked interactive Plate Calculator showing 200 lb loaded as 45 + 25 + 5 + 2.5 per side on a color-coded barbell sleeve',
  },
  {
    index: '04',
    step: 'Prove the trend',
    screen: 5,
    metric: '1000 SCORE · APEX',
    title: 'Strength tier, streak, and moving-forward receipts',
    copy: 'Watch every lift moving forward (+5 lb, +10 lb, +1 rep), track 12-week volume benchmarks, and audit weekly coverage across 14 muscles.',
    alt: 'Racked History screen showing 1000 Apex strength score ring, 9-week streak, 17 lifts moving forward, and per-lift gains',
  },
]

const RESEARCH_PROTOCOLS = [
  {
    code: '01 · Volume Dose',
    studyId: 'study_volume_dose_v1',
    title: 'Hold baseline vs +2 hard sets',
    copy: 'Find out whether extra weekly sets actually speed up your progression or just accumulate fatigue.',
  },
  {
    code: '02 · Rest Intervals',
    studyId: 'study_rest_interval_v1',
    title: '90s vs 150s iso · 150s vs 210s comp',
    copy: 'Measure how rest length changes rep retention and strength velocity on your own lifts.',
  },
  {
    code: '03 · Rep Ceiling',
    studyId: 'study_ceiling_progression_v1',
    title: 'Add weight now vs push +1–2 reps',
    copy: 'Test which progression trigger keeps your estimated 1RM climbing fastest without early stalls.',
  },
]

const ENGINE_PIPELINE = [
  { step: 'Inputs', value: 'Sets · Reps · RIR · Fatigue · Gym Plates' },
  { step: 'Engine', value: '9 Deterministic Models + Signed ML Packs' },
  { step: 'Output', value: 'Exact Next Load + Rationale in < 1 ms Offline' },
]

const MANIFESTO_PILLARS = [
  {
    title: 'Zero social feed.',
    copy: 'You are on the platform to move iron, not farm likes or scroll workout selfies.',
  },
  {
    title: 'Zero account wall.',
    copy: 'Open Racked and log set one immediately. History lives on your iPhone and syncs privately through your own iCloud.',
  },
  {
    title: 'Zero routine caps.',
    copy: 'Save unlimited routines free forever. Bring years of logs from Hevy, Strong, FitNotes, JEFIT, or Boostcamp in 60 seconds.',
  },
]

const FREE_CAPABILITIES = [
  'Unlimited workout logging & full history on device',
  'Unlimited custom routines (no 3–4 routine cap)',
  'Inline bar plate calculator & Lock Screen rest timers',
  '250+ exercises & private 5-app CSV import with preview',
  'Basic progression & guided preview of adaptive targets',
  'Private iCloud sync with zero account required',
]

const PRO_CAPABILITIES = [
  'Adaptive & 9 auto-progression models with plain-English rationale',
  'Weekly muscle coverage map across 14 muscles & one-tap deloads',
  'Gym Profiles (Commercial, Home, Travel) & Time-Crunch scaling',
  'Full estimated 1RM curves, Rep & Load Ladders, and Apex strength tiers',
  'Priority access to Racked Research Lab N-of-1 study packs',
]

const FAQS = [
  {
    question: 'What is free vs Racked Pro?',
    answer:
      'Free includes unlimited logging, unlimited custom routines, inline plate math, Lock Screen timers, iCloud sync, and 5-app CSV import. Racked Pro ($7.99/month, $39.99/year, or $99.99 lifetime) unlocks Adaptive & 9 auto-progression models with rationale, weekly muscle targets, one-tap deloads, Gym Profiles, and full progression analytics.',
  },
  {
    question: 'Is this another bolt-on AI workout generator?',
    answer:
      'No. Racked runs 9 transparent, deterministic progression models locally on your iPhone in under a millisecond — and shows you the plain-English math behind every target. Our upcoming Racked Research Lab uses opt-in, anonymized N-of-1 lifting trajectories to train verified longitudinal models and ship signed updates back to your phone.',
  },
  {
    question: 'Can I import workouts from Hevy or Strong?',
    answer:
      'Yes. Export a CSV from Hevy, Strong, FitNotes, JEFIT, or Boostcamp and preview every workout, routine, and PR locally on your iPhone before saving.',
  },
  {
    question: 'Do I have to rate RIR on every set?',
    answer:
      'No. Weight and reps drive progression automatically. Optional RIR chips sit right inside the keypad whenever you want tighter autoregulation.',
  },
  {
    question: 'Does Racked require creating an account?',
    answer:
      'No. Your training history stays on your iPhone and syncs privately through your personal iCloud account.',
  },
  {
    question: 'Will rest timers pause my music?',
    answer:
      'No. Timers alert cleanly without interrupting Spotify or Apple Music and stay live on your Lock Screen and Dynamic Island.',
  },
]

const CURATED_LINKS = [
  ['/research', 'Racked Research Lab'],
  ['/methodology', 'Progression methodology'],
  ['/surpass-vs-hevy', 'Racked vs Hevy'],
  ['/hevy-alternative', 'Hevy alternative'],
  ['/import-workout-history', 'Import 5-app CSV'],
  ['/tools', 'Free lifting calculators'],
  ['/exercises', 'Exercise library'],
  ['/muscles', 'Muscle groups guide'],
  ['/blog', 'Training guides'],
]

function AppStoreButton({
  href,
  children = 'Start free on iPhone',
  eyebrow = '',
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

function plateClass(plate) {
  if (plate === 45) return 'plate-45'
  if (plate === 35) return 'plate-35'
  if (plate === 25) return 'plate-25'
  if (plate === 10) return 'plate-10'
  if (plate === 5) return 'plate-5'
  return 'plate-2-5'
}

export default function HomeClient() {
  const heroActionsRef = useRef(null)
  const [showConversionDock, setShowConversionDock] = useState(false)
  const [homepageHeroVariant, setHomepageHeroVariant] = useState('control')
  const [homepageHeroExperimentReady, setHomepageHeroExperimentReady] = useState(false)

  const [selectedLiftId, setSelectedLiftId] = useState('bench')
  const [selectedModel, setSelectedModel] = useState('adaptive')
  const [lastWeight, setLastWeight] = useState(195)
  const [lastReps, setLastReps] = useState(9)
  const [lastRir, setLastRir] = useState(2)
  const [activeStepIndex, setActiveStepIndex] = useState(1)

  const heroVariant = homepageHeroVariants[homepageHeroVariant] ?? homepageHeroVariants.control
  const selectedLift = ENGINE_LIFTS.find((l) => l.id === selectedLiftId) ?? ENGINE_LIFTS[0]

  const engineOutput = useMemo(
    () =>
      computeNextSet({
        lift: selectedLift,
        model: selectedModel,
        weight: lastWeight,
        reps: lastReps,
        rir: lastRir,
      }),
    [selectedLift, selectedModel, lastWeight, lastReps, lastRir],
  )

  const activeStep = WALKTHROUGH_STEPS[activeStepIndex] ?? WALKTHROUGH_STEPS[0]

  function handleSelectLift(lift) {
    setSelectedLiftId(lift.id)
    setLastWeight(lift.defaultWeight)
    setLastReps(lift.defaultReps)
    setLastRir(2)
  }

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

      <section className="hero-stage">
        <div className="hero-backdrop" aria-hidden="true">
          <picture>
            <source
              type="image/avif"
              srcSet="/marketing/hero-iron-960.avif 960w, /marketing/hero-iron-1440.avif 1440w, /marketing/hero-iron-1920.avif 1920w"
              sizes="100vw"
            />
            <source
              type="image/webp"
              srcSet="/marketing/hero-iron-960.webp 960w, /marketing/hero-iron-1440.webp 1440w, /marketing/hero-iron-1920.webp 1920w"
              sizes="100vw"
            />
            <img
              src="/marketing/hero-iron-1440.webp"
              alt=""
              className="hero-backdrop-img"
              decoding="async"
            />
          </picture>
          <div className="hero-backdrop-scrim" />
          <div className="hero-backdrop-glow" />
        </div>

        <div className="home-main hero-band">
          <div className="hero-copy">
            <p className="hero-telemetry-line">
              <span className="status-dot-ion" aria-hidden="true" />
              <span>iPhone &amp; Apple Watch · 9 Deterministic Progression Models</span>
            </p>
            <h1 className="hero-title">
              <span>Get stronger.</span>
              <span className="hero-title-signal">Every session.</span>
            </h1>
            <p className="hero-lead">
              Every set adapts to beat your last. The fast gym log that tells you the exact weight to beat — and why. Built for lifters chasing measurable strength and muscle growth on iPhone.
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
              <a href="#engine" className="secondary-button" data-nav-section="try_engine">
                Try the progression engine
              </a>
            </div>
            <p className="hero-proof-line">
              Free unlimited logging · No account required · Import CSV from Hevy, Strong, FitNotes, JEFIT, or Boostcamp
            </p>
          </div>

          <div className="hero-media" data-analytics-media="app_preview">
            <div className="hero-telemetry-chip hero-telemetry-top" aria-hidden="true">
              <div className="telemetry-chip-head">
                <span className="mono-meta">NEXT TARGET</span>
                <span className="ion-pill">TIER UP</span>
              </div>
              <div className="telemetry-chip-figure">
                <strong>200 lb × 9</strong>
                <span className="telemetry-delta">+2.5% e1RM</span>
              </div>
              <div className="telemetry-chip-sub">Last set 195 × 9 · Adaptive</div>
            </div>

            <div className="hero-phone-frame">
              <AppScreenshot
                index={1}
                variant="web"
                priority
                sizes="(max-width: 760px) 72vw, 370px"
                alt="Racked workout logger showing Barbell Bench Press previous set 195 x 9 beside today target 200 x 9"
              />
            </div>

            <div className="hero-telemetry-chip hero-telemetry-bottom" aria-hidden="true">
              <div className="telemetry-chip-head">
                <span className="mono-meta">77.5 LB / SIDE</span>
                <span className="mono-meta">45 LB BAR</span>
              </div>
              <div className="mini-sleeve">
                <span className="sleeve-bar-stub" />
                <span className="sleeve-collar" />
                <span className="mini-plate plate-45">45</span>
                <span className="mini-plate plate-25">25</span>
                <span className="mini-plate plate-5">5</span>
                <span className="mini-plate plate-2-5" />
                <span className="sleeve-bar-end" />
              </div>
              <div className="telemetry-chip-sub">45 + 25 + 5 + 2.5 · Zero bar math</div>
            </div>
          </div>
        </div>
      </section>

      <div className="home-main">
        <section className="section-band loop-band">
          <div className="loop-grid">
            {LOOP_PILLARS.map((item) => (
              <article className="loop-card" key={item.verb}>
                <div className="loop-card-top">
                  <span className="loop-verb">{item.verb}</span>
                  <span className="mono-metric">{item.metric}</span>
                </div>
                <h2 className="loop-title">{item.title}</h2>
                <p className="loop-copy">{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="engine" className="section-band">
          <div className="section-head section-head-split">
            <div>
              <p className="section-kicker">Interactive instrument preview</p>
              <h2 className="section-title">Test the progression engine under your own numbers</h2>
            </div>
            <p className="section-lead">
              Deterministic progression science — not an AI prompt guessing your weights. Dial in your last working set and watch Racked prescribe the next load, per-side plate stack, and rationale instantaneously.
            </p>
          </div>

          <div className="engine-panel">
            <div className="engine-controls">
              <div className="engine-group">
                <span className="engine-label">Exercise</span>
                <div className="engine-pill-row" role="group" aria-label="Choose exercise">
                  {ENGINE_LIFTS.map((lift) => (
                    <button
                      key={lift.id}
                      type="button"
                      onClick={() => handleSelectLift(lift)}
                      className={`engine-pill${selectedLift.id === lift.id ? ' engine-pill-active' : ''}`}
                      aria-pressed={selectedLift.id === lift.id}
                    >
                      {lift.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="engine-group">
                <span className="engine-label">Progression model</span>
                <div className="engine-pill-row" role="group" aria-label="Choose progression model">
                  {ENGINE_MODELS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedModel(m.id)}
                      className={`engine-pill${selectedModel === m.id ? ' engine-pill-active' : ''}`}
                      aria-pressed={selectedModel === m.id}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="engine-steppers">
                <div className="engine-stepper-card">
                  <span className="engine-label">Last working load</span>
                  <div className="stepper-row">
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => setLastWeight((w) => Math.max(45, w - 5))}
                      aria-label="Decrease weight by 5 lb"
                    >
                      −5
                    </button>
                    <strong className="stepper-val">{lastWeight} lb</strong>
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => setLastWeight((w) => Math.min(585, w + 5))}
                      aria-label="Increase weight by 5 lb"
                    >
                      +5
                    </button>
                  </div>
                </div>

                <div className="engine-stepper-card">
                  <span className="engine-label">Reps hit</span>
                  <div className="stepper-row">
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => setLastReps((r) => Math.max(3, r - 1))}
                      aria-label="Decrease reps by 1"
                    >
                      −1
                    </button>
                    <strong className="stepper-val">{lastReps} reps</strong>
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => setLastReps((r) => Math.min(18, r + 1))}
                      aria-label="Increase reps by 1"
                    >
                      +1
                    </button>
                  </div>
                </div>

                <div className="engine-stepper-card">
                  <span className="engine-label">Effort (optional RIR)</span>
                  <div className="rir-row" role="group" aria-label="Reps in reserve">
                    {[0, 1, 2, 3].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setLastRir(r)}
                        className={`rir-chip${lastRir === r ? ' rir-chip-active' : ''}`}
                        aria-pressed={lastRir === r}
                      >
                        {r === 0 ? 'F' : r}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="engine-readout" aria-live="polite">
              <div className="engine-readout-head">
                <div>
                  <span className="engine-label">Prescribed next set</span>
                  <div className="engine-target-figure">
                    <span>{engineOutput.nextWeight}</span>
                    <span className="engine-unit">LB</span>
                    <span className="engine-times">×</span>
                    <span>{engineOutput.nextReps}</span>
                  </div>
                </div>
                <span className={`engine-status-pill engine-status-${engineOutput.badgeTone}`}>
                  {engineOutput.badge}
                </span>
              </div>

              <div className="engine-e1rm-strip">
                <div>
                  <span className="mono-meta">PREVIOUS e1RM</span>
                  <strong>{engineOutput.prev1RM} lb</strong>
                </div>
                <div>
                  <span className="mono-meta">PROJECTED e1RM</span>
                  <strong className="text-ion">{engineOutput.next1RM} lb</strong>
                </div>
                <div>
                  <span className="mono-meta">DELTA</span>
                  <strong className={engineOutput.deltaPct > 0 ? 'text-ion' : 'text-signal'}>
                    {engineOutput.deltaPct > 0 ? `+${engineOutput.deltaPct}%` : `${engineOutput.deltaPct}%`}
                  </strong>
                </div>
              </div>

              <div className="engine-sleeve-box">
                <div className="engine-sleeve-head">
                  <span className="mono-meta">LOAD PER SIDE ({engineOutput.plateInfo.perSide} LB)</span>
                  <span className="mono-figures">
                    {engineOutput.plateInfo.plates.length
                      ? engineOutput.plateInfo.plates.join(' + ')
                      : 'Bar only (45 lb)'}
                  </span>
                </div>
                <div className="live-sleeve" aria-hidden="true">
                  <span className="sleeve-bar-stub" />
                  <span className="sleeve-collar" />
                  {engineOutput.plateInfo.plates.map((plate, i) => (
                    <span key={`${plate}-${i}`} className={`live-plate ${plateClass(plate)}`}>
                      {plate >= 10 ? plate : ''}
                    </span>
                  ))}
                  <span className="sleeve-bar-end" />
                </div>
              </div>

              <p className="engine-rationale">{engineOutput.rationale}</p>
            </div>
          </div>
        </section>

        <section className="section-band">
          <div className="research-spotlight">
            <div className="research-spotlight-head">
              <p className="research-spotlight-kicker">
                <span className="status-dot-ion" aria-hidden="true" />
                <span>Racked Research Lab · Wave 1 Forming</span>
              </p>
              <h2 className="section-title">
                Stop guessing what grows muscle. Join the open N-of-1 hypertrophy experiment.
              </h2>
              <p className="section-lead">
                University studies average 24 untrained students for 8 weeks. We are building an opt-in, anonymous real-world progression lab inside Racked — training stronger longitudinal models on real logged sets and shipping signed updates straight back to your iPhone.
              </p>
              <div className="research-spotlight-actions">
                <Link href="/research" className="app-store-button" data-nav-section="research_lab">
                  <span>Explore Research Lab</span>
                </Link>
                <Link href="/methodology" className="secondary-button">
                  Read progression methodology
                </Link>
              </div>
            </div>

            <div className="pipeline-strip">
              {ENGINE_PIPELINE.map((node, idx) => (
                <div className="pipeline-node" key={node.step}>
                  <span className="mono-index">0{idx + 1} · {node.step}</span>
                  <strong>{node.value}</strong>
                </div>
              ))}
            </div>

            <div className="research-spotlight-grid">
              {RESEARCH_PROTOCOLS.map((item) => (
                <article className="research-spotlight-card" key={item.code}>
                  <div className="research-card-meta">
                    <span className="mono-index">{item.code}</span>
                    <span className="protocol-tag">{item.studyId}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>

            <p className="research-spotlight-foot">
              100% opt-in &amp; anonymous · Zero accounts · Apple App Attest + Ed25519 signed packs · Offline &lt; 1 ms inference under the bar · Founding lifters who import history now start Wave 1 with baselines ready.
            </p>
          </div>
        </section>

        <section id="hiw" className="section-band">
          <div className="section-head section-head-split">
            <div>
              <p className="section-kicker">Gym-floor ergonomics</p>
              <h2 className="section-title">Inside a session from warm-up to PR</h2>
            </div>
            <p className="section-lead">
              Built for chalky hands, loud headphones, and zero tapping friction. Step through how Racked runs a full training session.
            </p>
          </div>

          <div className="session-stage">
            <div className="session-tabs" role="tablist" aria-label="Session walkthrough phases">
              {WALKTHROUGH_STEPS.map((item, idx) => {
                const isActive = idx === activeStepIndex
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`session-tab${isActive ? ' session-tab-active' : ''}`}
                  >
                    <div className="session-tab-top">
                      <span className="mono-index">{item.index} · {item.step}</span>
                      <span className="session-tab-metric">{item.metric}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </button>
                )
              })}
            </div>

            <div className="session-preview" role="tabpanel">
              <div className="session-preview-glow" aria-hidden="true" />
              <div className="session-phone-frame">
                <AppScreenshot
                  index={activeStep.screen}
                  variant="web"
                  sizes="(max-width: 860px) 84vw, 350px"
                  alt={activeStep.alt}
                />
              </div>
              <div className="session-preview-caption">
                <span className="mono-index">{activeStep.index} / 04</span>
                <strong>{activeStep.metric}</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="switch" className="section-band">
          <div className="manifesto-split">
            <div className="manifesto-copy">
              <p className="section-kicker">Built for the platform, not the feed</p>
              <h2 className="section-title">Zero distractions. Switch in 60 seconds.</h2>
              <p className="section-lead">
                Bring years of sets, routines, and PRs from Hevy, Strong, FitNotes, JEFIT, or Boostcamp. Preview every mapped lift locally on your iPhone before saving.
              </p>

              <div className="manifesto-list">
                {MANIFESTO_PILLARS.map((item) => (
                  <article className="manifesto-item" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </article>
                ))}
              </div>

              <div className="manifesto-actions">
                <Link href="/import-workout-history" className="secondary-button">
                  See 5-app CSV import guide
                </Link>
              </div>
            </div>

            <div className="switch-media">
              <div className="switch-phone-frame">
                <AppScreenshot
                  index={6}
                  variant="web"
                  sizes="(max-width: 860px) 84vw, 350px"
                  alt="Racked CSV import screen supporting Hevy, Strong, FitNotes, JEFIT, and Boostcamp"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-band">
          <div className="section-head section-head-split">
            <div>
              <p className="section-kicker">Transparent membership</p>
              <h2 className="section-title">Free forever to log. Pro to automate progression.</h2>
            </div>
            <p className="section-lead">
              No routine paywalls, no hardware lock-in. Use Racked Free indefinitely, or unlock the full 9-model progression engine for a fraction of one coaching session.
            </p>
          </div>

          <div className="tier-grid">
            <article className="tier-card">
              <div className="tier-head">
                <div>
                  <span className="mono-meta">RACKED FREE</span>
                  <h3 className="tier-price">$0 <span>forever</span></h3>
                </div>
                <span className="tier-badge">No account wall</span>
              </div>
              <p className="tier-desc">
                Everything you need to run structured lifting sessions faster than any spreadsheet or routine-capped logger.
              </p>
              <ul className="tier-list">
                {FREE_CAPABILITIES.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>

            <article className="tier-card tier-card-pro">
              <div className="tier-head">
                <div>
                  <span className="mono-meta text-signal">RACKED PRO</span>
                  <h3 className="tier-price">$39.99 <span>/ year</span></h3>
                </div>
                <span className="ion-pill">Full Engine</span>
              </div>
              <p className="tier-desc">
                <strong>Racked Pro</strong> is <span className="mono-figures">$7.99/month, $39.99/year, or $99.99 lifetime.</span> Save unlimited routines free.
              </p>
              <ul className="tier-list">
                {PRO_CAPABILITIES.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <div className="tier-cta">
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
            </article>
          </div>
        </section>

        <section className="section-band">
          <div className="section-head">
            <p className="section-kicker">Direct answers</p>
            <h2 className="section-title">Common questions</h2>
          </div>
          <div className="faq-list">
            {FAQS.map((item, idx) => (
              <details className="faq-item" key={item.question} open={idx === 0}>
                <summary className="faq-q">
                  <span>{item.question}</span>
                  <span className="faq-plus" aria-hidden="true">+</span>
                </summary>
                <p className="faq-a">{item.answer}</p>
              </details>
            ))}
          </div>

          <div className="explore-strip">
            <h3>Explore Racked tools, comparisons, and guides</h3>
            <div className="explore-links">
              {CURATED_LINKS.map(([href, label]) => (
                <Link href={href} className="explore-link" key={href}>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="final-cta-band">
            <div>
              <p className="section-kicker">Ready on the platform</p>
              <h2>Train with a number to beat today</h2>
              <p>Download Racked free on iPhone. Import your CSV in 60 seconds — no account required.</p>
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
        aria-label="Download Racked on iPhone"
      >
        <div className="conversion-dock-copy">
          <strong>Racked for iPhone</strong>
          <span>Free unlimited routines · 5-app CSV import</span>
        </div>
        <AppStoreButton
          href={appStoreUrl('final_cta')}
          content="homepage_mobile_dock"
          eyebrow=""
          experiment="homepage_lower_cta"
          variant="outcome_v1"
          copyVersion={HOMEPAGE_COPY_VERSION}
          ariaLabel="Start free with Racked on iPhone"
        >
          Start free
        </AppStoreButton>
      </div>
    </div>
  )
}
