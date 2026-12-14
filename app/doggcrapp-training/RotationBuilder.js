'use client'

import { useEffect, useRef, useState } from 'react'
import {
  SLOT_LIBRARY,
  SPLITS,
  formatRotationCsv,
  formatRotationText,
  getDefaultSelections,
} from './dcData.mjs'
import s from './guide.module.css'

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

      <div className={s.rotTabs} role="tablist" aria-label="Select rotation">
        {[0, 1, 2].map((idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={rotationIndex === idx}
            className={rotationIndex === idx ? s.rotTabActive : s.rotTab}
            onClick={() => setRotationIndex(idx)}
          >
            Rotation {idx + 1} ({split.workouts.map((w) => `${w.key}${idx + 1}`).join(' / ')})
          </button>
        ))}
      </div>

      <div key={`${splitKey}-${rotationIndex}`} className={`${s.workoutGrid} ${s.panelEnter}`}>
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
    </div>
  )
}
