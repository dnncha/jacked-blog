'use client'

import { useMemo, useState } from 'react'
import { CROSSLEY_AVATAR_COMPARISON, DURKEE_MUSCLES } from './studyData.mjs'
import s from './study.module.css'

export default function MaleVsFemaleGapChart() {
  const [sortBy, setSortBy] = useState('women')

  const rows = useMemo(() => {
    const copy = [...DURKEE_MUSCLES]
    if (sortBy === 'gap') copy.sort((a, b) => Math.abs(b.cohenD) - Math.abs(a.cohenD))
    else if (sortBy === 'men') copy.sort((a, b) => b.menMean - a.menMean)
    else copy.sort((a, b) => b.womenMean - a.womenMean)
    return copy
  }, [sortBy])

  const width = 760
  const left = 165
  const right = 635
  const plotW = right - left
  const minVal = 2.5
  const maxVal = 6.0
  const rowH = 31
  const top = 36
  const height = top + rows.length * rowH + 38

  function xFor(v) {
    return left + ((v - minVal) / (maxVal - minVal)) * plotW
  }

  return (
    <div className={s.labCard}>
      <div className={s.labHeader}>
        <div>
          <p className={s.labKicker}>Figure 4 · Sex Divergence Across All 14 Muscles (Durkee et al., 2019)</p>
          <h3 className={s.labTitle}>Men Overshoot Female Size Preferences on Every Single Muscle</h3>
          <p className={s.labSub}>
            Across 503 women and 942 men (Durkee et al., 2019, Table 1), men rated larger muscle size
            higher on all 14 groups (mean Cohen d = -0.34). The three widest miscalibrations are
            abdominals (d = -0.65), pectoralis (d = -0.63), and trapezius (d = -0.63).
          </p>
        </div>
        <div className={s.segGroup} role="tablist" aria-label="Sort muscle gap chart">
          <button
            type="button"
            role="tab"
            aria-selected={sortBy === 'women'}
            className={sortBy === 'women' ? s.segBtnActive : s.segBtn}
            onClick={() => setSortBy('women')}
          >
            Sort: Women
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sortBy === 'gap'}
            className={sortBy === 'gap' ? s.segBtnActive : s.segBtn}
            onClick={() => setSortBy('gap')}
          >
            Sort: Biggest Gap
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sortBy === 'men'}
            className={sortBy === 'men' ? s.segBtnActive : s.segBtn}
            onClick={() => setSortBy('men')}
          >
            Sort: Men
          </button>
        </div>
      </div>

      <div className={s.chipRow}>
        <span className={s.chipBtnActive}>
          <span className={s.chipDot} style={{ background: '#2dd4a0' }} />
          Women&apos;s Mean (n = 503)
        </span>
        <span className={s.chipBtnActive}>
          <span className={s.chipDot} style={{ background: '#ffd60a' }} />
          Men&apos;s Mean (n = 942)
        </span>
        <span className={s.chipBtn}>
          <span className={s.chipDot} style={{ background: '#64748b' }} />
          4.00 = Scale Midpoint (Neutral)
        </span>
      </div>

      <div className={s.chartWrap}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className={s.chartSvg}
          role="img"
          aria-label="Cleveland dot plot comparing women's and men's ratings across 14 male muscle groups from Durkee et al. 2019"
        >
          {[3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0].map((tick) => {
            const tx = xFor(tick)
            const isMid = tick === 4.0
            return (
              <g key={tick}>
                <line
                  x1={tx}
                  y1={top - 12}
                  x2={tx}
                  y2={height - 28}
                  stroke={isMid ? '#ef4444' : '#232a38'}
                  strokeOpacity={isMid ? 0.55 : 1}
                  strokeDasharray={isMid ? '5 4' : '3 4'}
                />
                <text
                  x={tx}
                  y={height - 10}
                  textAnchor="middle"
                  fill={isMid ? '#fca5a5' : '#95a0b2'}
                  fontSize="11"
                  fontFamily="var(--font-mono), monospace"
                >
                  {tick.toFixed(1)}
                </text>
              </g>
            )
          })}

          <text
            x={width - 10}
            y={18}
            textAnchor="end"
            fill="#95a0b2"
            fontSize="10.5"
            fontFamily="var(--font-mono), monospace"
          >
            W vs M (Cohen d)
          </text>

          {rows.map((m, idx) => {
            const y = top + idx * rowH + 10
            const xW = xFor(m.womenMean)
            const xM = xFor(m.menMean)
            const bigGap = Math.abs(m.cohenD) >= 0.6
            return (
              <g key={m.id}>
                <text
                  x={10}
                  y={y + 4}
                  fill={m.womenMean < 3.5 ? '#fca5a5' : '#e8edf5'}
                  fontSize="12"
                  fontWeight={bigGap ? '700' : '500'}
                >
                  {m.shortName}
                </text>
                <line
                  x1={xW}
                  y1={y}
                  x2={xM}
                  y2={y}
                  stroke={bigGap ? '#f59e0b' : '#4a5568'}
                  strokeWidth={bigGap ? 3 : 2}
                />
                <circle cx={xW} cy={y} r={5.2} fill="#2dd4a0" />
                <circle cx={xM} cy={y} r={5.2} fill="#ffd60a" />
                <text
                  x={width - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill={bigGap ? '#fcd34d' : '#b7c1d0'}
                  fontSize="11"
                  fontFamily="var(--font-mono), monospace"
                >
                  {m.womenMean.toFixed(2)} vs {m.menMean.toFixed(2)} (d={m.cohenD.toFixed(2)})
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className={s.darkTableWrap}>
        <table className={s.darkTable}>
          <thead>
            <tr>
              <th>3D Avatar Benchmark (Crossley et al., 2012)</th>
              <th>BMI</th>
              <th>Chest</th>
              <th>Waist</th>
              <th>Hips</th>
              <th>WCR</th>
            </tr>
          </thead>
          <tbody>
            {CROSSLEY_AVATAR_COMPARISON.map((row) => (
              <tr key={row.group}>
                <td>
                  <strong>{row.group}</strong>
                </td>
                <td>{row.bmi.toFixed(2)}</td>
                <td>{row.chestCm.toFixed(1)} cm</td>
                <td>{row.waistCm.toFixed(1)} cm</td>
                <td>{row.hipsCm.toFixed(1)} cm</td>
                <td>{row.wcr.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.chartCaption}>
        In Crossley, Cornelissen &amp; Tovee (2012), women sculpted an ideal male with almost the exact
        same BMI as actual average men (24.46 vs 24.54), shifting +6.4 cm onto the upper torso and
        taking -5.6 cm off the waist. Men added another +7.1 cm of chest bulk women did not ask for.
      </p>
    </div>
  )
}
