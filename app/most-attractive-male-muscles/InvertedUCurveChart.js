'use client'

import { useState } from 'react'
import { FREDERICK_CURVE } from './studyData.mjs'
import s from './study.module.css'

const SERIES = [
  { key: 'desirability', label: 'Sexual Desirability', color: '#ffd60a', strokeW: 3.4 },
  { key: 'dominance', label: 'Physical Dominance', color: '#38bdf8', strokeW: 2.3 },
  { key: 'commitment', label: 'Perceived Commitment', color: '#2dd4a0', strokeW: 2.3 },
  { key: 'volatility', label: 'Perceived Volatility', color: '#f87171', strokeW: 2.3 },
]

export default function InvertedUCurveChart() {
  const [visible, setVisible] = useState({
    desirability: true,
    dominance: true,
    commitment: true,
    volatility: true,
  })
  const [activeIdx, setActiveIdx] = useState(4)

  const width = 760
  const height = 340
  const padL = 56
  const padR = 32
  const padT = 26
  const padB = 56
  const plotW = width - padL - padR
  const plotH = height - padT - padB

  function xAt(idx) {
    return padL + (idx / (FREDERICK_CURVE.length - 1)) * plotW
  }

  function yAt(val) {
    const minY = 2
    const maxY = 9
    return padT + ((maxY - val) / (maxY - minY)) * plotH
  }

  function toggleSeries(key) {
    setVisible((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      if (!Object.values(next).some(Boolean)) return prev
      return next
    })
  }

  const activePoint = FREDERICK_CURVE[activeIdx]

  return (
    <div className={s.labCard}>
      <div className={s.labHeader}>
        <div>
          <p className={s.labKicker}>Figure 5 · The Muscularity Trade-Off Curve (Frederick &amp; Haselton, 2007)</p>
          <h3 className={s.labTitle}>Why &ldquo;Built&rdquo; &amp; &ldquo;Toned&rdquo; Beat &ldquo;Brawny&rdquo;</h3>
          <p className={s.labSub}>
            Ratings from 141 women (1-9 scale) across six systematically varied male builds. Click any
            build or toggle trait curves to inspect the inflection where dominance keeps climbing
            while perceived commitment drops.
          </p>
        </div>
      </div>

      <div className={s.chipRow}>
        {SERIES.map((series) => {
          const isOn = visible[series.key]
          return (
            <button
              key={series.key}
              type="button"
              className={isOn ? s.chipBtnActive : s.chipBtn}
              onClick={() => toggleSeries(series.key)}
            >
              <span
                className={s.chipDot}
                style={{ background: isOn ? series.color : '#475569' }}
              />
              {series.label}
            </button>
          )
        })}
      </div>

      <div className={s.chartWrap}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className={s.chartSvg}
          role="img"
          aria-label="Multi-line chart showing sexual desirability peaking at Built 6.97 and Toned 6.87 before dropping at Brawny 6.37 as dominance and volatility rise and commitment falls"
        >
          <rect
            x={xAt(3) - 18}
            y={padT}
            width={xAt(4) - xAt(3) + 36}
            height={plotH}
            fill="#ffd60a"
            fillOpacity="0.07"
            rx="8"
          />
          <text
            x={(xAt(3) + xAt(4)) / 2}
            y={padT + 15}
            textAnchor="middle"
            fill="#ffd60a"
            fontSize="10.5"
            fontFamily="var(--font-mono), monospace"
          >
            PEAK DESIRABILITY ZONE
          </text>

          {[2, 3, 4, 5, 6, 7, 8, 9].map((tick) => {
            const y = yAt(tick)
            return (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="#222a38"
                  strokeDasharray="3 4"
                />
                <text
                  x={padL - 12}
                  y={y + 4}
                  textAnchor="end"
                  fill="#95a0b2"
                  fontSize="11"
                  fontFamily="var(--font-mono), monospace"
                >
                  {tick}
                </text>
              </g>
            )
          })}

          <line
            x1={xAt(activeIdx)}
            y1={padT}
            x2={xAt(activeIdx)}
            y2={padT + plotH}
            stroke="#ffffff"
            strokeOpacity="0.22"
            strokeDasharray="3 3"
          />

          {SERIES.map((series) => {
            if (!visible[series.key]) return null
            const pathD = FREDERICK_CURVE.map(
              (pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xAt(idx)} ${yAt(pt[series.key])}`,
            ).join(' ')
            return (
              <g key={series.key}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={series.color}
                  strokeWidth={series.strokeW}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {FREDERICK_CURVE.map((pt, idx) => (
                  <circle
                    key={pt.build}
                    cx={xAt(idx)}
                    cy={yAt(pt[series.key])}
                    r={idx === activeIdx ? 6.2 : 4.2}
                    fill={series.color}
                    stroke="#0f1115"
                    strokeWidth="1.5"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveIdx(idx)}
                  />
                ))}
              </g>
            )
          })}

          {FREDERICK_CURVE.map((pt, idx) => (
            <g
              key={pt.build}
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveIdx(idx)}
            >
              <text
                x={xAt(idx)}
                y={height - 22}
                textAnchor="middle"
                fill={idx === activeIdx ? '#ffd60a' : '#d2dae6'}
                fontSize="12"
                fontWeight={idx === activeIdx ? '700' : '500'}
              >
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className={s.inspectorCard} style={{ marginTop: 14 }}>
        <div className={s.inspectorTop}>
          <h4 className={s.inspectorName}>Selected Silhouette: {activePoint.label}</h4>
          <span className={s.inspectorLink}>Frederick &amp; Haselton (2007), n = 141</span>
        </div>
        <div className={s.inspectorStats} style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
          <div className={s.inspectorStat}>
            <span className={s.inspectorStatLabel}>Desirability</span>
            <span className={s.inspectorStatVal} style={{ color: '#ffd60a' }}>
              {activePoint.desirability.toFixed(2)} / 9
            </span>
          </div>
          <div className={s.inspectorStat}>
            <span className={s.inspectorStatLabel}>Dominance</span>
            <span className={s.inspectorStatVal} style={{ color: '#38bdf8' }}>
              {activePoint.dominance.toFixed(2)} / 9
            </span>
          </div>
          <div className={s.inspectorStat}>
            <span className={s.inspectorStatLabel}>Commitment</span>
            <span className={s.inspectorStatVal} style={{ color: '#2dd4a0' }}>
              {activePoint.commitment.toFixed(2)} / 9
            </span>
          </div>
          <div className={s.inspectorStat}>
            <span className={s.inspectorStatLabel}>Volatility</span>
            <span className={s.inspectorStatVal} style={{ color: '#f87171' }}>
              {activePoint.volatility.toFixed(2)} / 9
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
