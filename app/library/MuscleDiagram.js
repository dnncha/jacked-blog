import {
  BACK_OUTLINE,
  BACK_PARTS,
  BACK_VIEWBOX,
  FRONT_OUTLINE,
  FRONT_PARTS,
  FRONT_VIEWBOX,
  MUSCLE_TO_ANATOMY,
} from './muscleAnatomyPaths.mjs'

const MUSCLE_LABELS = {
  chest: 'Chest',
  back: 'Back',
  deltsFront: 'Front Delts',
  deltsSide: 'Side Delts',
  deltsRear: 'Rear Delts',
  traps: 'Traps',
  biceps: 'Biceps',
  triceps: 'Triceps',
  forearms: 'Forearms',
  abs: 'Abs',
  quads: 'Quads',
  hamstrings: 'Hamstrings',
  glutes: 'Glutes',
  adductors: 'Adductors',
  calves: 'Calves',
}

const STRUCTURAL_PARTS = new Set(['neck', 'knees', 'ankles', 'feet', 'hands', 'tibialis'])

function collectTargets(muscles, side) {
  const targets = new Set()
  for (const key of muscles) {
    const mapped = MUSCLE_TO_ANATOMY[key]
    if (!mapped) continue
    for (const slug of mapped[side]) targets.add(slug)
  }
  return targets
}

function partStyle(slug, primarySet, secondarySet) {
  if (primarySet.has(slug)) {
    return { tier: 'primary', fill: '#FFD60A', stroke: '#FFF08A', fillOpacity: 1, strokeWidth: 1.4 }
  }
  if (secondarySet.has(slug)) {
    return { tier: 'secondary', fill: '#FF8A3D', stroke: '#FFB07A', fillOpacity: 0.88, strokeWidth: 1.2 }
  }
  if (slug === 'head') {
    return { tier: 'base', fill: '#1D222E', stroke: '#2F3748', fillOpacity: 1, strokeWidth: 1.1 }
  }
  if (slug === 'hair') {
    return { tier: 'base', fill: '#141821', stroke: '#2B3242', fillOpacity: 1, strokeWidth: 1.1 }
  }
  if (STRUCTURAL_PARTS.has(slug)) {
    return { tier: 'base', fill: '#191E28', stroke: '#252C3A', fillOpacity: 1, strokeWidth: 0.8 }
  }
  return { tier: 'base', fill: '#222834', stroke: '#2E3545', fillOpacity: 1, strokeWidth: 0.8 }
}

function renderPartGroup(part, prefix, style, useSprite, compact) {
  const strokeWidth = compact ? Math.min(style.strokeWidth, 0.7) : style.strokeWidth
  if (useSprite) {
    return (
      <use
        key={part.slug}
        href={`#${prefix}-${part.slug}`}
        fill={style.fill}
        fillOpacity={style.fillOpacity}
        stroke={style.stroke}
        strokeWidth={strokeWidth}
      />
    )
  }
  return (
    <g
      key={part.slug}
      fill={style.fill}
      fillOpacity={style.fillOpacity}
      stroke={style.stroke}
      strokeWidth={strokeWidth}
    >
      {part.paths.map((d, index) => (
        <path key={index} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </g>
  )
}

function AnatomySide({ side, parts, outline, viewBox, primarySet, secondarySet, compact, useSprite }) {
  const prefix = side === 'front' ? 'anat-f' : 'anat-b'
  const baseNodes = []
  const secondaryNodes = []
  const primaryNodes = []

  for (const part of parts) {
    const style = partStyle(part.slug, primarySet, secondarySet)
    const node = renderPartGroup(part, prefix, style, useSprite, compact)
    if (style.tier === 'primary') primaryNodes.push(node)
    else if (style.tier === 'secondary') secondaryNodes.push(node)
    else baseNodes.push(node)
  }

  return (
    <div className="lib-anatomy-figure">
      <svg
        viewBox={viewBox}
        className={compact ? 'lib-anatomy-svg lib-anatomy-svg-compact' : 'lib-anatomy-svg'}
        aria-hidden="true"
      >
        <path
          d={outline}
          fill="none"
          stroke="#353E50"
          strokeWidth={compact ? 1.1 : 1.4}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <g>{baseNodes}</g>
        {secondaryNodes.length > 0 && <g>{secondaryNodes}</g>}
        {primaryNodes.length > 0 && (
          <g className={compact ? undefined : 'lib-anat-primary-glow'}>{primaryNodes}</g>
        )}
      </svg>
      <span className={compact ? 'lib-anatomy-label lib-anatomy-label-compact' : 'lib-anatomy-label'} aria-hidden="true">
        {side === 'front' ? 'Front' : 'Back'}
      </span>
    </div>
  )
}

export function MuscleAnatomySprite() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' }}
    >
      <defs>
        {FRONT_PARTS.map((part) => (
          <g key={`f-${part.slug}`} id={`anat-f-${part.slug}`}>
            {part.paths.map((d, index) => (
              <path key={index} d={d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        ))}
        {BACK_PARTS.map((part) => (
          <g key={`b-${part.slug}`} id={`anat-b-${part.slug}`}>
            {part.paths.map((d, index) => (
              <path key={index} d={d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        ))}
      </defs>
    </svg>
  )
}

export default function MuscleDiagram({
  primary = [],
  secondary = [],
  compact = false,
  showLegend = !compact,
  useSprite = false,
}) {
  const primFront = collectTargets(primary, 'front')
  const primBack = collectTargets(primary, 'back')
  const secFront = collectTargets(secondary, 'front')
  const secBack = collectTargets(secondary, 'back')

  const primaryNames = primary.map((k) => MUSCLE_LABELS[k] || k).join(', ')
  const secondaryNames = secondary.map((k) => MUSCLE_LABELS[k] || k).join(', ')
  const ariaLabel = secondaryNames
    ? `Muscle map highlighting primary ${primaryNames || 'muscles'} and secondary ${secondaryNames}`
    : `Muscle map highlighting ${primaryNames || 'muscles'}`

  const figures = (
    <div className={compact ? 'lib-anatomy-stage lib-anatomy-stage-compact' : 'lib-anatomy-stage'}>
      <AnatomySide
        side="front"
        parts={FRONT_PARTS}
        outline={FRONT_OUTLINE}
        viewBox={FRONT_VIEWBOX}
        primarySet={primFront}
        secondarySet={secFront}
        compact={compact}
        useSprite={useSprite}
      />
      <AnatomySide
        side="back"
        parts={BACK_PARTS}
        outline={BACK_OUTLINE}
        viewBox={BACK_VIEWBOX}
        primarySet={primBack}
        secondarySet={secBack}
        compact={compact}
        useSprite={useSprite}
      />
    </div>
  )

  if (compact) {
    return (
      <div className="lib-anatomy-compact" role="img" aria-label={ariaLabel}>
        {figures}
      </div>
    )
  }

  return (
    <div className="lib-anatomy-card" role="img" aria-label={ariaLabel}>
      {figures}
      {showLegend && (
        <div className="lib-anatomy-legend" aria-hidden="true">
          <div className="lib-anatomy-legend-item">
            <span className="lib-diagram-dot lib-diagram-dot-primary" />
            <span className="lib-anatomy-legend-role">Primary</span>
            {primaryNames && <span className="lib-anatomy-legend-muscles">{primaryNames}</span>}
          </div>
          {secondary.length > 0 && (
            <div className="lib-anatomy-legend-item">
              <span className="lib-diagram-dot lib-diagram-dot-secondary" />
              <span className="lib-anatomy-legend-role">Secondary</span>
              {secondaryNames && <span className="lib-anatomy-legend-muscles">{secondaryNames}</span>}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
