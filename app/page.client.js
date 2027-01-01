'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { QRCodeSVG } from 'qrcode.react'
import { buildAppStoreUrl } from './campaign.mjs'
import { calculatePlateLoad, estimateE1RM } from './tools/calculators.mjs'

const HOMEPAGE_COPY_VERSION = 'home_craft_v1'

const appStoreUrl = (placement) => {
  const campaigns = {
    hero: 'surpass_coach_home_hero',
    download: 'surpass_coach_home_download',
    final_cta: 'surpass_coach_home_final',
  }
  return buildAppStoreUrl(campaigns[placement] || 'surpass_coach')
}

const LIFTS = [
  {
    id: 'bench',
    short: 'Bench Press',
    name: 'Barbell Bench Press',
    muscle: 'Chest',
    defaultWeightLb: 195,
    defaultWeightKg: 87.5,
    defaultReps: 9,
    minRep: 7,
    maxRep: 9,
    restSec: 150,
    historyLb: [242, 245, 248, 250, 253, 256, 258, 261, 264, 267, 270],
  },
  {
    id: 'squat',
    short: 'Back Squat',
    name: 'Back Squat',
    muscle: 'Quads',
    defaultWeightLb: 265,
    defaultWeightKg: 120,
    defaultReps: 8,
    minRep: 5,
    maxRep: 8,
    restSec: 180,
    historyLb: [322, 326, 330, 334, 338, 342, 345, 348, 352, 355, 358],
  },
  {
    id: 'row',
    short: 'Barbell Row',
    name: 'Barbell Row',
    muscle: 'Back',
    defaultWeightLb: 175,
    defaultWeightKg: 80,
    defaultReps: 10,
    minRep: 8,
    maxRep: 10,
    restSec: 120,
    historyLb: [218, 221, 224, 227, 230, 232, 235, 238, 240, 243, 246],
  },
  {
    id: 'ohp',
    short: 'Overhead Press',
    name: 'Overhead Press',
    muscle: 'Shoulders',
    defaultWeightLb: 125,
    defaultWeightKg: 57.5,
    defaultReps: 8,
    minRep: 6,
    maxRep: 8,
    restSec: 150,
    historyLb: [148, 150, 152, 154, 156, 158, 160, 162, 164, 166, 168],
  },
]

const MODELS = [
  { id: 'adaptive', label: 'Adaptive', summary: 'Steps load or reps from bar speed and RIR.' },
  { id: 'double', label: 'Double Progression', summary: 'Fill the rep ceiling, then add a plate jump.' },
  { id: 'rir', label: 'RIR-Based', summary: 'Holds effort in the 1–2 reps-in-reserve window.' },
  { id: 'wave', label: 'Wave Loading', summary: 'Climbs heavier across a structured rep wave.' },
]

const PLATES_BY_UNIT = {
  lb: { bar: 45, step: 5, max: 585, plates: [45, 35, 25, 10, 5, 2.5] },
  kg: { bar: 20, step: 2.5, max: 265, plates: [25, 20, 15, 10, 5, 2.5, 1.25] },
}

const PLATE_VISUAL = {
  45: { h: 78, w: 16, tone: 'blue' },
  35: { h: 70, w: 15, tone: 'amber' },
  25: { h: 64, w: 14, tone: 'emerald' },
  20: { h: 74, w: 15, tone: 'blue' },
  15: { h: 64, w: 14, tone: 'amber' },
  10: { h: 52, w: 12, tone: 'silver' },
  5: { h: 42, w: 10, tone: 'steel' },
  2.5: { h: 34, w: 9, tone: 'steel' },
  1.25: { h: 28, w: 8, tone: 'steel' },
}

const BASE_MUSCLES = [
  { name: 'Chest', done: 11, target: 12 },
  { name: 'Back', done: 13, target: 15 },
  { name: 'Quads', done: 9, target: 12 },
  { name: 'Shoulders', done: 7, target: 10 },
]

function computeNextSet({ lift, model, weight, reps, rir, unit }) {
  const cfg = PLATES_BY_UNIT[unit] || PLATES_BY_UNIT.lb
  const step = cfg.step
  const prev1RM = estimateE1RM({ weight, reps, rir, increment: 0.5 }).rounded
  let nextWeight = weight
  let nextReps = reps
  let rationale = ''

  if (model === 'wave') {
    if (reps >= lift.maxRep) {
      nextWeight = Math.round((weight + step * 2) * 10) / 10
      nextReps = Math.max(lift.minRep, reps - 2)
      rationale = `Top of the ${lift.minRep}–${lift.maxRep} wave cleared. Step up ${step * 2} ${unit} for ${nextReps} crisp reps.`
    } else {
      nextWeight = Math.round((weight + step) * 10) / 10
      nextReps = Math.max(lift.minRep, reps - 1)
      rationale = `Mid-wave climb: add ${step} ${unit} and trim one rep to keep bar speed sharp.`
    }
  } else if (model === 'rir') {
    if (rir >= 3) {
      nextWeight = Math.round((weight + step * 2) * 10) / 10
      rationale = `${rir} reps in reserve leaves clear headroom. Add ${step * 2} ${unit} at ${reps} reps.`
    } else if (rir === 2) {
      nextWeight = Math.round((weight + step) * 10) / 10
      nextReps = Math.max(lift.minRep, reps - 1)
      rationale = `Clean execution at RIR 2. Add ${step} ${unit} to stay in the 1–2 RIR growth zone.`
    } else if (rir === 1) {
      nextReps = reps + 1
      rationale = `Hold ${weight} ${unit} and take one extra rep before jumping plates.`
    } else {
      rationale = `Taken to failure. Hold ${weight} ${unit} × ${reps} until bar speed stabilizes.`
    }
  } else if (model === 'double') {
    if (reps >= lift.maxRep) {
      nextWeight = Math.round((weight + step) * 10) / 10
      nextReps = Math.max(lift.minRep, lift.maxRep - 1)
      rationale = `Hit the ${lift.maxRep}-rep ceiling. Add ${step} ${unit} and reset to ${nextReps} reps.`
    } else {
      nextReps = reps + 1
      rationale = `Inside your ${lift.minRep}–${lift.maxRep} range. Hold ${weight} ${unit} and chase ${nextReps} clean reps.`
    }
  } else if (reps >= lift.maxRep && rir >= 1) {
    nextWeight = Math.round((weight + step) * 10) / 10
    nextReps = rir >= 2 ? reps : Math.max(lift.minRep, reps - 1)
    rationale = `Cleared ${weight} ${unit} × ${reps} at RIR ${rir}. Move up ${step} ${unit} to ${nextWeight} ${unit} × ${nextReps}.`
  } else if (rir >= 3) {
    nextWeight = Math.round((weight + step) * 10) / 10
    rationale = `High reserve at RIR ${rir}. Step up ${step} ${unit} now at ${reps} reps.`
  } else if (rir === 0) {
    rationale = `Grind set at RIR 0. Hold ${weight} ${unit} × ${reps} next session to lock in speed.`
  } else {
    nextReps = reps + 1
    rationale = `Hold ${weight} ${unit} and beat last time by one clean rep to lift your e1RM.`
  }

  const next1RM = estimateE1RM({ weight: nextWeight, reps: nextReps, rir, increment: 0.5 }).rounded
  const deltaPct = prev1RM > 0 ? Math.round(((next1RM - prev1RM) / prev1RM) * 1000) / 10 : 0
  const loaded = calculatePlateLoad({ targetWeight: nextWeight, barWeight: cfg.bar, plates: cfg.plates, units: unit })
  const perSide = Math.round((Math.max(0, nextWeight - cfg.bar) / 2) * 100) / 100

  return {
    nextWeight,
    nextReps,
    rationale,
    prev1RM,
    next1RM,
    deltaPct,
    barWeight: cfg.bar,
    plates: loaded.eachSide.slice(0, 7),
    perSide,
  }
}

function formatClock(sec) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function formatNowParts(date) {
  const day = date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })
  const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: false })
  return { day, time }
}

export default function HomeClient() {
  const [liftId, setLiftId] = useState('bench')
  const [unit, setUnit] = useState('lb')
  const [modelId, setModelId] = useState('adaptive')
  const [weight, setWeight] = useState(195)
  const [reps, setReps] = useState(9)
  const [rir, setRir] = useState(2)
  const [loggedSets, setLoggedSets] = useState({ Chest: 0, Back: 0, Quads: 0, Shoulders: 0 })
  const [restSeconds, setRestSeconds] = useState(0)
  const [restRunning, setRestRunning] = useState(false)
  const [selectedWeek, setSelectedWeek] = useState(11)
  const [dayMode, setDayMode] = useState('training')
  const [qrOpen, setQrOpen] = useState(false)
  const [clockText, setClockText] = useState({ day: 'Today', time: '09:41' })

  const lift = useMemo(() => LIFTS.find((item) => item.id === liftId) || LIFTS[0], [liftId])
  const cfg = PLATES_BY_UNIT[unit] || PLATES_BY_UNIT.lb

  const calc = useMemo(
    () => computeNextSet({ lift, model: modelId, weight, reps, rir, unit }),
    [lift, modelId, weight, reps, rir, unit],
  )

  useEffect(() => {
    const updateClock = () => setClockText(formatNowParts(new Date()))
    updateClock()
    const id = setInterval(updateClock, 30000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (!restRunning || restSeconds <= 0) return undefined
    const id = setInterval(() => {
      setRestSeconds((prev) => {
        if (prev <= 1) {
          setRestRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [restRunning, restSeconds])

  useEffect(() => {
    if (!qrOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setQrOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [qrOpen])

  const selectLift = (nextId) => {
    const nextLift = LIFTS.find((item) => item.id === nextId) || LIFTS[0]
    setLiftId(nextLift.id)
    setWeight(unit === 'kg' ? nextLift.defaultWeightKg : nextLift.defaultWeightLb)
    setReps(nextLift.defaultReps)
  }

  const switchUnit = (nextUnit) => {
    if (nextUnit === unit) return
    const nextCfg = PLATES_BY_UNIT[nextUnit]
    const converted = nextUnit === 'kg' ? weight / 2.20462 : weight * 2.20462
    const snapped = Math.max(nextCfg.bar, Math.round(converted / nextCfg.step) * nextCfg.step)
    setUnit(nextUnit)
    setWeight(snapped)
  }

  const stepWeight = (delta) => {
    setWeight((prev) => {
      const next = Math.round((prev + delta) * 10) / 10
      return Math.min(cfg.max, Math.max(cfg.bar, next))
    })
  }

  const logCurrentSet = () => {
    setLoggedSets((prev) => ({
      ...prev,
      [lift.muscle]: (prev[lift.muscle] || 0) + 1,
    }))
    setRestSeconds(lift.restSec)
    setRestRunning(true)
  }

  const totalLogged = Object.values(loggedSets).reduce((sum, count) => sum + count, 0)

  const weekSeries = useMemo(() => {
    const factor = unit === 'kg' ? 1 / 2.20462 : 1
    const base = lift.historyLb.map((val) => Math.round(val * factor))
    return [...base, Math.round(calc.next1RM)]
  }, [lift, unit, calc.next1RM])

  const maxWeekVal = Math.max(...weekSeries, 1)
  const minWeekVal = Math.min(...weekSeries)
  const activeWeekVal = weekSeries[selectedWeek] ?? weekSeries[weekSeries.length - 1]
  const displayRest = restRunning ? restSeconds : lift.restSec

  const heroUrl = appStoreUrl('hero')
  const finalUrl = appStoreUrl('final_cta')
  const dockUrl = appStoreUrl('download')

  return (
    <div className="fk-page">
      <section className="fk-hero" aria-label="Introduction">
        <div className="fk-wrap fk-hero-inner">
          <h1 className="fk-h1">
            Get stronger.
            <br />
            Every session<span className="fk-dot">.</span>
          </h1>
          <p className="fk-lead">
            Know the exact weight to beat on every set, with live plate math, Lock Screen rest timers, and weekly muscle tracking on iPhone.
          </p>
          <div className="fk-cta-group">
            <a
              href={heroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fk-store-badge-link"
              data-global-cta="homepage_hero"
              data-app-store-placement="hero"
              data-hero-presentation="badge"
              data-copy-version={HOMEPAGE_COPY_VERSION}
              aria-label="Download Surpass on the App Store"
            >
              <img
                src="/marketing/app-store-badge.svg"
                alt="Download on the App Store"
                width="180"
                height="60"
                className="fk-store-badge-img"
              />
            </a>
            <button
              type="button"
              className="fk-qr-trigger"
              data-qr-opener="hero"
              onClick={() => setQrOpen(true)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 18v3" />
              </svg>
              <span>On a computer? Scan with your iPhone</span>
            </button>
          </div>
        </div>
      </section>

      <section className="fk-stage" id="instrument" aria-labelledby="instrument-heading">
        <div className="fk-wrap">
          <h2 id="instrument-heading" className="fk-sr-only">
            Try a working set
          </h2>
          <div className="fk-dial-card">
            <div className="fk-face" aria-live="polite">
              <div className="fk-face-main">
                <span className="fk-face-num">{calc.nextWeight}</span>
                <span className="fk-face-unit">{unit}</span>
                <span className="fk-face-x">×</span>
                <span className="fk-face-num">{calc.nextReps}</span>
              </div>
              <div className="fk-face-meta">
                <span>{lift.name}</span>
                <span>·</span>
                <span>Last {weight} {unit} × {reps}</span>
                <span>·</span>
                <span>RIR {rir}</span>
                <span>·</span>
                <span>{calc.deltaPct >= 0 ? `+${calc.deltaPct}%` : `${calc.deltaPct}%`} e1RM</span>
              </div>
            </div>

            <div className="fk-dial-top">
              <div className="fk-lift-pills" role="tablist" aria-label="Select exercise">
                {LIFTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={item.id === lift.id}
                    className={`fk-pill${item.id === lift.id ? ' is-active' : ''}`}
                    onClick={() => selectLift(item.id)}
                  >
                    {item.short}
                  </button>
                ))}
              </div>
              <div className="fk-unit-toggle" role="group" aria-label="Weight unit">
                <button
                  type="button"
                  className={`fk-unit-btn${unit === 'lb' ? ' is-active' : ''}`}
                  onClick={() => switchUnit('lb')}
                >
                  lb
                </button>
                <button
                  type="button"
                  className={`fk-unit-btn${unit === 'kg' ? ' is-active' : ''}`}
                  onClick={() => switchUnit('kg')}
                >
                  kg
                </button>
              </div>
            </div>

            <div className="fk-controls-row">
              <div className="fk-stepper" aria-label="Adjust previous weight">
                <span className="fk-stepper-label">Last weight</span>
                <div className="fk-stepper-btns">
                  <button type="button" className="fk-step-btn" onClick={() => stepWeight(-cfg.step)} aria-label="Decrease weight">
                    −{cfg.step}
                  </button>
                  <span className="fk-step-val">{weight} {unit}</span>
                  <button type="button" className="fk-step-btn" onClick={() => stepWeight(cfg.step)} aria-label="Increase weight">
                    +{cfg.step}
                  </button>
                </div>
              </div>

              <div className="fk-stepper" aria-label="Adjust previous reps">
                <span className="fk-stepper-label">Last reps</span>
                <div className="fk-stepper-btns">
                  <button type="button" className="fk-step-btn" onClick={() => setReps((r) => Math.max(1, r - 1))} aria-label="Decrease reps">
                    −1
                  </button>
                  <span className="fk-step-val">{reps}</span>
                  <button type="button" className="fk-step-btn" onClick={() => setReps((r) => Math.min(20, r + 1))} aria-label="Increase reps">
                    +1
                  </button>
                </div>
              </div>

              <div className="fk-stepper" aria-label="Reps in reserve">
                <span className="fk-stepper-label">Effort (RIR)</span>
                <div className="fk-rir-row">
                  {[0, 1, 2, 3].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`fk-rir-btn${rir === val ? ' is-active' : ''}`}
                      onClick={() => setRir(val)}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="fk-dial-actions">
              <button type="button" className="fk-primary-btn" onClick={logCurrentSet}>
                <span>{totalLogged > 0 ? `Log Set ${totalLogged + 1} · Start ${formatClock(lift.restSec)} Rest` : 'Log This Set'}</span>
              </button>
              {restRunning ? (
                <button
                  type="button"
                  className="fk-ghost-btn"
                  onClick={() => {
                    setRestRunning(false)
                    setRestSeconds(0)
                  }}
                >
                  Rest {formatClock(restSeconds)} · Stop
                </button>
              ) : null}
            </div>
          </div>

          <p className="fk-boundary-note">
            {totalLogged > 0
              ? `${totalLogged} ${totalLogged === 1 ? 'set' : 'sets'} logged in this tab. On iPhone, Surpass runs offline in the gym and keeps your rest timer ticking on the Lock Screen.`
              : 'Try a set here. A web page can’t run offline in the gym or count rest on your Lock Screen. Surpass does.'}
          </p>
        </div>
      </section>

      <section className="fk-bento-section" id="hiw" aria-labelledby="bento-heading">
        <div className="fk-wrap">
          <div className="fk-section-head">
            <h2 id="bento-heading" className="fk-h2">
              Everything around the lift, <span>quietly handled.</span>
            </h2>
            <p className="fk-section-sub">
              Change the weight or log a set above and every card below follows it in real time.
            </p>
          </div>

          <div className="fk-bento-grid">
            <article className="fk-card fk-card-wide" data-mirror="plates">
              <div className="fk-card-head">
                <h3 className="fk-h3">Barbell sleeve, zero plate math</h3>
                <p className="fk-card-copy">
                  Exact plates per side for {calc.nextWeight} {unit} on a {calc.barWeight} {unit} bar.
                </p>
              </div>
              <div className="fk-sleeve-stage" aria-label="Color-coded barbell sleeve">
                <div className="fk-bar-shaft" />
                <div className="fk-bar-collar" />
                <div className="fk-plate-stack">
                  {calc.plates.length ? (
                    calc.plates.map((plate, idx) => {
                      const vis = PLATE_VISUAL[plate] || { h: 42, w: 10, tone: 'steel' }
                      return (
                        <div
                          key={`${plate}-${idx}`}
                          className={`fk-plate fk-plate-${vis.tone}`}
                          style={{ height: `${vis.h}px`, width: `${vis.w}px` }}
                          title={`${plate} ${unit}`}
                        >
                          <span>{plate}</span>
                        </div>
                      )
                    })
                  ) : (
                    <span className="fk-empty-bar">Empty {calc.barWeight} {unit} bar</span>
                  )}
                </div>
                <div className="fk-bar-end" />
              </div>
              <div className="fk-sleeve-footer">
                <span className="fk-mono-pill">
                  {calc.plates.length ? `${calc.plates.join(' + ')} / side` : 'Bar only'}
                </span>
                <span className="fk-muted-meta">{calc.perSide} {unit} per side</span>
              </div>
            </article>

            <article className="fk-card" data-mirror="lockscreen">
              <div className="fk-card-head">
                <h3 className="fk-h3">Rest timer, even when locked</h3>
                <p className="fk-card-copy">
                  A Live Activity holds your countdown in the Dynamic Island without interrupting music.
                </p>
              </div>
              <div className="fk-lockscreen">
                <div className="fk-island">
                  <span className="fk-island-dot" />
                  <span className="fk-island-time">{formatClock(displayRest)}</span>
                </div>
                <div className="fk-lock-clock">
                  <span className="fk-lock-date">{clockText.day}</span>
                  <strong className="fk-lock-hour">{clockText.time}</strong>
                </div>
                <div className="fk-live-activity">
                  <div>
                    <div className="fk-la-title">{lift.short}</div>
                    <div className="fk-la-sub">Next {calc.nextWeight} {unit} × {calc.nextReps}</div>
                  </div>
                  <div className="fk-la-timer">{formatClock(displayRest)}</div>
                </div>
              </div>
              <button
                type="button"
                className="fk-card-action"
                onClick={() => {
                  setRestSeconds(90)
                  setRestRunning(true)
                }}
              >
                {restRunning ? 'Reset to 01:30 rest' : 'Test 90s rest timer'}
              </button>
            </article>

            <article className="fk-card fk-card-wide" data-mirror="progression">
              <div className="fk-card-head">
                <h3 className="fk-h3">Progression that fits your training</h3>
                <p className="fk-card-copy">
                  Pick a model and watch today’s target and plain-English reason update immediately.
                </p>
              </div>
              <div className="fk-model-list" role="radiogroup" aria-label="Progression model">
                {MODELS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={item.id === modelId}
                    className={`fk-model-row${item.id === modelId ? ' is-active' : ''}`}
                    onClick={() => setModelId(item.id)}
                  >
                    <span className="fk-model-name">{item.label}</span>
                    <span className="fk-model-desc">{item.summary}</span>
                  </button>
                ))}
              </div>
              <p className="fk-rationale">{calc.rationale}</p>
            </article>

            <article className="fk-card" data-mirror="muscles">
              <div className="fk-card-head">
                <h3 className="fk-h3">Weekly muscle balance</h3>
                <p className="fk-card-copy">
                  Hard sets tracked across 14 muscles so weak points never slip.
                </p>
              </div>
              <div className="fk-muscle-list">
                {BASE_MUSCLES.map((m) => {
                  const done = m.done + (loggedSets[m.name] || 0)
                  const pct = Math.min(100, Math.round((done / m.target) * 100))
                  const isActive = m.name === lift.muscle
                  return (
                    <div key={m.name} className={`fk-muscle-row${isActive ? ' is-current' : ''}`}>
                      <div className="fk-muscle-top">
                        <span>{m.name}</span>
                        <span className="fk-mono-small">{done} / {m.target} sets</span>
                      </div>
                      <div className="fk-bar-track">
                        <div className="fk-bar-fill" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </article>

            <article className="fk-card fk-card-wide" data-mirror="trend">
              <div className="fk-card-head">
                <h3 className="fk-h3">See your strength add up</h3>
                <p className="fk-card-copy">
                  Twelve-week estimated 1RM progression for {lift.name}. Hover or tap any week.
                </p>
              </div>
              <div className="fk-chart-readout">
                <strong>{activeWeekVal} {unit}</strong>
                <span>{selectedWeek === 11 ? 'Projected today' : `Week ${selectedWeek + 1}`}</span>
              </div>
              <div className="fk-bars" role="group" aria-label="Twelve week estimated 1RM trend">
                {weekSeries.map((val, idx) => {
                  const range = Math.max(12, maxWeekVal - minWeekVal + 10)
                  const hPct = Math.max(24, Math.round(((val - minWeekVal + 6) / range) * 100))
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`fk-chart-bar${idx === selectedWeek ? ' is-selected' : ''}`}
                      onClick={() => setSelectedWeek(idx)}
                      onMouseEnter={() => setSelectedWeek(idx)}
                      aria-label={`Week ${idx + 1}: ${val} ${unit} estimated 1RM`}
                    >
                      <span style={{ height: `${hPct}%` }} />
                    </button>
                  )
                })}
              </div>
            </article>

            <article className="fk-card" data-mirror="readiness">
              <div className="fk-card-head">
                <h3 className="fk-h3">Macros &amp; readiness in step</h3>
                <p className="fk-card-copy">
                  Protein targets shift with your training day, beside morning HRV.
                </p>
              </div>
              <div className="fk-day-toggle" role="group" aria-label="Day type">
                <button
                  type="button"
                  className={`fk-unit-btn${dayMode === 'training' ? ' is-active' : ''}`}
                  onClick={() => setDayMode('training')}
                >
                  Training day
                </button>
                <button
                  type="button"
                  className={`fk-unit-btn${dayMode === 'rest' ? ' is-active' : ''}`}
                  onClick={() => setDayMode('rest')}
                >
                  Rest day
                </button>
              </div>
              <div className="fk-readiness-grid">
                <div className="fk-stat-tile">
                  <span>Calories</span>
                  <strong>{dayMode === 'training' ? '2,840' : '2,420'}</strong>
                </div>
                <div className="fk-stat-tile">
                  <span>Protein</span>
                  <strong>{dayMode === 'training' ? '195g' : '185g'}</strong>
                </div>
                <div className="fk-stat-tile">
                  <span>Morning HRV</span>
                  <strong>68 ms</strong>
                </div>
                <div className="fk-stat-tile">
                  <span>Readiness</span>
                  <strong>Ready</strong>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="fk-devices" aria-labelledby="devices-heading">
        <div className="fk-wrap">
          <div className="fk-section-head">
            <h2 id="devices-heading" className="fk-h2">
              Built for the gym floor<span>.</span>
            </h2>
            <p className="fk-section-sub">
              Fast one-handed logging on iPhone, with your history stored locally and synced privately through iCloud.
            </p>
          </div>
          <div className="fk-device-grid">
            <div className="fk-device-item">
              <h3 className="fk-h3">iPhone</h3>
              <p>Offline logging, custom plate keypad, and Lock Screen Live Activities.</p>
            </div>
            <div className="fk-device-item">
              <h3 className="fk-h3">iCloud</h3>
              <p>Private sync across devices with every session stored on your phone.</p>
            </div>
            <div className="fk-device-item">
              <h3 className="fk-h3">Apple Health</h3>
              <p>Workouts, active energy, and Polar or camera HRV kept in step.</p>
            </div>
            <div className="fk-device-item">
              <h3 className="fk-h3">Your history</h3>
              <p>
                Bring years of CSV logs in seconds.{' '}
                <Link href="/import-workout-history" className="fk-inline-link">
                  Import guide →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="fk-download" id="download" aria-labelledby="download-heading">
        <div className="fk-wrap fk-download-inner">
          <h2 id="download-heading" className="fk-h2 fk-download-title">
            Bar loaded. <span>Start lifting.</span>
          </h2>
          <p className="fk-download-sub">Free on iPhone. Unlimited logging and routines included.</p>
          <div className="fk-cta-group">
            <a
              href={finalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fk-store-badge-link"
              data-app-store-placement="final_cta"
              data-copy-version={HOMEPAGE_COPY_VERSION}
              aria-label="Download Surpass on the App Store"
            >
              <img
                src="/marketing/app-store-badge.svg"
                alt="Download on the App Store"
                width="180"
                height="60"
                className="fk-store-badge-img"
              />
            </a>
            <button
              type="button"
              className="fk-qr-trigger"
              data-qr-opener="final"
              onClick={() => setQrOpen(true)}
            >
              <span>Scan QR code with your iPhone</span>
            </button>
          </div>
        </div>
      </section>

      {qrOpen ? (
        <div
          className="fk-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          onClick={() => setQrOpen(false)}
        >
          <div className="fk-modal" onClick={(event) => event.stopPropagation()}>
            <h3 id="qr-modal-title" className="fk-h3">Scan with your iPhone</h3>
            <p className="fk-card-copy">Point your camera here to open Surpass in the App Store.</p>
            <div className="fk-modal-qr">
              <QRCodeSVG value={heroUrl} size={184} marginSize={2} bgColor="#ffffff" fgColor="#0b0c0f" level="M" />
            </div>
            <button type="button" className="fk-ghost-btn" onClick={() => setQrOpen(false)}>
              Close
            </button>
          </div>
        </div>
      ) : null}

      <div className="conversion-dock" aria-hidden="true" aria-label="Download Surpass">
        <a
          href={dockUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="app-store-button"
          data-global-cta="homepage_mobile_dock"
          data-experiment="homepage_lower_cta"
          data-experiment-variant="outcome_v1"
          data-copy-version={HOMEPAGE_COPY_VERSION}
        >
          <span>Start free on iPhone</span>
        </a>
      </div>
    </div>
  )
}
