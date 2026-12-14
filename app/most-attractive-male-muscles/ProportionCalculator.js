'use client'

import { useMemo, useState } from 'react'
import { evaluateProportions } from './studyData.mjs'
import s from './study.module.css'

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
        <div className={s.segGroup} role="tablist" aria-label="Measurement units">
          <button
            type="button"
            role="tab"
            aria-selected={unit === 'in'}
            className={unit === 'in' ? s.segBtnActive : s.segBtn}
            onClick={() => setUnit('in')}
          >
            Inches
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={unit === 'cm'}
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
    </div>
  )
}
