'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import WorkoutHandoff from '../plan/WorkoutHandoff'
import { isValidPlan } from '../plan/planContract.mjs'
import {
  SLOT_LIBRARY,
  SPLITS,
  formatRotationCsv,
  formatRotationText,
  getDefaultSelections,
} from './dcData.mjs'
import s from './guide.module.css'

const DC_SLOT_DEFAULTS = {
  chest: { id: 'smith_machine_incline_press', a: 11, b: 15, s: 1, r: 0, t: 150 },
  shoulders: { id: 'machine_shoulder_press', a: 11, b: 15, s: 1, r: 0, t: 150 },
  triceps: { id: 'close_grip_bench', a: 15, b: 20, s: 1, r: 0, t: 120 },
  backWidth: { id: 'lat_pulldown', a: 11, b: 15, s: 1, r: 0, t: 150 },
  backThickness: { id: 'barbell_row', a: 8, b: 12, s: 2, r: 1, t: 180 },
  biceps: { id: 'barbell_curl', a: 15, b: 20, s: 1, r: 0, t: 120 },
  forearms: { id: 'hammer_curl', a: 12, b: 20, s: 1, r: 1, t: 90 },
  calves: { id: 'standing_calf_raise', a: 10, b: 12, s: 1, r: 0, t: 120 },
  hamstrings: { id: 'seated_leg_curl', a: 15, b: 25, s: 1, r: 0, t: 150 },
  quads: { id: 'barbell_squat', a: 6, b: 10, s: 2, r: 1, t: 210 },
}

function resolveDcExerciseId(slotKey, exerciseName) {
  const lower = String(exerciseName || '').toLowerCase()
  if (lower.includes('incline smith')) return 'smith_machine_incline_press'
  if (lower.includes('decline press')) return 'hs_decline_press'
  if (lower.includes('hammer strength incline')) return 'hs_incline_press'
  if (lower.includes('flat dumbbell')) return 'incline_dumbbell_press'
  if (lower.includes('parallel bar dips') || lower.includes('dip')) return 'dips'
  if (lower.includes('converging chest')) return 'machine_chest_press'
  if (lower.includes('incline barbell')) return 'barbell_bench_press'
  if (lower.includes('hammer strength shoulder')) return 'hs_shoulder_press'
  if (lower.includes('seated dumbbell overhead')) return 'dumbbell_shoulder_press'
  if (lower.includes('standing barbell overhead')) return 'overhead_press'
  if (lower.includes('skullcrusher')) return 'skull_crusher'
  if (lower.includes('overhead cable')) return 'cable_overhead_extension'
  if (lower.includes('pull-up') || lower.includes('rack chin')) return 'pull_ups'
  if (lower.includes('hammer strength high row')) return 'hs_high_row'
  if (lower.includes('pulldown')) return 'lat_pulldown'
  if (lower.includes('deadlift') && slotKey === 'backThickness') return 'deadlift'
  if (lower.includes('t-bar')) return 't_bar_row'
  if (lower.includes('hammer strength low row')) return 'hs_low_row'
  if (lower.includes('seated cable row')) return 'cable_row'
  if (lower.includes('preacher')) return 'machine_preacher_curl'
  if (lower.includes('incline dumbbell curl')) return 'incline_dumbbell_curl'
  if (lower.includes('cable straight-bar')) return 'cable_curl'
  if (lower.includes('alternating dumbbell')) return 'dumbbell_curl'
  if (lower.includes('wrist curl')) return 'wrist_curl'
  if (lower.includes('seated calf')) return 'seated_calf_raise'
  if (lower.includes('lying leg curl')) return 'lying_leg_curl'
  if (lower.includes('romanian') || lower.includes('stiff-legged')) return 'romanian_deadlift'
  if (lower.includes('standing single-leg curl')) return 'standing_leg_curl'
  if (lower.includes('hack squat')) return 'hack_squat_machine'
  if (lower.includes('leg press')) return 'leg_press'
  if (lower.includes('front squat')) return 'front_squat'
  if (lower.includes('pendulum squat')) return 'pendulum_squat'
  if (lower.includes('smith machine squat')) return 'smith_machine_squat'
  return DC_SLOT_DEFAULTS[slotKey]?.id || 'barbell_bench_press'
}

function buildDcRotationPlan(splitKey, split, rotationIndex, selections) {
  const days = split.workouts.map((workout) => {
    const used = new Set()
    const items = []
    for (const slotKey of workout.slots) {
      const slot = SLOT_LIBRARY[slotKey]
      const meta = DC_SLOT_DEFAULTS[slotKey]
      const label = selections[slotKey]?.[rotationIndex] || slot.defaults[rotationIndex]
      let id = resolveDcExerciseId(slotKey, label)
      if (used.has(id)) id = meta.id
      if (used.has(id)) continue
      used.add(id)
      items.push({
        line: `${label} · ${slot.repTarget}`,
        p: { i: id, s: meta.s, a: meta.a, b: meta.b, r: meta.r, t: meta.t },
      })
    }
    return {
      n: `${workout.key}${rotationIndex + 1} · ${workout.label}`,
      c: items.length,
      s: items.reduce((sum, item) => sum + item.p.s, 0),
      x: items.map((item) => item.line),
      p: items.map((item) => item.p),
    }
  })
  const plan = {
    v: 1,
    t: `DC ${splitKey === 'threeWay' ? '3-Way' : '2-Way'} · Rotation ${rotationIndex + 1}`,
    d: days,
  }
  return isValidPlan(plan) ? plan : null
}

export default function RotationBuilder() {
  const [splitKey, setSplitKey] = useState('twoWay')
  const [rotationIndex, setRotationIndex] = useState(0)
  const [selections, setSelections] = useState(() => ({
    twoWay: getDefaultSelections('twoWay'),
    threeWay: getDefaultSelections('threeWay'),
  }))
  const [copyState, setCopyState] = useState('idle')
  const resetTimerRef = useRef(0)

  const split = SPLITS[splitKey]
  const currentSelections = selections[splitKey]
  const rotationPlan = useMemo(
    () => buildDcRotationPlan(splitKey, split, rotationIndex, currentSelections),
    [splitKey, split, rotationIndex, currentSelections],
  )

  function handleRotationKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      setRotationIndex((prev) => (prev + 1) % 3)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setRotationIndex((prev) => (prev + 2) % 3)
    }
  }

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current)
    }
  }, [])

  function clearCopyState() {
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current)
    setCopyState('idle')
  }

  function updateExercise(slotKey, value) {
    clearCopyState()
    setSelections((prev) => ({
      ...prev,
      [splitKey]: {
        ...prev[splitKey],
        [slotKey]: prev[splitKey][slotKey].map((item, idx) => (idx === rotationIndex ? value : item)),
      },
    }))
  }

  function resetDefaults() {
    clearCopyState()
    setSelections((prev) => ({
      ...prev,
      [splitKey]: getDefaultSelections(splitKey),
    }))
  }

  async function copySheet() {
    const text = formatRotationText(splitKey, currentSelections)
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current)
    try {
      await navigator.clipboard.writeText(text)
      setCopyState('copied')
    } catch {
      setCopyState('blocked')
    }
    resetTimerRef.current = window.setTimeout(() => setCopyState('idle'), 2600)
  }

  function downloadCsv() {
    const csv = formatRotationCsv(splitKey, currentSelections)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `doggcrapp-${splitKey === 'threeWay' ? '3-way' : '2-way'}-8-week-blast-logbook.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current)
    setCopyState('downloaded')
    resetTimerRef.current = window.setTimeout(() => setCopyState('idle'), 2600)
  }

  function printGuide() {
    window.print()
  }

  return (
    <div className={s.widget} aria-label="Interactive Doggcrapp split and rotation builder">
      <div className={s.widgetHeader}>
        <div>
          <p className={s.widgetEyebrow}>Interactive Split Builder</p>
          <h3 className={s.widgetTitle}>Configure your 3-exercise DC rotation</h3>
        </div>
        <div className={s.segmented} role="group" aria-label="Choose split type">
          {Object.values(SPLITS).map((item) => (
            <button
              key={item.id}
              type="button"
              className={splitKey === item.id ? s.segBtnActive : s.segBtn}
              aria-pressed={splitKey === item.id}
              onClick={() => {
                setSplitKey(item.id)
                clearCopyState()
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className={s.metaStrip}>
        <div>
          <span className={s.metaLabel}>Frequency</span>
          <strong className={s.metaVal}>{split.frequency}</strong>
        </div>
        <div>
          <span className={s.metaLabel}>Muscle cadence</span>
          <strong className={s.metaVal}>{split.cadence}</strong>
        </div>
        <div>
          <span className={s.metaLabel}>Best fit</span>
          <strong className={s.metaVal}>{split.whoFor}</strong>
        </div>
      </div>

      <div className={s.calendarRow} aria-label="Two-week rolling training calendar">
        {split.schedule.map((row) => (
          <div key={row.week} className={s.calendarWeek}>
            <span className={s.calendarWeekLabel}>{row.week}</span>
            <div className={s.calendarDays}>
              {row.days.map((day) => (
                <span key={day} className={s.calendarChip}>{day}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className={s.rotTabs} role="tablist" aria-label="Select rotation" onKeyDown={handleRotationKeyDown}>
        {[0, 1, 2].map((idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            id={`dc-rot-tab-${idx}`}
            aria-controls={`dc-rot-panel-${splitKey}`}
            aria-selected={rotationIndex === idx}
            className={rotationIndex === idx ? s.rotTabActive : s.rotTab}
            onClick={() => setRotationIndex(idx)}
          >
            Rotation {idx + 1} ({split.workouts.map((w) => `${w.key}${idx + 1}`).join(' / ')})
          </button>
        ))}
      </div>

      <div
        key={`${splitKey}-${rotationIndex}`}
        role="tabpanel"
        id={`dc-rot-panel-${splitKey}`}
        aria-labelledby={`dc-rot-tab-${rotationIndex}`}
        className={`${s.workoutGrid} ${s.panelEnter}`}
      >
        {split.workouts.map((workout) => (
          <div key={workout.key} className={s.workoutCard}>
            <div className={s.workoutCardHead}>
              <h4>{workout.key}{rotationIndex + 1}: {workout.label}</h4>
              <p>{workout.note}</p>
            </div>
            <ol className={s.slotList}>
              {workout.slots.map((slotKey, order) => {
                const slot = SLOT_LIBRARY[slotKey]
                const value = currentSelections[slotKey]?.[rotationIndex] || slot.defaults[rotationIndex]
                const selectId = `dc-${splitKey}-${rotationIndex}-${slotKey}`
                return (
                  <li key={slotKey} className={s.slotRow}>
                    <div className={s.slotTop}>
                      <label htmlFor={selectId} className={s.slotName}>
                        <span className={s.slotNum}>{String(order + 1).padStart(2, '0')}</span>
                        {slot.slot}
                      </label>
                      <span className={s.slotBadge}>{slot.repTarget}</span>
                    </div>
                    <select
                      id={selectId}
                      className={s.slotSelect}
                      value={value}
                      onChange={(e) => updateExercise(slotKey, e.target.value)}
                    >
                      {slot.options.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </li>
                )
              })}
            </ol>
          </div>
        ))}
      </div>

      <div className={s.widgetFooter} id="spreadsheet-pdf">
        <div className={s.widgetActions}>
          <button
            type="button"
            className={copyState === 'downloaded' ? s.btnSuccess : s.btnPrimary}
            onClick={downloadCsv}
          >
            {copyState === 'downloaded' ? 'CSV logbook downloaded' : 'Download 8-week CSV spreadsheet'}
          </button>
          <button
            type="button"
            className={copyState === 'copied' ? s.btnSuccess : s.btnGhost}
            onClick={copySheet}
          >
            {copyState === 'copied'
              ? 'Copied 3-rotation sheet'
              : copyState === 'blocked'
                ? 'Clipboard blocked'
                : 'Copy text sheet'}
          </button>
          <button type="button" className={s.btnGhost} onClick={printGuide}>
            Print / Save PDF
          </button>
          <button type="button" className={s.btnGhost} onClick={resetDefaults}>
            Reset defaults
          </button>
        </div>
        <p className={s.widgetFootNoteSpaced}>
          Opens cleanly in Google Sheets, Excel, and Apple Numbers with all 4 Blast cycles (8 weeks)
          pre-filled from your selected exercises. Zero email gate.
        </p>
        <span className={s.srOnly} role="status" aria-live="polite">
          {copyState === 'copied'
            ? 'Full 3-rotation Blast sheet copied to clipboard.'
            : copyState === 'downloaded'
              ? '8-week Doggcrapp CSV logbook spreadsheet downloaded.'
              : copyState === 'blocked'
                ? 'Clipboard access is blocked in this browser.'
                : ''}
        </span>
      </div>

      <WorkoutHandoff
        calculated
        plan={rotationPlan}
        campaign={`dc_${splitKey}_rot${rotationIndex + 1}`}
        label={`Send Rotation ${rotationIndex + 1} to Surpass on iPhone`}
      />
    </div>
  )
}
