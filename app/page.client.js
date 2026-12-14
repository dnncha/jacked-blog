'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import AppScreenshot from './components/AppScreenshot'
import { calculatePlateLoad, estimateE1RM } from './tools/calculators.mjs'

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

const HOMEPAGE_COPY_VERSION = 'home_promise_v5_surpass'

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
    index: '01',
    verb: 'Next target',
    metric: '10 models',
    title: 'Know the exact weight to beat',
    copy: 'Every working set sits beside last time with a clear target calculated from your recent lifts, recovery, and gym plates.',
  },
  {
    index: '02',
    verb: 'Load the bar',
    metric: '< 1 ms',
    title: 'Skip the plate math',
    copy: 'Log one-handed with a custom keypad: plates per side, optional RIR chips, kg or lb switching, and Lock Screen rest timers.',
  },
  {
    index: '03',
    verb: 'Track gains',
    metric: '14 muscles',
    title: 'See which lifts are moving',
    copy: 'Track weekly hard sets across 14 muscles, watch your estimated 1RM climb, and finish each session knowing what went up.',
  },
]

const ENGINE_LIFTS = [
  { id: 'bench', name: 'Barbell Bench Press', defaultWeightLb: 195, defaultWeightKg: 87.5, defaultReps: 9, minRep: 7, maxRep: 9 },
  { id: 'squat', name: 'Back Squat', defaultWeightLb: 265, defaultWeightKg: 120, defaultReps: 8, minRep: 5, maxRep: 8 },
  { id: 'row', name: 'Barbell Row', defaultWeightLb: 175, defaultWeightKg: 80, defaultReps: 10, minRep: 8, maxRep: 10 },
  { id: 'ohp', name: 'Overhead Press', defaultWeightLb: 125, defaultWeightKg: 57.5, defaultReps: 8, minRep: 6, maxRep: 8 },
]

const ENGINE_MODELS = [
  { id: 'adaptive', label: 'Adaptive' },
  { id: 'double', label: 'Double Progression' },
  { id: 'rir', label: 'RIR-Based' },
  { id: 'wave', label: 'Wave Loading' },
]

const PLATES_BY_UNIT = {
  lb: { bar: 45, step: 5, max: 585, plates: [45, 35, 25, 10, 5, 2.5] },
  kg: { bar: 20, step: 2.5, max: 265, plates: [25, 20, 15, 10, 5, 2.5, 1.25] },
}

function computeNextSet({ lift, model, weight, reps, rir, unit }) {
  const cfg = PLATES_BY_UNIT[unit] || PLATES_BY_UNIT.lb
  const step = cfg.step
  const prev1RM = estimateE1RM({ weight, reps, rir, increment: 0.5 }).rounded
  let nextWeight = weight
  let nextReps = reps
  let badge = 'Tier up'
  let badgeTone = 'ion'
  let rationale = ''

  if (model === 'wave') {
    if (reps >= lift.maxRep) {
      nextWeight = Math.round((weight + step * 2) * 10) / 10
      nextReps = Math.max(lift.minRep, reps - 2)
      badge = `Wave +${step * 2} ${unit}`
      rationale = `Top of the ${lift.minRep}-${lift.maxRep} wave cleared at ${weight} ${unit} × ${reps}. Add ${step * 2} ${unit} and reset to ${nextReps} reps.`
    } else {
      nextWeight = Math.round((weight + step) * 10) / 10
      nextReps = Math.max(lift.minRep, reps - 1)
      badge = `Step +${step} ${unit}`
      rationale = `Mid-wave climb: adding +${step} ${unit} while trimming 1 rep keeps bar speed crisp and builds toward your top set.`
    }
  } else if (model === 'rir') {
    if (rir >= 3) {
      nextWeight = Math.round((weight + step * 2) * 10) / 10
      nextReps = reps
      badge = `Load +${step * 2} ${unit}`
      rationale = `${rir} reps in reserve means clear headroom. Add ${step * 2} ${unit} at ${reps} reps to land in the RIR 1-2 range.`
    } else if (rir === 2) {
      nextWeight = Math.round((weight + step) * 10) / 10
      nextReps = Math.max(lift.minRep, reps - 1)
      badge = `Step +${step} ${unit}`
      rationale = `Clean execution at RIR 2. Stepping +${step} ${unit} to ${nextWeight} ${unit} × ${nextReps} keeps proximity to failure dialed in without overshooting fatigue.`
    } else if (rir === 1) {
      nextWeight = weight
      nextReps = reps + 1
      badge = 'Push +1 rep'
      badgeTone = 'signal'
      rationale = `Near-maximal effort (RIR 1). Holding ${weight} ${unit} and chasing +1 rep locks in adaptation before the next plate jump.`
    } else {
      nextWeight = weight
      nextReps = reps
      badge = 'Consolidate'
      badgeTone = 'signal'
      rationale = `Taken to failure (RIR 0). Holding ${weight} ${unit} × ${reps} lets you own the load with 1 rep in reserve before stepping weight up.`
    }
  } else if (model === 'double') {
    if (reps >= lift.maxRep) {
      nextWeight = Math.round((weight + step) * 10) / 10
      nextReps = Math.max(lift.minRep, lift.maxRep - 1)
      badge = `Step +${step} ${unit}`
      rationale = `Hit the ${lift.maxRep}-rep ceiling at ${weight} ${unit}. Double Progression adds +${step} ${unit} and resets your target to ${nextReps} reps.`
    } else {
      nextWeight = weight
      nextReps = reps + 1
      badge = 'Add +1 rep'
      badgeTone = 'signal'
      rationale = `Still inside your ${lift.minRep}-${lift.maxRep} rep range. Hold ${weight} ${unit} and hit ${nextReps} clean reps to earn the next +${step} ${unit} jump.`
    }
  } else {
    if (reps >= lift.maxRep && rir >= 1) {
      nextWeight = Math.round((weight + step) * 10) / 10
      nextReps = rir >= 2 ? reps : Math.max(lift.minRep, reps - 1)
      badge = `Tier up · +${step} ${unit}`
      rationale = `Cleared ${weight} ${unit} × ${reps} (RIR ${rir}) at the top of your ${lift.minRep}-${lift.maxRep} range. Move up ${step} ${unit} to ${nextWeight} ${unit} × ${nextReps}.`
    } else if (rir >= 3) {
      nextWeight = Math.round((weight + step) * 10) / 10
      nextReps = reps
      badge = `Step +${step} ${unit}`
      rationale = `High rep reserve (RIR ${rir}) shows under-dosed load. Adaptive steps +${step} ${unit} right now at ${reps} reps so you don't waste a working week.`
    } else if (rir === 0) {
      nextWeight = weight
      nextReps = reps
      badge = 'Hold & lock'
      badgeTone = 'signal'
      rationale = `Grind set at RIR 0. Adaptive holds ${weight} ${unit} × ${reps} next session to stabilize bar speed and prevent early CNS stall.`
    } else {
      nextWeight = weight
      nextReps = reps + 1
      badge = 'Beat by +1 rep'
      badgeTone = 'signal'
      rationale = `Solid working set at ${weight} ${unit} × ${reps} (RIR ${rir}). Chasing +1 rep at ${weight} ${unit} pushes estimated 1RM up before stepping the bar.`
    }
  }

  const next1RM = estimateE1RM({ weight: nextWeight, reps: nextReps, rir, increment: 0.5 }).rounded
  const deltaPct = prev1RM > 0 ? Math.round(((next1RM - prev1RM) / prev1RM) * 1000) / 10 : 0
  const loaded = calculatePlateLoad({ targetWeight: nextWeight, barWeight: cfg.bar, plates: cfg.plates, units: unit })
  const perSide = Math.round((Math.max(0, nextWeight - cfg.bar) / 2) * 100) / 100

  return {
    nextWeight,
    nextReps,
    badge,
    badgeTone,
    rationale,
    prev1RM,
    next1RM,
    deltaPct,
    barWeight: cfg.bar,
    plateInfo: { plates: loaded.eachSide.slice(0, 8), perSide },
  }
}

const WALKTHROUGH_STEPS = [
  {
    index: '01',
    step: 'Walk in ready',
    screen: 4,
    metric: '25 / 32 weekly sets',
    title: 'Open today’s split with targets queued',
    copy: 'Switch Gym Profiles, trigger Short on Time when the floor is packed, check weekly set bars, and launch Push A in one tap.',
    highlights: ['Commercial / Home / Travel gym profiles', 'One-tap Short on Time scaling'],
    alt: 'Surpass Today screen showing weekly muscle progress bars, Gym Profile switcher, and Push A session ready to start',
  },
  {
    index: '02',
    step: 'Under the bar',
    screen: 1,
    metric: '195 × 9 → 200 × 9',
    title: 'Exact target beside last time, zero clutter',
    copy: 'Last time sits directly beside today’s adaptive target with inline bar plates, warm-up sets, and a single thumb tap to log.',
    highlights: ['Live Adaptive target + PR indicator', 'One-handed thumb completion bar'],
    alt: 'Surpass active workout logger showing Barbell Bench Press previous set 195 x 9 beside today target 200 x 9 with Adaptive progression badge',
  },
  {
    index: '03',
    step: 'Zero bar math',
    screen: 2,
    metric: '45 + 25 + 5 + 2.5 / side',
    title: 'Color-coded barbell sleeve in one tap',
    copy: 'See exact plates per side for your gym’s bar and plate inventory, tap to add or strip plates, and keep your music playing.',
    highlights: ['Custom gym plate & bar inventory', 'Interactive sleeve tap-to-strip'],
    alt: 'Surpass interactive Plate Calculator showing 200 lb loaded as 45 + 25 + 5 + 2.5 per side on a color-coded barbell sleeve',
  },
  {
    index: '04',
    step: 'Muscle balance',
    screen: 3,
    metric: '14 muscles mapped',
    title: 'Audit weekly volume across every muscle group',
    copy: 'Spot under-trained muscles before the week closes, set priority targets, and adjust your 8-week block without spreadsheets.',
    highlights: ['Front & back 14-muscle anatomy map', 'Priority volume targets per block'],
    alt: 'Surpass Plan screen showing Push Pull Legs 8-week block and 14-muscle weekly coverage diagram',
  },
  {
    index: '05',
    step: 'Prove the trend',
    screen: 5,
    metric: '1000 Strength · 1.06× ACWR',
    title: 'Performance telemetry, workload corridor, and per-lift progress',
    copy: 'Track your Apex strength score, acute-to-chronic workload ratio, weekly tonnage, density, and RIR zone in one view with zero readiness surveys.',
    highlights: ['ACWR optimal build corridor (0.8×–1.3×)', 'Weekly tonnage, density, hard sets & 9-week streak'],
    alt: 'Surpass History Performance Telemetry screen showing 1000 Apex strength score, 1.06x ACWR workload corridor, 100% RIR zone, weekly tonnage, and muscle volume zones',
  },
]

const RESEARCH_PROTOCOLS = [
  {
    code: '01 · Extra Sets',
    studyId: 'Volume Dose',
    title: 'Hold baseline vs add 2 hard sets',
    copy: 'Test whether 2 extra weekly sets speed up your lifts or just pile on fatigue.',
  },
  {
    code: '02 · Rest Time',
    studyId: 'Rest Intervals',
    title: '90s vs 150s iso · 150s vs 210s comp',
    copy: 'Measure how longer rest changes your rep drop-off and strength gains.',
  },
  {
    code: '03 · Adding Weight',
    studyId: 'Rep Ceiling',
    title: 'Add weight now vs push 1-2 extra reps',
    copy: 'See whether jumping weight right away or pushing extra reps first keeps your lifts climbing longer.',
  },
]

const ENGINE_PIPELINE = [
  { step: 'Inputs', value: 'Sets · Reps · RIR · Fatigue · Gym Plates' },
  { step: 'Engine', value: '10 Progression Models + On-Device ML' },
  { step: 'Output', value: 'Exact Next Weight & Reps Offline' },
]

const MANIFESTO_PILLARS = [
  {
    index: '01',
    title: 'No social feed.',
    copy: 'Open the app, log your sets, and get back under the bar.',
  },
  {
    index: '02',
    title: 'No account wall.',
    copy: 'Log set one right away. Your history stays on your iPhone and backs up through your private iCloud.',
  },
  {
    index: '03',
    title: 'Unlimited routines, free.',
    copy: 'Save as many routines as you want. Bring years of logs from Hevy, Strong, FitNotes, JEFIT, or Boostcamp in 60 seconds.',
  },
]

const FREE_CAPABILITIES = [
  'Unlimited workout logging & full history on device',
  'Unlimited custom routines (no 3-4 routine cap)',
  'Built-in Macros tab with free unlimited barcode scanner & 3 daily AI meal scans',
  'Inline bar plate calculator & Lock Screen rest timers',
  '295+ exercises & private 5-app CSV import with preview',
  'Private iCloud sync with zero account required',
]

const PRO_CAPABILITIES = [
  'Adaptive & 9 auto-progression models (Strength Peak, Doggcrapp, 5/3/1, GZCLP, RP Meso & more) with 1-line rationale',
  'Unlimited AI meal photo, nutrition label, text logging & Fix with AI',
  'HRV Command Center: iPhone Camera Finger PPG, Polar H10 BLE, Poincaré lab & resonance breathing (no $30/mo strap)',
  'On-device GPS gym auto-detect, per-gym cable/stack calibration, guest travel quarantine & camera machine scanner',
  'Weekly muscle coverage map across 14 muscles, Strength Telemetry Lab, 1RM–12RM matrix & one-tap deloads',
]

const FAQS = [
  {
    question: 'What is free vs Surpass Pro?',
    answer:
      'Free includes unlimited logging, unlimited custom routines, free barcode macro scanning, 3 daily AI meal scans, inline plate math, Lock Screen timers, iCloud sync, and 5-app CSV import. Surpass Pro ($7.99/month, $39.99/year, or $99.99 lifetime) replaces separate gym, macro, and HRV subscriptions with all 10 progression models, 12-week Strength Peak, unlimited AI meal scanning, HRV readiness (Camera PPG & Polar H10), GPS gym calibration, and full Telemetry Lab.',
  },
  {
    question: 'Does Surpass really replace separate macro and HRV apps?',
    answer:
      'Yes. Surpass includes a dedicated Macros tab with free unlimited barcode scanning plus AI meal photo, nutrition label, and Fix with AI logging — and an HRV Command Center supporting iPhone Camera Finger PPG (no wearable required), Polar H10 BLE chest straps, Apple Health fusion, Poincaré plots, and resonance breathing.',
  },
  {
    question: 'Is this another AI workout generator?',
    answer:
      'No. Surpass uses 10 clear progression models and offline on-device checks to calculate your next set in under a millisecond, and shows you the plain math behind every target. Upcoming Research Lab self-tests will be free and opt-in.',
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
    question: 'Does Surpass require creating an account?',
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
  ['/research', 'Surpass Research Lab'],
  ['/methodology', 'Progression methodology'],
  ['/surpass-vs-hevy', 'Surpass vs Hevy'],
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

function plateClass(plate, unit = 'lb') {
  if (plate === 45) return 'plate-45'
  if (plate === 35) return 'plate-35'
  if (plate === 25) return unit === 'kg' ? 'plate-45' : 'plate-25'
  if (plate === 20) return 'plate-35'
  if (plate === 15) return 'plate-25'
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
  const [engineUnit, setEngineUnit] = useState('lb')
  const [lastWeight, setLastWeight] = useState(195)
  const [weightInput, setWeightInput] = useState('195')
  const [lastReps, setLastReps] = useState(9)
  const [lastRir, setLastRir] = useState(2)
  const [activeStepIndex, setActiveStepIndex] = useState(0)

  const heroVariant = homepageHeroVariants[homepageHeroVariant] ?? homepageHeroVariants.control
  const selectedLift = ENGINE_LIFTS.find((l) => l.id === selectedLiftId) ?? ENGINE_LIFTS[0]
  const unitConfig = PLATES_BY_UNIT[engineUnit] || PLATES_BY_UNIT.lb

  const engineOutput = useMemo(
    () =>
      computeNextSet({
        lift: selectedLift,
        model: selectedModel,
        weight: lastWeight,
        reps: lastReps,
        rir: lastRir,
        unit: engineUnit,
      }),
    [selectedLift, selectedModel, lastWeight, lastReps, lastRir, engineUnit],
  )

  const activeStep = WALKTHROUGH_STEPS[activeStepIndex] ?? WALKTHROUGH_STEPS[0]

  function setEngineWeight(nextWeight) {
    const clamped = Math.max(unitConfig.bar, Math.min(unitConfig.max, Math.round(nextWeight * 10) / 10))
    setLastWeight(clamped)
    setWeightInput(String(clamped))
  }

  function handleSelectLift(lift) {
    const nextWeight = engineUnit === 'kg' ? lift.defaultWeightKg : lift.defaultWeightLb
    setSelectedLiftId(lift.id)
    setLastWeight(nextWeight)
    setWeightInput(String(nextWeight))
    setLastReps(lift.defaultReps)
    setLastRir(2)
  }

  function handleSelectUnit(nextUnit) {
    if (nextUnit === engineUnit) return
    const nextCfg = PLATES_BY_UNIT[nextUnit]
    const converted = nextUnit === 'kg' ? lastWeight / 2.20462 : lastWeight * 2.20462
    const snapped = Math.round(Math.max(nextCfg.bar, Math.min(nextCfg.max, Math.round(converted / nextCfg.step) * nextCfg.step)) * 10) / 10
    setEngineUnit(nextUnit)
    setLastWeight(snapped)
    setWeightInput(String(snapped))
  }

  function stepWalkthrough(delta) {
    setActiveStepIndex((prev) => (prev + delta + WALKTHROUGH_STEPS.length) % WALKTHROUGH_STEPS.length)
  }

  function handleWalkthroughKeyDown(event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      stepWalkthrough(1)
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      stepWalkthrough(-1)
    }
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
        </div>

        <div className="home-main hero-band">
          <div className="hero-copy">
            <p className="hero-telemetry-line">
              <span className="status-dot-ion" aria-hidden="true" />
              <span>iPhone · 10 progression models · Offline first</span>
            </p>
            <h1 className="hero-title">
              <span>Get stronger.</span>
              <span className="hero-title-signal">Every session.</span>
            </h1>
            <p className="hero-lead">
              The fast gym log that tells you the exact weight to beat, and why. Every set adapts from your last workout so you never guess what to load next.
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
              <a href="/training-audit/" className="secondary-button" data-nav-section="training_audit">
                Analyse my training free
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
                sizes="(max-width: 760px) 78vw, 340px"
                alt="Surpass workout logger showing Barbell Bench Press previous set 195 x 9 beside today target 200 x 9"
              />
            </div>

            <div className="hero-instrument-bar" aria-label="Live workout preview readout">
              <div className="instrument-cell">
                <span className="mono-meta">Next target</span>
                <strong>200 lb × 9</strong>
              </div>
              <div className="instrument-cell">
                <span className="mono-meta">Projected</span>
                <strong className="text-ion">+2.5% e1RM</strong>
              </div>
              <div className="instrument-cell">
                <span className="mono-meta">Per side</span>
                <strong>45 + 25 + 5 + 2.5</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band band-paper loop-band" aria-label="Core training loop">
        <div className="band-inner">
          <div className="loop-grid">
            {LOOP_PILLARS.map((item) => (
              <article className="loop-card" key={item.verb}>
                <div className="loop-card-top">
                  <span className="mono-index">{item.index} · {item.verb}</span>
                </div>
                <div className="loop-big-metric">{item.metric}</div>
                <h2 className="loop-title">{item.title}</h2>
                <p className="loop-copy">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="hiw" className="band band-dark">
        <div className="band-inner">
          <div className="section-head">
            <p className="section-kicker">Interactive walkthrough</p>
            <div className="section-head-row">
              <h2 className="section-title">From warm-up to new PR</h2>
              <p className="section-lead">
                Built for one-handed logging between sets with headphones on. Step through five real screens from a live workout.
              </p>
            </div>
          </div>

          <div className="stageshow-shell">
            <div
              className="stageshow-rail"
              role="tablist"
              aria-label="Session walkthrough phases"
              onKeyDown={handleWalkthroughKeyDown}
            >
              {WALKTHROUGH_STEPS.map((item, idx) => {
                const isActive = idx === activeStepIndex
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    id={`stage-tab-${item.index}`}
                    aria-controls={`stage-panel-${item.index}`}
                    aria-selected={isActive}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`stageshow-chapter${isActive ? ' stageshow-chapter-active' : ''}`}
                  >
                    <div className="stageshow-chapter-head">
                      <span className="mono-index">{item.index} · {item.step}</span>
                      <span className="stageshow-chapter-metric">{item.metric}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </button>
                )
              })}
            </div>

            <div
              className="stageshow-stage"
              role="tabpanel"
              id={`stage-panel-${activeStep.index}`}
              aria-labelledby={`stage-tab-${activeStep.index}`}
            >
              <div className="stageshow-toolbar">
                <span className="mono-meta">
                  Screen {activeStep.index} / 0{WALKTHROUGH_STEPS.length} · {activeStep.step}
                </span>
                <div className="stageshow-nav">
                  <button
                    type="button"
                    className="stageshow-nav-btn"
                    onClick={() => stepWalkthrough(-1)}
                    aria-label="Previous walkthrough screen"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    className="stageshow-nav-btn"
                    onClick={() => stepWalkthrough(1)}
                    aria-label="Next walkthrough screen"
                  >
                    Next
                  </button>
                </div>
              </div>

              <div className="stageshow-viewport">
                <div className="session-phone-frame stageshow-phone-enter" key={activeStep.screen}>
                  <AppScreenshot
                    index={activeStep.screen}
                    variant="web"
                    sizes="(max-width: 860px) 82vw, 310px"
                    alt={activeStep.alt}
                  />
                </div>
              </div>

              <div className="stageshow-ledger">
                <div className="stageshow-ledger-metric">
                  <span className="mono-meta">On screen</span>
                  <strong>{activeStep.metric}</strong>
                </div>
                <ul className="stageshow-highlights">
                  {activeStep.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="engine" className="band band-paper">
        <div className="band-inner">
          <div className="section-head">
            <p className="section-kicker">Progression engine</p>
            <div className="section-head-row">
              <h2 className="section-title">Test the math with your own numbers</h2>
              <p className="section-lead">
                Enter your last working set. Surpass calculates the next weight, reps, and plates per side using clear rules you can inspect right here.
              </p>
            </div>
          </div>

          <div className="engine-panel">
            <div className="engine-controls">
              <div className="engine-group">
                <div className="engine-group-head">
                  <span className="engine-label">Exercise</span>
                  <div className="unit-switch" role="group" aria-label="Weight unit">
                    {['lb', 'kg'].map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => handleSelectUnit(u)}
                        className={`unit-switch-btn${engineUnit === u ? ' unit-switch-btn-active' : ''}`}
                        aria-pressed={engineUnit === u}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>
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
                  <span className="engine-label">Last load ({engineUnit})</span>
                  <div className="stepper-row">
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => setEngineWeight(lastWeight - unitConfig.step)}
                      aria-label={`Decrease weight by ${unitConfig.step} ${engineUnit}`}
                    >
                      −{unitConfig.step}
                    </button>
                    <input
                      type="number"
                      inputMode="decimal"
                      className="stepper-input"
                      aria-label={`Last working load in ${engineUnit}`}
                      min={unitConfig.bar}
                      max={unitConfig.max}
                      step={unitConfig.step}
                      value={weightInput}
                      onChange={(e) => {
                        const raw = e.target.value
                        setWeightInput(raw)
                        if (raw === '') return
                        const parsed = Number(raw)
                        if (Number.isFinite(parsed) && parsed >= unitConfig.bar && parsed <= unitConfig.max) {
                          setLastWeight(Math.round(parsed * 10) / 10)
                        }
                      }}
                      onBlur={() => {
                        const parsed = Number(weightInput)
                        if (weightInput === '' || !Number.isFinite(parsed)) {
                          setWeightInput(String(lastWeight))
                          return
                        }
                        setEngineWeight(parsed)
                      }}
                    />
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => setEngineWeight(lastWeight + unitConfig.step)}
                      aria-label={`Increase weight by ${unitConfig.step} ${engineUnit}`}
                    >
                      +{unitConfig.step}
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
                  <span className="engine-label">Effort (RIR)</span>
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
                    <span className="engine-unit">{engineUnit}</span>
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
                  <span className="mono-meta">Previous e1RM</span>
                  <strong>{engineOutput.prev1RM} {engineUnit}</strong>
                </div>
                <div>
                  <span className="mono-meta">Projected e1RM</span>
                  <strong className="text-ion">{engineOutput.next1RM} {engineUnit}</strong>
                </div>
                <div>
                  <span className="mono-meta">Delta</span>
                  <strong className={engineOutput.deltaPct > 0 ? 'text-ion' : 'text-signal'}>
                    {engineOutput.deltaPct > 0 ? `+${engineOutput.deltaPct}%` : `${engineOutput.deltaPct}%`}
                  </strong>
                </div>
              </div>

              <div className="engine-sleeve-box">
                <div className="engine-sleeve-head">
                  <span className="mono-meta">Load per side ({engineOutput.plateInfo.perSide} {engineUnit})</span>
                  <span className="mono-figures">
                    {engineOutput.plateInfo.plates.length
                      ? engineOutput.plateInfo.plates.join(' + ')
                      : `Bar only (${engineOutput.barWeight} ${engineUnit})`}
                  </span>
                </div>
                <div className="live-sleeve" aria-hidden="true">
                  <span className="sleeve-bar-stub" />
                  <span className="sleeve-collar" />
                  {engineOutput.plateInfo.plates.map((plate, i) => (
                    <span key={`${plate}-${i}`} className={`live-plate ${plateClass(plate, engineUnit)}`}>
                      {plate >= 10 ? plate : ''}
                    </span>
                  ))}
                  <span className="sleeve-bar-end" />
                </div>
              </div>

              <p className="engine-rationale">{engineOutput.rationale}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band band-dark">
        <div className="band-inner">
          <div className="research-spotlight">
            <div className="research-spotlight-head">
              <p className="research-spotlight-kicker">
                <span className="status-dot-ion" aria-hidden="true" />
                <span>Surpass Research Lab · Wave 1 specs published</span>
              </p>
              <h2 className="section-title">
                Stop guessing what builds muscle. Test it on your own workouts.
              </h2>
              <p className="section-lead">
                Most lifting studies track 24 college students for 8 weeks. Surpass is adding free, opt-in 2-week self-tests so you can measure whether extra sets, longer rest, or extra reps make your lifts move faster.
              </p>
              <div className="research-spotlight-actions">
                <Link href="/research/#experiments" className="app-store-button" data-nav-section="research_lab">
                  <span>Inspect Wave 1 protocols</span>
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
              Free &amp; opt-in when Wave 1 opens · Zero accounts · Offline &lt; 1 ms inference live today · Import history now so your 20-session baseline is ready.
            </p>
          </div>
        </div>
      </section>

      <section id="switch" className="band band-paper">
        <div className="band-inner">
          <div className="manifesto-split">
            <div className="manifesto-copy">
              <p className="section-kicker">Switch in 60 seconds</p>
              <h2 className="section-title">Bring your workout history. Keep training.</h2>
              <p className="section-lead">
                Import your sets, routines, and PRs from Hevy, Strong, FitNotes, JEFIT, or Boostcamp. Preview every lift on your iPhone before saving.
              </p>

              <div className="manifesto-list">
                {MANIFESTO_PILLARS.map((item) => (
                  <article className="manifesto-item" key={item.title}>
                    <span className="mono-index">{item.index}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.copy}</p>
                    </div>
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
                  sizes="(max-width: 860px) 82vw, 310px"
                  alt="Surpass CSV import screen supporting Hevy, Strong, FitNotes, JEFIT, and Boostcamp"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band band-paper band-paper-border">
        <div className="band-inner">
          <div className="section-head">
            <p className="section-kicker">Pricing</p>
            <div className="section-head-row">
              <h2 className="section-title">One app replaces a $250+/yr lifting stack.</h2>
              <p className="section-lead">
                Use Surpass Free forever with unlimited routines and free barcode macro scanning. Upgrade to Pro ($39.99/yr or $99.99 lifetime) for all 10 progression models, unlimited AI meal scanning, camera/Polar HRV readiness, and any-gym calibration.
              </p>
            </div>
          </div>

          <div className="tier-grid">
            <article className="tier-card">
              <div className="tier-head">
                <div>
                  <span className="mono-meta">Surpass Free</span>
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
                  <span className="mono-meta text-signal">Surpass Pro</span>
                  <h3 className="tier-price">$39.99 <span>/ year</span></h3>
                </div>
                <span className="ion-pill">Full Engine</span>
              </div>
              <p className="tier-desc">
                <strong>Surpass Pro</strong> is <span className="mono-figures">$7.99/month, $39.99/year, or $99.99 lifetime.</span> Save unlimited routines free.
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
        </div>
      </section>

      <section className="band band-paper band-paper-border">
        <div className="band-inner">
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
            <h3>Explore Surpass tools, comparisons, and guides</h3>
            <div className="explore-links">
              {CURATED_LINKS.map(([href, label]) => (
                <Link href={href} className="explore-link" key={href}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band band-signal">
        <div className="band-inner">
          <div className="final-cta-band">
            <div>
              <p className="section-kicker final-cta-kicker">Start today</p>
              <h2>Train with a number to beat today</h2>
              <p>Download Surpass free on iPhone. Import your CSV in 60 seconds. No account required.</p>
            </div>
            <div className="final-cta-actions">
              <AppStoreButton
                href={appStoreUrl('final_cta')}
                content="homepage_final"
                eyebrow=""
                experiment="homepage_lower_cta"
                variant="outcome_v1"
                copyVersion={HOMEPAGE_COPY_VERSION}
                className="app-store-button-dark"
              >
                Start free on iPhone
              </AppStoreButton>
            </div>
          </div>
        </div>
      </section>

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
