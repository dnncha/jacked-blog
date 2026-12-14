'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  BACK_OUTLINE,
  BACK_PARTS,
  BACK_VIEWBOX,
  FRONT_OUTLINE,
  FRONT_PARTS,
  FRONT_VIEWBOX,
} from '../library/muscleAnatomyPaths.mjs'
import { RANKED_MUSCLES } from './studyData.mjs'
import s from './study.module.css'

const MODES = [
  {
    id: 'composite',
    label: 'Composite Meta-Priority',
    caption:
      'Transparent 45/35/20 weighted blend of Durkee et al. (2019) female muscle ratings, holistic V-taper silhouette leverage, and eye-tracking attention.',
    legendLow: 'Low ROI',
    legendHigh: 'Peak ROI',
    gradient: 'linear-gradient(90deg, #334155 0%, #2dd4a0 55%, #ffd60a 100%)',
  },
  {
    id: 'survey',
    label: 'Isolated Survey (Durkee 2019)',
    caption:
      'Exact mean size preference rated by 503 heterosexual women on a 1-7 Likert scale (Durkee et al., 2019, Table 1). Midpoint = 4.00.',
    legendLow: '3.04 (Penalized)',
    legendHigh: '4.88 (Top rated)',
    gradient: 'linear-gradient(90deg, #ef4444 0%, #64748b 38%, #2dd4a0 78%, #ffd60a 100%)',
  },
  {
    id: 'gap',
    label: 'Male Overshoot Gap (d)',
    caption:
      'Absolute Cohen d between male and female preferences in Durkee et al. (2019). Higher bars mark where men overestimate female preference most.',
    legendLow: 'd = 0.15 (Aligned)',
    legendHigh: 'd = 0.65 (Huge overshoot)',
    gradient: 'linear-gradient(90deg, #2dd4a0 0%, #f59e0b 55%, #ef4444 100%)',
  },
  {
    id: 'gaze',
    label: 'Visual Attention & Silhouette',
    caption:
      'Visual salience combining Garza et al. (2017) eye-tracking fixations and 3D upper-torso silhouette leverage (Maisey 1999, Mautz 2013, Dixson 2014).',
    legendLow: 'Rarely scanned',
    legendHigh: 'Immediate lock-on',
    gradient: 'linear-gradient(90deg, #334155 0%, #38bdf8 55%, #ffd60a 100%)',
  },
]

function metricForMode(muscle, mode) {
  if (mode === 'survey') {
    const pct = Math.max(8, Math.min(100, ((muscle.womenMean - 2.8) / 2.2) * 100))
    return {
      value: muscle.womenMean,
      display: `${muscle.womenMean.toFixed(2)}`,
      pct,
      color:
        muscle.womenMean < 3.6
          ? '#ef4444'
          : muscle.womenMean >= 4.65
            ? '#ffd60a'
            : muscle.womenMean >= 4.2
              ? '#2dd4a0'
              : '#64748b',
    }
  }
  if (mode === 'gap') {
    const absD = Math.abs(muscle.cohenD)
    const pct = Math.max(12, Math.min(100, (absD / 0.68) * 100))
    return {
      value: absD,
      display: `${absD.toFixed(2)}`,
      pct,
      color: absD >= 0.55 ? '#ef4444' : absD >= 0.32 ? '#f59e0b' : '#2dd4a0',
    }
  }
  if (mode === 'gaze') {
    const blend = Math.round((muscle.gazeScore * 0.55 + muscle.silhouetteScore * 0.45) * 10) / 10
    return {
      value: blend,
      display: `${Math.round(blend)}`,
      pct: Math.max(8, Math.min(100, blend)),
      color: blend >= 85 ? '#ffd60a' : blend >= 65 ? '#38bdf8' : '#475569',
    }
  }
  return {
    value: muscle.compositeScore,
    display: `${Math.round(muscle.compositeScore)}`,
    pct: Math.max(8, Math.min(100, muscle.compositeScore)),
    color:
      muscle.compositeScore >= 82
        ? '#ffd60a'
        : muscle.compositeScore >= 65
          ? '#2dd4a0'
          : muscle.compositeScore >= 45
            ? '#64748b'
            : '#ef4444',
  }
}

const SLUG_TO_MUSCLE_ID = {
  chest: 'chest',
  obliques: 'obliques',
  abs: 'abs',
  biceps: 'biceps',
  triceps: 'triceps',
  deltoids: 'shoulders',
  'upper-back': 'lats',
  gluteal: 'glutes',
  forearm: 'forearms',
  quadriceps: 'quads',
  calves: 'calves',
  tibialis: 'tibialis',
  trapezius: 'traps',
}

function AnatomyCanvas({ side, parts, outline, viewBox, mode, selectedId, onSelect, byId }) {
  return (
    <div className={s.anatomyCol}>
      <p className={s.anatomyLabel}>{side === 'front' ? 'Anterior View' : 'Posterior View'}</p>
      <svg
        viewBox={viewBox}
        className={s.anatomySvg}
        role="img"
        aria-label={`Male ${side} muscle attractiveness heatmap`}
      >
        <path
          d={outline}
          fill="none"
          stroke="#364054"
          strokeWidth={1.5}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {parts.map((part) => {
          const muscleId = SLUG_TO_MUSCLE_ID[part.slug]
          const muscle = muscleId ? byId[muscleId] : null
          if (!muscle) {
            const isHead = part.slug === 'head' || part.slug === 'hair'
            return (
              <g
                key={part.slug}
                fill={isHead ? '#1a202c' : '#202634'}
                stroke="#2c3445"
                strokeWidth={0.8}
              >
                {part.paths.map((d, idx) => (
                  <path key={idx} d={d} vectorEffect="non-scaling-stroke" />
                ))}
              </g>
            )
          }
          const metric = metricForMode(muscle, mode)
          const isSelected =
            selectedId === muscle.id ||
            (selectedId === 'deltoids' && muscle.id === 'shoulders')
          return (
            <g
              key={part.slug}
              className={s.anatomyPart}
              fill={metric.color}
              fillOpacity={isSelected ? 1 : 0.78}
              stroke={isSelected ? '#ffffff' : '#0f1115'}
              strokeWidth={isSelected ? 2.2 : 0.9}
              onClick={() => onSelect(muscle.id)}
            >
              <title>{`${muscle.name}: ${metric.display}`}</title>
              {part.paths.map((d, idx) => (
                <path key={idx} d={d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export default function MuscleHeatmapLab() {
  const [mode, setMode] = useState('composite')
  const [selectedId, setSelectedId] = useState('shoulders')

  const byId = useMemo(
    () => Object.fromEntries(RANKED_MUSCLES.map((m) => [m.id, m])),
    [],
  )

  const sorted = useMemo(() => {
    return [...RANKED_MUSCLES].sort(
      (a, b) => metricForMode(b, mode).value - metricForMode(a, mode).value,
    )
  }, [mode])

  const selected = byId[selectedId] || sorted[0]
  const activeMode = MODES.find((m) => m.id === mode) || MODES[0]

  return (
    <div className={s.labCard}>
      <div className={s.labHeader}>
        <div>
          <p className={s.labKicker}>Interactive Evidence Map · 14 Muscle Groups</p>
          <h3 className={s.labTitle}>Where Female Attraction Actually Concentrates</h3>
          <p className={s.labSub}>{activeMode.caption}</p>
        </div>
        <div className={s.segGroup} role="tablist" aria-label="Heatmap evidence mode">
          {MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={mode === item.id}
              className={mode === item.id ? s.segBtnActive : s.segBtn}
              onClick={() => setMode(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className={s.heatmapGrid}>
        <div className={s.anatomyStage}>
          <div className={s.anatomyPair}>
            <AnatomyCanvas
              side="front"
              parts={FRONT_PARTS}
              outline={FRONT_OUTLINE}
              viewBox={FRONT_VIEWBOX}
              mode={mode}
              selectedId={selected.id}
              onSelect={setSelectedId}
              byId={byId}
            />
            <AnatomyCanvas
              side="back"
              parts={BACK_PARTS}
              outline={BACK_OUTLINE}
              viewBox={BACK_VIEWBOX}
              mode={mode}
              selectedId={selected.id}
              onSelect={setSelectedId}
              byId={byId}
            />
          </div>
          <div className={s.legendRow}>
            <span>{activeMode.legendLow}</span>
            <span className={s.legendBar} style={{ background: activeMode.gradient }} />
            <span>{activeMode.legendHigh}</span>
          </div>
        </div>

        <div className={s.rankList} role="list" aria-label="Ranked muscle groups">
          {sorted.map((muscle, idx) => {
            const metric = metricForMode(muscle, mode)
            const isSelected = muscle.id === selected.id
            return (
              <button
                key={muscle.id}
                type="button"
                className={isSelected ? s.rankRowActive : s.rankRow}
                onClick={() => setSelectedId(muscle.id)}
              >
                <span className={s.rankIdx}>#{idx + 1}</span>
                <span className={s.rankName}>{muscle.shortName}</span>
                <span className={s.rankBarTrack}>
                  <span
                    className={s.rankBarFill}
                    style={{ width: `${metric.pct}%`, background: metric.color }}
                  />
                </span>
                <span className={s.rankMetric} style={{ color: metric.color }}>
                  {metric.display}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className={s.inspectorCard} aria-live="polite">
        <div className={s.inspectorTop}>
          <h4 className={s.inspectorName}>{selected.name}</h4>
          <Link href={selected.muscleGuideHref} className={s.inspectorLink}>
            {selected.muscleGuideLabel} -&gt;
          </Link>
        </div>
        <div className={s.inspectorStats}>
          <div className={s.inspectorStat}>
            <span className={s.inspectorStatLabel}>Women (1-7)</span>
            <span className={s.inspectorStatVal}>
              {selected.womenMean.toFixed(2)} (#{selected.womenRank})
            </span>
          </div>
          <div className={s.inspectorStat}>
            <span className={s.inspectorStatLabel}>Men (1-7)</span>
            <span className={s.inspectorStatVal}>
              {selected.menMean.toFixed(2)} (#{selected.menRank})
            </span>
          </div>
          <div className={s.inspectorStat}>
            <span className={s.inspectorStatLabel}>Sex Gap (d)</span>
            <span className={s.inspectorStatVal}>{selected.cohenD.toFixed(2)}</span>
          </div>
          <div className={s.inspectorStat}>
            <span className={s.inspectorStatLabel}>Women SPA r</span>
            <span className={s.inspectorStatVal}>
              +{selected.womenSpaR.toFixed(3)} ({selected.womenSpaP})
            </span>
          </div>
          <div className={s.inspectorStat}>
            <span className={s.inspectorStatLabel}>Target Volume</span>
            <span className={s.inspectorStatVal}>{selected.trainingSets.split(' (')[0]}</span>
          </div>
        </div>
        <p className={s.inspectorNote}>{selected.note}</p>
      </div>
    </div>
  )
}
