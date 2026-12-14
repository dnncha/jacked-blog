'use client'

import { useState } from 'react'
import Link from 'next/link'
import { REP_PRESETS, evaluateLogbook } from './dcData.mjs'
import s from './guide.module.css'

export default function RestPauseLab() {
  const [presetId, setPresetId] = useState('rp-11-15')
  const [unit, setUnit] = useState('lb')
  const [lastWeight, setLastWeight] = useState('225')
  const [lastTotal, setLastTotal] = useState('13')
  const [parts, setParts] = useState(['9', '4', '2'])
  const [misses, setMisses] = useState('1')
  const [activeScenario, setActiveScenario] = useState('ceiling')

  const preset = REP_PRESETS.find((item) => item.id === presetId) || REP_PRESETS[0]
  const outcome = evaluateLogbook({
    parts,
    lastTotal,
    lastWeight,
    unit,
    repMin: preset.min,
    repMax: preset.max,
    consecutiveMisses: Number(misses),
  })

  function loadScenario(scenario) {
    setActiveScenario(scenario)
    if (scenario === 'ceiling') {
      setPresetId('rp-11-15')
      setUnit('lb')
      setLastWeight('225')
      setLastTotal('13')
      setParts(['9', '4', '2'])
      setMisses('1')
    } else if (scenario === 'beat') {
      setPresetId('rp-11-15')
      setUnit('lb')
      setLastWeight('225')
      setLastTotal('12')
      setParts(['8', '4', '2'])
      setMisses('1')
    } else if (scenario === 'swap') {
      setPresetId('rp-11-15')
      setUnit('lb')
      setLastWeight('230')
      setLastTotal('13')
      setParts(['7', '3', '2'])
      setMisses('2')
    }
  }

  function clearInputs() {
    setActiveScenario('')
    setLastWeight('')
    setLastTotal('')
    setParts(['', '', ''])
    setMisses('1')
  }

  return (
    <div className={s.widget} aria-label="Interactive Doggcrapp rest-pause progression calculator">
      <div className={s.widgetHeader}>
        <div>
          <p className={s.widgetEyebrow}>Rest-Pause Decision Engine</p>
          <h3 className={s.widgetTitle}>Score your rest-pause set and get next rotation’s rule</h3>
        </div>
        <div className={s.segmented} role="group" aria-label="Weight unit">
          {['lb', 'kg'].map((u) => (
            <button
              key={u}
              type="button"
              className={unit === u ? s.segBtnActive : s.segBtn}
              aria-pressed={unit === u}
              onClick={() => {
                setUnit(u)
                setActiveScenario('')
              }}
            >
              {u.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className={s.scenarioRow}>
        <span className={s.scenarioLabel}>Examples:</span>
        <button
          type="button"
          className={activeScenario === 'ceiling' ? s.chipBtnActive : s.chipBtn}
          aria-pressed={activeScenario === 'ceiling'}
          onClick={() => loadScenario('ceiling')}
        >
          Hit ceiling (9+4+2)
        </button>
        <button
          type="button"
          className={activeScenario === 'beat' ? s.chipBtnActive : s.chipBtn}
          aria-pressed={activeScenario === 'beat'}
          onClick={() => loadScenario('beat')}
        >
          Beat logbook (8+4+2)
        </button>
        <button
          type="button"
          className={activeScenario === 'swap' ? s.chipBtnActive : s.chipBtn}
          aria-pressed={activeScenario === 'swap'}
          onClick={() => loadScenario('swap')}
        >
          2nd miss (swap lift)
        </button>
        {(parts.some(Boolean) || lastWeight || lastTotal) && (
          <button type="button" className={s.chipBtn} onClick={clearInputs}>
            Clear
          </button>
        )}
      </div>

      <div className={s.labGrid}>
        <label className={s.field}>
          <span>Target rest-pause range</span>
          <select
            className={s.slotSelect}
            value={presetId}
            onChange={(e) => {
              setPresetId(e.target.value)
              setActiveScenario('')
            }}
          >
            {REP_PRESETS.map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
        </label>

        <label className={s.field}>
          <span>Working weight ({unit})</span>
          <input
            className={s.input}
            inputMode="decimal"
            value={lastWeight}
            placeholder="e.g. 225"
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              setLastWeight(e.target.value)
              setActiveScenario('')
            }}
          />
        </label>

        <label className={s.field}>
          <span>Last logbook total reps</span>
          <input
            className={s.input}
            inputMode="numeric"
            maxLength={3}
            value={lastTotal}
            placeholder="e.g. 13"
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              setLastTotal(e.target.value)
              setActiveScenario('')
            }}
          />
        </label>

        <label className={s.field}>
          <span>Miss streak (if short today)</span>
          <select
            className={s.slotSelect}
            value={misses}
            onChange={(e) => {
              setMisses(e.target.value)
              setActiveScenario('')
            }}
          >
            <option value="1">1st time short</option>
            <option value="2">2nd rotation short in a row</option>
          </select>
        </label>
      </div>

      <div className={s.partsRow}>
        {[0, 1, 2].map((idx) => (
          <label key={idx} className={s.partField}>
            <span>Mini-set {idx + 1}</span>
            <input
              className={s.partInput}
              inputMode="numeric"
              maxLength={2}
              placeholder="-"
              value={parts[idx]}
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                setActiveScenario('')
                setParts(parts.map((val, j) => (j === idx ? e.target.value : val)))
              }}
            />
            <small>{idx === 0 ? 'To failure' : 'After 10-15 breaths'}</small>
          </label>
        ))}
      </div>

      <div
        className={`${s.verdictBox} ${
          outcome.tone === 'advance'
            ? s.verdictAdvance
            : outcome.tone === 'swap'
              ? s.verdictSwap
              : outcome.tone === 'hold'
                ? s.verdictHold
                : s.verdictNeutral
        }`}
        role="status"
        aria-live="polite"
      >
        {outcome.status === 'empty' && (
          <p className={s.verdictLead}>Enter your three rest-pause mini-sets above to compute total reps and next-session progression.</p>
        )}
        {outcome.status === 'invalid' && (
          <p className={s.verdictLead}>{outcome.error}</p>
        )}
        {(outcome.status === 'partial' || outcome.status === 'complete') && (
          <>
            <div className={s.verdictTop}>
              <div className={s.verdictScore}>
                <span className={s.verdictTotal}>{outcome.total} RP</span>
                {outcome.delta !== null && (
                  <span className={outcome.delta < 0 ? s.verdictDeltaNeg : s.verdictDelta}>
                    {outcome.delta > 0 ? `+${outcome.delta}` : outcome.delta === 0 ? '0' : outcome.delta} vs last
                  </span>
                )}
              </div>
              <strong className={s.verdictTitle}>{outcome.verdict}</strong>
            </div>
            <p className={s.verdictAction}>{outcome.action}</p>
            {outcome.explanation && <p className={s.verdictExplain}>{outcome.explanation}</p>}
          </>
        )}
      </div>

      <div className={s.widgetFooter}>
        <p className={s.widgetFootNote}>
          Want the minimal gym-floor counter by itself? Open the standalone{' '}
          <Link href="/doggcrapp-logbook/" className={s.widgetLink}>Doggcrapp Rest-Pause Calculator →</Link>
        </p>
      </div>
    </div>
  )
}
