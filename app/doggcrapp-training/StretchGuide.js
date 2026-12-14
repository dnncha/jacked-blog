'use client'

import { useState } from 'react'
import { EXTREME_STRETCHES } from './dcData.mjs'
import s from './guide.module.css'

export default function StretchGuide() {
  const [activeId, setActiveId] = useState(EXTREME_STRETCHES[0].id)
  const stretch = EXTREME_STRETCHES.find((item) => item.id === activeId) || EXTREME_STRETCHES[0]

  return (
    <div className={s.widget} aria-label="Interactive Doggcrapp extreme stretching reference">
      <div className={s.widgetHeader}>
        <div>
          <p className={s.widgetEyebrow}>Extreme Stretching Reference</p>
          <h3 className={s.widgetTitle}>Setup, load, and joint boundaries for all 8 stretches</h3>
        </div>
      </div>

      <div className={s.stretchTabs} role="tablist" aria-label="Choose muscle group">
        {EXTREME_STRETCHES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={activeId === item.id}
            className={activeId === item.id ? s.rotTabActive : s.rotTab}
            onClick={() => setActiveId(item.id)}
          >
            {item.muscle}
          </button>
        ))}
      </div>

      <div key={stretch.id} className={`${s.stretchPanel} ${s.panelEnter}`} role="tabpanel">
        <div className={s.stretchHead}>
          <h4>{stretch.muscle} Extreme Stretch</h4>
          <span className={s.slotBadge}>{stretch.duration}</span>
        </div>

        <dl className={s.stretchSpecs}>
          <div>
            <dt>Recommended load</dt>
            <dd>{stretch.load}</dd>
          </div>
          <div>
            <dt>Body setup</dt>
            <dd>{stretch.setup}</dd>
          </div>
          <div>
            <dt>Execution and breathing</dt>
            <dd>{stretch.cue}</dd>
          </div>
          <div>
            <dt>Target sensation</dt>
            <dd>{stretch.feel}</dd>
          </div>
          <div className={s.stretchWarn}>
            <dt>Stop immediately if</dt>
            <dd>{stretch.stopIf}</dd>
          </div>
          <div className={s.stretchScience}>
            <dt>Evidence check</dt>
            <dd>{stretch.science}</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
