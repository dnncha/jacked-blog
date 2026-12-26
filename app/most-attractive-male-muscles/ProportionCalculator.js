'use client'

import { useMemo, useState } from 'react'
import WorkoutHandoff from '../plan/WorkoutHandoff'
import { isValidPlan } from '../plan/planContract.mjs'
import { evaluateProportions } from './studyData.mjs'
import s from './study.module.css'

function buildProportionPlan({ bodyFatPct, wcr, swr }) {
  let campaign = 'prop_sweet_spot'
  let title = 'Aesthetic Balance: Glutes, Arms & Upper Chest'
  let dayName = 'Sweet-spot proportion session · WCR ' + wcr.toFixed(2)
  let exercises = [
    { id: 'romanian_deadlift', name: 'Romanian Deadlift', s: 3, a: 8, b: 10, r: 2, t: 150 },
    { id: 'incline_dumbbell_press', name: 'Incline Dumbbell Press', s: 3, a: 8, b: 12, r: 2, t: 120 },
    { id: 'incline_dumbbell_curl', name: 'Incline Dumbbell Curl', s: 3, a: 10, b: 14, r: 1, t: 90 },
    { id: 'cable_overhead_extension', name: 'Cable Overhead Tricep Extension', s: 3, a: 10, b: 14, r: 1, t: 90 },
  ]
  if (bodyFatPct > 17.5) {
    campaign = 'prop_waist_cut'
    title = 'V-Taper Cut & Frame Retention'
    dayName = 'Upper-frame + core session · target 13–15% body fat'
    exercises = [
      { id: 'incline_dumbbell_press', name: 'Incline Dumbbell Press', s: 3, a: 6, b: 10, r: 2, t: 150 },
      { id: 'pull_ups', name: 'Pull-ups', s: 3, a: 6, b: 10, r: 2, t: 150 },
      { id: 'cable_lateral_raise', name: 'Cable Lateral Raise', s: 3, a: 12, b: 16, r: 1, t: 75 },
      { id: 'hanging_leg_raise', name: 'Hanging Leg Raise', s: 3, a: 10, b: 15, r: 1, t: 75 },
    ]
  } else if (wcr > 0.79 || swr < 1.5) {
    campaign = 'prop_upper_frame'
    title = 'Upper-Frame Width & V-Taper Priority'
    dayName = 'Side delts, lats & upper chest · SWR ' + swr.toFixed(2)
    exercises = [
      { id: 'cable_lateral_raise', name: 'Cable Lateral Raise', s: 4, a: 12, b: 16, r: 1, t: 75 },
      { id: 'lat_pulldown', name: 'Lat Pulldown', s: 3, a: 8, b: 12, r: 2, t: 120 },
      { id: 'incline_dumbbell_press', name: 'Incline Dumbbell Press', s: 3, a: 8, b: 10, r: 2, t: 120 },
      { id: 'rear_delt_fly', name: 'Rear Delt Fly', s: 3, a: 12, b: 16, r: 1, t: 75 },
    ]
  }
  const plan = {
    v: 1,
    t: title,
    d: [{
      n: dayName,
      c: exercises.length,
      s: exercises.reduce((sum, e) => sum + e.s, 0),
      x: exercises.map((e) => `${e.name} · ${e.s} × ${e.a}–${e.b} · ${e.r} RIR · ${e.t}s rest`),
      p: exercises.map((e) => ({ i: e.id, s: e.s, a: e.a, b: e.b, r: e.r, t: e.t })),
    }],
  }
  return { campaign, plan: isValidPlan(plan) ? plan : null }
}

export default function ProportionCalculator() {
  const [unit, setUnit] = useState('in')
  const [shouldersCm, setShouldersCm] = useState(124)
  const [chestCm, setChestCm] = useState(104)
  const [waistCm, setWaistCm] = useState(82)
  const [hipsCm, setHipsCm] = useState(96)
  const [bodyFatPct, setBodyFatPct] = useState(15)

  const result = useMemo(
    () =>
      evaluateProportions({
        shouldersCm,
        chestCm,
        waistCm,
        hipsCm,
        bodyFatPct,
      }),
    [shouldersCm, chestCm, waistCm, hipsCm, bodyFatPct],
  )

  const handoff = useMemo(
    () => buildProportionPlan({ bodyFatPct, wcr: result.wcr, swr: result.swr }),
    [bodyFatPct, result.wcr, result.swr],
  )

  function fmtLength(cm) {
    if (unit === 'cm') return `${cm.toFixed(0)} cm`
    return `${(cm / 2.54).toFixed(1)} in`
  }

  return (
    <div className={s.labCard}>
      <div className={s.labHeader}>
        <div>
          <p className={s.labKicker}>Interactive Proportion Lab · Empirical Targets</p>
          <h3 className={s.labTitle}>Benchmark Your V-Taper Against the Meta-Analysis</h3>
          <p className={s.labSub}>
            Enter relaxed standing circumferences (waist measured at the navel, chest across the
            nipple line, shoulders around the widest point of both lateral delts) to locate your
            highest-leverage aesthetic bottleneck.
          </p>
        </div>
        <div className={s.segGroup} role="group" aria-label="Measurement units">
          <button
            type="button"
            aria-pressed={unit === 'in'}
            className={unit === 'in' ? s.segBtnActive : s.segBtn}
            onClick={() => setUnit('in')}
          >
            Inches
          </button>
          <button
            type="button"
            aria-pressed={unit === 'cm'}
            className={unit === 'cm' ? s.segBtnActive : s.segBtn}
            onClick={() => setUnit('cm')}
          >
            Centimeters
          </button>
        </div>
      </div>

      <div className={s.calcGrid}>
        <div className={s.calcControls}>
          <div className={s.sliderField}>
            <div className={s.sliderLabelRow}>
              <label htmlFor="prop-shoulders">Shoulder circumference</label>
              <span className={s.sliderVal}>{fmtLength(shouldersCm)}</span>
            </div>
            <input
              id="prop-shoulders"
              type="range"
              min={98}
              max={152}
              step={1}
              value={shouldersCm}
              onChange={(e) => setShouldersCm(Number(e.target.value))}
              className={s.rangeInput}
            />
          </div>

          <div className={s.sliderField}>
            <div className={s.sliderLabelRow}>
              <label htmlFor="prop-chest">Chest circumference</label>
              <span className={s.sliderVal}>{fmtLength(chestCm)}</span>
            </div>
            <input
              id="prop-chest"
              type="range"
              min={84}
              max={135}
              step={1}
              value={chestCm}
              onChange={(e) => setChestCm(Number(e.target.value))}
              className={s.rangeInput}
            />
          </div>

          <div className={s.sliderField}>
            <div className={s.sliderLabelRow}>
              <label htmlFor="prop-waist">Waist circumference</label>
              <span className={s.sliderVal}>{fmtLength(waistCm)}</span>
            </div>
            <input
              id="prop-waist"
              type="range"
              min={64}
              max={118}
              step={1}
              value={waistCm}
              onChange={(e) => setWaistCm(Number(e.target.value))}
              className={s.rangeInput}
            />
          </div>

          <div className={s.sliderField}>
            <div className={s.sliderLabelRow}>
              <label htmlFor="prop-hips">Hip / glute circumference</label>
              <span className={s.sliderVal}>{fmtLength(hipsCm)}</span>
            </div>
            <input
              id="prop-hips"
              type="range"
              min={80}
              max={124}
              step={1}
              value={hipsCm}
              onChange={(e) => setHipsCm(Number(e.target.value))}
              className={s.rangeInput}
            />
          </div>

          <div className={s.sliderField}>
            <div className={s.sliderLabelRow}>
              <label htmlFor="prop-bf">Estimated body fat</label>
              <span className={s.sliderVal}>{bodyFatPct}%</span>
            </div>
            <input
              id="prop-bf"
              type="range"
              min={7}
              max={32}
              step={1}
              value={bodyFatPct}
              onChange={(e) => setBodyFatPct(Number(e.target.value))}
              className={s.rangeInput}
            />
          </div>
        </div>

        <div className={s.calcOutput} aria-live="polite">
          <div className={s.calcMetricRow}>
            <div className={s.calcMetricBox}>
              <p className={s.calcMetricLabel}>Waist-to-Chest (WCR)</p>
              <p className={s.calcMetricVal}>{result.wcr.toFixed(2)}</p>
              <p className={s.calcMetricBand}>{result.wcrBand}</p>
            </div>
            <div className={s.calcMetricBox}>
              <p className={s.calcMetricLabel}>Shoulder-to-Waist (SWR)</p>
              <p className={s.calcMetricVal}>{result.swr.toFixed(2)}</p>
              <p className={s.calcMetricBand}>{result.swrBand}</p>
            </div>
            <div className={s.calcMetricBox}>
              <p className={s.calcMetricLabel}>Body Fat Status</p>
              <p className={s.calcMetricVal}>{bodyFatPct}%</p>
              <p className={s.calcMetricBand}>{result.bfBand}</p>
            </div>
          </div>

          <div className={s.calcVerdict}>
            <p className={s.calcVerdictTitle}>Highest-ROI Lever Right Now</p>
            <p>{result.primaryLever}</p>
          </div>

          <div className={s.subPanel}>
            <p className={s.subPanelSub} style={{ margin: 0 }}>
              <strong>Reference benchmarks:</strong> Crossley et al. (2012) female ideal WCR = 0.77
              (actual average male = 0.88); Garza et al. (2017) peak odds WCR = 0.70; Xia et al.
              (2025) positive-slope SWR ~1.57; Brierley et al. (2016) optimal attractiveness body fat
              = 15.89% (healthy band 12-16%). Shoulder-to-hip circumference ratio: {result.shr.toFixed(2)}.
            </p>
          </div>
        </div>
      </div>

      <WorkoutHandoff
        calculated
        plan={handoff.plan}
        campaign={handoff.campaign}
        label="Send your priority workout to Surpass"
      />
    </div>
  )
}
