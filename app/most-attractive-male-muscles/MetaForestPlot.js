'use client'

import { useMemo, useState } from 'react'
import { computeRandomEffectsMeta, LIDBORG_TRAITS } from './studyData.mjs'
import s from './study.module.css'

export default function MetaForestPlot() {
  const [domain, setDomain] = useState('mating')
  const meta = useMemo(() => computeRandomEffectsMeta(), [])

  const width = 760
  const plotLeft = 215
  const plotRight = 610
  const plotWidth = plotRight - plotLeft
  const rowHeight = 40
  const topPad = 42
  const totalHeight = topPad + (meta.studies.length + 1) * rowHeight + 48

  function xForR(val) {
    return plotLeft + Math.max(0, Math.min(1, val)) * plotWidth
  }

  const lidWidth = 760
  const lidLeft = 245
  const lidRight = 610
  const lidPlotW = lidRight - lidLeft
  const lidMin = -0.1
  const lidMax = 0.35
  const lidRowH = 36
  const lidTop = 38
  const lidHeight = lidTop + LIDBORG_TRAITS.length * lidRowH + 42

  function xForLid(val) {
    return lidLeft + ((val - lidMin) / (lidMax - lidMin)) * lidPlotW
  }

  const zeroX = xForLid(0)

  return (
    <div className={s.labCard}>
      <div className={s.labHeader}>
        <div>
          <p className={s.labKicker}>Figure 2 · DerSimonian-Laird Random-Effects Forest Plot</p>
          <h3 className={s.labTitle}>
            Controlled Upper-Torso Attractiveness (r = {meta.pooledR.toFixed(3)}) vs. Real-World Mating
          </h3>
          <p className={s.labSub}>
            Across {meta.k} controlled studies (N = {meta.totalN}), upper-torso proportions and strength
            cues explain {meta.pooledR2Pct}% of variance in rated bodily attractiveness. In real-world
            mating data across 177,044 men (Lidborg et al., 2022), ecological dilution shrinks the
            effect size, yet muscularity remains the strongest trait.
          </p>
        </div>
      </div>

      <div className={s.subPanel}>
        <h4 className={s.subPanelTitle}>
          Panel A: Controlled Bodily Attractiveness (Random-Effects Pooled r = {meta.pooledR.toFixed(3)},
          95% CI [{meta.pooledLow.toFixed(3)}, {meta.pooledHigh.toFixed(3)}])
        </h4>
        <p className={s.subPanelSub}>
          Fisher z transformation with DerSimonian-Laird heterogeneity: Q({meta.df}) = {meta.qStat},
          tau2 = {meta.tau2}, I2 = {meta.i2Pct}%.
        </p>

        <div className={s.chartWrap}>
          <svg
            viewBox={`0 0 ${width} ${totalHeight}`}
            className={s.chartSvg}
            role="img"
            aria-label="Forest plot of controlled upper-torso attractiveness studies with pooled random-effects r equals 0.755"
          >
            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((tick) => {
              const tx = xForR(tick)
              return (
                <g key={tick}>
                  <line
                    x1={tx}
                    y1={topPad - 12}
                    x2={tx}
                    y2={totalHeight - 36}
                    stroke="#242c3b"
                    strokeDasharray={tick === 0 ? undefined : '3 4'}
                  />
                  <text
                    x={tx}
                    y={totalHeight - 16}
                    textAnchor="middle"
                    fill="#95a0b2"
                    fontSize="11"
                    fontFamily="var(--font-mono), monospace"
                  >
                    {tick.toFixed(1)}
                  </text>
                </g>
              )
            })}

            <line
              x1={xForR(meta.pooledR)}
              y1={topPad - 12}
              x2={xForR(meta.pooledR)}
              y2={totalHeight - 36}
              stroke="#ffd60a"
              strokeOpacity="0.45"
              strokeDasharray="4 4"
            />

            <text
              x={10}
              y={22}
              fill="#95a0b2"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
            >
              STUDY (N)
            </text>
            <text
              x={plotLeft + plotWidth / 2}
              y={22}
              textAnchor="middle"
              fill="#95a0b2"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
            >
              CORRELATION r (95% CI)
            </text>
            <text
              x={width - 10}
              y={22}
              textAnchor="end"
              fill="#95a0b2"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
            >
              r [95% CI] · WT
            </text>

            {meta.studies.map((row, idx) => {
              const y = topPad + idx * rowHeight + 14
              const cx = xForR(row.r)
              const xLo = xForR(row.ciLow)
              const xHi = xForR(row.ciHigh)
              const boxSize = Math.max(7, Math.min(13, row.weightPct * 0.55))
              return (
                <g key={row.id}>
                  <text x={10} y={y + 4} fill="#eef2f7" fontSize="12.5" fontWeight="600">
                    {row.label}
                  </text>
                  <text
                    x={10}
                    y={y + 18}
                    fill="#8f9bae"
                    fontSize="10.5"
                    fontFamily="var(--font-mono), monospace"
                  >
                    n = {row.n} · R2 = {row.rSquaredPct}%
                  </text>
                  <line x1={xLo} y1={y} x2={xHi} y2={y} stroke="#2dd4a0" strokeWidth="2.2" />
                  <line x1={xLo} y1={y - 5} x2={xLo} y2={y + 5} stroke="#2dd4a0" strokeWidth="1.6" />
                  <line x1={xHi} y1={y - 5} x2={xHi} y2={y + 5} stroke="#2dd4a0" strokeWidth="1.6" />
                  <rect
                    x={cx - boxSize / 2}
                    y={y - boxSize / 2}
                    width={boxSize}
                    height={boxSize}
                    rx="2"
                    fill="#2dd4a0"
                  />
                  <text
                    x={width - 10}
                    y={y + 4}
                    textAnchor="end"
                    fill="#dce3ee"
                    fontSize="11.5"
                    fontFamily="var(--font-mono), monospace"
                  >
                    {row.r.toFixed(2)} [{row.ciLow.toFixed(2)}, {row.ciHigh.toFixed(2)}] ·{' '}
                    {row.weightPct.toFixed(0)}%
                  </text>
                </g>
              )
            })}

            {(() => {
              const py = topPad + meta.studies.length * rowHeight + 22
              const pMid = xForR(meta.pooledR)
              const pLo = xForR(meta.pooledLow)
              const pHi = xForR(meta.pooledHigh)
              const points = `${pLo},${py} ${pMid},${py - 9} ${pHi},${py} ${pMid},${py + 9}`
              return (
                <g>
                  <line
                    x1={10}
                    y1={py - 20}
                    x2={width - 10}
                    y2={py - 20}
                    stroke="#2d3648"
                    strokeWidth="1"
                  />
                  <text x={10} y={py + 4} fill="#ffd60a" fontSize="13" fontWeight="700">
                    Random-Effects Pooled
                  </text>
                  <polygon points={points} fill="#ffd60a" />
                  <text
                    x={width - 10}
                    y={py + 4}
                    textAnchor="end"
                    fill="#ffd60a"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="var(--font-mono), monospace"
                  >
                    {meta.pooledR.toFixed(3)} [{meta.pooledLow.toFixed(2)},{' '}
                    {meta.pooledHigh.toFixed(2)}] · 100%
                  </text>
                </g>
              )
            })()}
          </svg>
        </div>
      </div>

      <div className={s.subPanel} style={{ marginTop: 18 }}>
        <div className={s.labHeader} style={{ marginBottom: 10 }}>
          <div>
            <h4 className={s.subPanelTitle}>
              Panel B: Real-World Outcomes Across 6 Masculine Traits (Lidborg et al., 2022, eLife)
            </h4>
            <p className={s.subPanelSub} style={{ marginBottom: 0 }}>
              96 studies, 474 effect sizes, N = 177,044 men. Body masculinity (strength and
              muscularity) is the only trait significantly predicting both mating and reproduction.
            </p>
          </div>
          <div className={s.segGroup} role="tablist" aria-label="Lidborg outcome domain">
            <button
              type="button"
              role="tab"
              aria-selected={domain === 'mating'}
              className={domain === 'mating' ? s.segBtnActive : s.segBtn}
              onClick={() => setDomain('mating')}
            >
              Mating Outcomes
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={domain === 'repro'}
              className={domain === 'repro' ? s.segBtnActive : s.segBtn}
              onClick={() => setDomain('repro')}
            >
              Reproductive Output
            </button>
          </div>
        </div>

        <div className={s.chartWrap}>
          <svg
            viewBox={`0 0 ${lidWidth} ${lidHeight}`}
            className={s.chartSvg}
            role="img"
            aria-label="Comparison of body masculinity against voice pitch, testosterone, facial masculinity, height, and 2D:4D from Lidborg et al. 2022"
          >
            {[-0.05, 0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3].map((tick) => {
              const tx = xForLid(tick)
              return (
                <g key={tick}>
                  <line
                    x1={tx}
                    y1={lidTop - 10}
                    x2={tx}
                    y2={lidHeight - 30}
                    stroke={tick === 0 ? '#556075' : '#232a38'}
                    strokeWidth={tick === 0 ? 1.4 : 1}
                    strokeDasharray={tick === 0 ? undefined : '3 4'}
                  />
                  <text
                    x={tx}
                    y={lidHeight - 12}
                    textAnchor="middle"
                    fill="#95a0b2"
                    fontSize="10.5"
                    fontFamily="var(--font-mono), monospace"
                  >
                    {tick.toFixed(2)}
                  </text>
                </g>
              )
            })}

            {LIDBORG_TRAITS.map((item, idx) => {
              const y = lidTop + idx * lidRowH + 14
              const r = domain === 'mating' ? item.matingR : item.reproR
              const lo = domain === 'mating' ? item.matingLow : item.reproLow
              const hi = domain === 'mating' ? item.matingHigh : item.reproHigh
              const sig = domain === 'mating' ? item.matingSig : item.reproSig
              const nVal = domain === 'mating' ? item.matingN : item.reproN
              const isMuscle = idx === 0
              const color = isMuscle ? '#ffd60a' : sig ? '#2dd4a0' : '#64748b'
              return (
                <g key={item.trait}>
                  <text
                    x={10}
                    y={y + 4}
                    fill={isMuscle ? '#ffd60a' : '#e4eaf3'}
                    fontSize="12"
                    fontWeight={isMuscle ? '700' : '500'}
                  >
                    {item.trait}
                  </text>
                  <line
                    x1={xForLid(lo)}
                    y1={y}
                    x2={xForLid(hi)}
                    y2={y}
                    stroke={color}
                    strokeWidth={isMuscle ? 2.8 : 2}
                  />
                  <circle cx={xForLid(r)} cy={y} r={isMuscle ? 6 : 4.5} fill={color} />
                  <text
                    x={lidWidth - 10}
                    y={y + 4}
                    textAnchor="end"
                    fill={color}
                    fontSize="11.2"
                    fontWeight={isMuscle ? '700' : '500'}
                    fontFamily="var(--font-mono), monospace"
                  >
                    r = {r.toFixed(3)} (n = {nVal.toLocaleString()}){sig ? ' *' : ''}
                  </text>
                </g>
              )
            })}
            <text
              x={zeroX + 6}
              y={lidTop - 16}
              fill="#95a0b2"
              fontSize="10"
              fontFamily="var(--font-mono), monospace"
            >
              No effect (r = 0)
            </text>
          </svg>
        </div>
        <p className={s.chartCaption}>
          * Statistically significant after FDR correction (q &lt; 0.05) in Lidborg, Cross &amp;
          Boothroyd (2022). In reproductive output, body masculinity beat height directly (B =
          -0.107, p = 0.005).
        </p>
      </div>
    </div>
  )
}
