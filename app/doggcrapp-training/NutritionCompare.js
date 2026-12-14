'use client'

import { useState } from 'react'
import { planNutrition } from './dcData.mjs'
import s from './guide.module.css'

export default function NutritionCompare() {
  const [bodyweight, setBodyweight] = useState('190')
  const [unit, setUnit] = useState('lb')
  const [phase, setPhase] = useState('blast')

  const plan = planNutrition({ bodyweight, unit, phase })

  return (
    <div className={s.widget} aria-label="Doggcrapp nutrition versus modern evidence calculator">
      <div className={s.widgetHeader}>
        <div>
          <p className={s.widgetEyebrow}>Classic DC vs. Current Research</p>
          <h3 className={s.widgetTitle}>Compare Dante’s classic numbers with evidence-based targets</h3>
        </div>
        <div className={s.segmented} role="group" aria-label="Training phase">
          <button
            type="button"
            className={phase === 'blast' ? s.segBtnActive : s.segBtn}
            aria-pressed={phase === 'blast'}
            onClick={() => setPhase('blast')}
          >
            Blast
          </button>
          <button
            type="button"
            className={phase === 'cruise' ? s.segBtnActive : s.segBtn}
            aria-pressed={phase === 'cruise'}
            onClick={() => setPhase('cruise')}
          >
            Cruise
          </button>
        </div>
      </div>

      <div className={s.nutriInputs}>
        <label className={s.field}>
          <span>Bodyweight</span>
          <input
            className={s.input}
            inputMode="decimal"
            value={bodyweight}
            onFocus={(e) => e.target.select()}
            onChange={(e) => setBodyweight(e.target.value)}
            placeholder={unit === 'lb' ? '190' : '86'}
          />
        </label>
        <div className={s.field}>
          <span>Units</span>
          <div className={s.segmented} role="group" aria-label="Bodyweight units">
            {['lb', 'kg'].map((u) => (
              <button
                key={u}
                type="button"
                className={unit === u ? s.segBtnActive : s.segBtn}
                aria-pressed={unit === u}
                onClick={() => {
                  if (u === unit) return
                  const current = Number(bodyweight)
                  if (Number.isFinite(current) && current > 0) {
                    const converted = u === 'kg' ? Math.round(current / 2.20462) : Math.round(current * 2.20462)
                    setBodyweight(String(converted))
                  }
                  setUnit(u)
                }}
              >
                {u.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {plan ? (
        <div className={s.nutriGrid}>
          <div className={s.nutriCard}>
            <span className={s.metaLabel}>Classic DC Lore (1.5-2.0 g/lb)</span>
            <strong className={s.nutriBig}>{plan.classicProteinLow}-{plan.classicProteinHigh} g/day</strong>
            <p>Written originally for enhanced competitive bodybuilders in heavy surpluses. Safe for healthy kidneys, yet expensive and unnecessary for most drug-free lifters.</p>
          </div>
          <div className={s.nutriCardAccent}>
            <span className={s.metaLabel}>Evidence Range (1.6-2.2 g/kg)</span>
            <strong className={s.nutriBig}>{plan.evidenceProteinLow}-{plan.evidenceProteinHigh} g/day</strong>
            <p>Covers the upper confidence boundary of Morton et al. (2018) for resistance-trained adults while leaving room for carbohydrates to fuel rest-pause and Widowmaker output.</p>
          </div>
          <div className={s.nutriCard}>
            <span className={s.metaLabel}>{plan.targetKcal.label}</span>
            <strong className={s.nutriBig}>{plan.targetKcal.low.toLocaleString()}-{plan.targetKcal.high.toLocaleString()} kcal</strong>
            <p>Starting estimate for a {plan.bwLb} lb ({plan.bwKg} kg) lifter. Adjust weekly from your 14-day scale trend and logbook performance.</p>
          </div>
          <div className={s.nutriCard}>
            <span className={s.metaLabel}>DC Cardio Baseline</span>
            <strong className={s.nutriBig}>{plan.cardioSessions}</strong>
            <p>Low-impact walking or incline treadmill work to keep resting heart rate low, appetite steady, and recovery crisp between rest-pause mini-sets.</p>
          </div>
        </div>
      ) : (
        <p className={s.verdictLead}>Enter a bodyweight between 40 and 400 to calculate comparison ranges.</p>
      )}
    </div>
  )
}
