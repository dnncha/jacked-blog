'use client'

import { useState } from 'react'
import { SLOT_LIBRARY, SPLITS, formatRotationText, getDefaultSelections } from './dcData.mjs'
import s from './guide.module.css'

export default function RotationBuilder() {
  const [splitKey, setSplitKey] = useState('twoWay')
  const [rotationIndex, setRotationIndex] = useState(0)
  const [selections, setSelections] = useState(() => ({
    twoWay: getDefaultSelections('twoWay'),
    threeWay: getDefaultSelections('threeWay'),
  }))
  const [copied, setCopied] = useState('')

  const split = SPLITS[splitKey]
  const currentSelections = selections[splitKey]

  function updateExercise(slotKey, value) {
    setCopied('')
    setSelections((prev) => ({
      ...prev,
      [splitKey]: {
        ...prev[splitKey],
        [slotKey]: prev[splitKey][slotKey].map((item, idx) => (idx === rotationIndex ? value : item)),
      },
    }))
  }

  function resetDefaults() {
    setCopied('')
    setSelections((prev) => ({
      ...prev,
      [splitKey]: getDefaultSelections(splitKey),
    }))
  }

  async function copySheet() {
    const text = formatRotationText(splitKey, currentSelections)
    try {
      await navigator.clipboard.writeText(text)
      setCopied('Full 3-rotation Blast sheet copied to clipboard.')
    } catch {
      setCopied('Clipboard blocked in this browser. Select any exercises above to note your plan.')
    }
  }

  return (
    <div className={s.widget} aria-label="Interactive Doggcrapp split and rotation builder">
      <div className={s.widgetHeader}>
        <div>
          <p className={s.widgetEyebrow}>Interactive Blast Blueprint</p>
          <h3 className={s.widgetTitle}>Build your 3-exercise DC rotation</h3>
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
                setCopied('')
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

      <div className={s.workoutGrid}>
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

      <div className={s.widgetFooter}>
        <div className={s.widgetActions}>
          <button type="button" className={s.btnPrimary} onClick={copySheet}>
            Copy complete 3-rotation sheet
          </button>
          <button type="button" className={s.btnGhost} onClick={resetDefaults}>
            Reset Dante defaults
          </button>
        </div>
        {copied && <p className={s.statusMsg} role="status">{copied}</p>}
      </div>
    </div>
  )
}
