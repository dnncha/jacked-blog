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

export default function MuscleDiagram({
  primary = [],
  secondary = [],
  compact = false,
  showLegend = !compact,
}) {
  const primarySet = new Set(primary)
  const secondarySet = new Set(secondary)

  const fill = (key) => {
    if (primarySet.has(key)) return '#FFD60A'
    if (secondarySet.has(key)) return '#808A99'
    return '#1A1D24'
  }

  const stroke = (key) => {
    if (primarySet.has(key)) return '#FFD60A'
    if (secondarySet.has(key)) return '#A8B3C2'
    return '#2A2E38'
  }

  const primaryNames = primary.map((k) => MUSCLE_LABELS[k] || k).join(', ')
  const secondaryNames = secondary.map((k) => MUSCLE_LABELS[k] || k).join(', ')
  const ariaLabel = secondaryNames
    ? `Muscle map highlighting primary ${primaryNames || 'muscles'} and secondary ${secondaryNames}`
    : `Muscle map highlighting ${primaryNames || 'muscles'}`

  return (
    <div className={compact ? undefined : 'lib-diagram-panel'}>
      <svg
        viewBox="0 0 280 215"
        width={compact ? 168 : 280}
        height={compact ? 129 : 215}
        role="img"
        aria-label={ariaLabel}
        style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
      >
        {/* Front silhouette (left, center x=70) */}
        <g stroke="#2A2E38" strokeWidth="1">
          <circle cx="70" cy="18" r="10" fill="#12141A" />
          <path d="M52,32 L88,32 L96,42 L94,88 L88,108 L52,108 L46,88 L44,42 Z" fill="#12141A" />
          {/* Front Delts */}
          <ellipse cx="44" cy="41" rx="7" ry="6" fill={fill('deltsFront')} stroke={stroke('deltsFront')} />
          <ellipse cx="96" cy="41" rx="7" ry="6" fill={fill('deltsFront')} stroke={stroke('deltsFront')} />
          {/* Side Delts (outer edge front+back) */}
          <path d="M36,38 Q39,45 38,53 L43,50 L43,39 Z" fill={fill('deltsSide')} stroke={stroke('deltsSide')} />
          <path d="M104,38 Q101,45 102,53 L97,50 L97,39 Z" fill={fill('deltsSide')} stroke={stroke('deltsSide')} />
          {/* Chest */}
          <path d="M51,37 L69,39 L69,56 L51,54 Z" rx="2" fill={fill('chest')} stroke={stroke('chest')} />
          <path d="M89,37 L71,39 L71,56 L89,54 Z" rx="2" fill={fill('chest')} stroke={stroke('chest')} />
          {/* Abs */}
          <rect x="61" y="59" width="8" height="10" rx="2" fill={fill('abs')} stroke={stroke('abs')} />
          <rect x="71" y="59" width="8" height="10" rx="2" fill={fill('abs')} stroke={stroke('abs')} />
          <rect x="61" y="71" width="8" height="10" rx="2" fill={fill('abs')} stroke={stroke('abs')} />
          <rect x="71" y="71" width="8" height="10" rx="2" fill={fill('abs')} stroke={stroke('abs')} />
          <rect x="62" y="83" width="16" height="11" rx="3" fill={fill('abs')} stroke={stroke('abs')} />
          {/* Biceps */}
          <ellipse cx="38" cy="64" rx="5" ry="11" fill={fill('biceps')} stroke={stroke('biceps')} />
          <ellipse cx="102" cy="64" rx="5" ry="11" fill={fill('biceps')} stroke={stroke('biceps')} />
          {/* Forearms */}
          <path d="M32,77 L41,77 L38,105 L31,103 Z" fill={fill('forearms')} stroke={stroke('forearms')} />
          <path d="M99,77 L108,77 L109,103 L102,105 Z" fill={fill('forearms')} stroke={stroke('forearms')} />
          {/* Quads */}
          <path d="M49,108 L65,108 L64,152 L51,150 Z" fill={fill('quads')} stroke={stroke('quads')} />
          <path d="M75,108 L91,108 L89,150 L76,152 Z" fill={fill('quads')} stroke={stroke('quads')} />
          {/* Adductors */}
          <path d="M64,108 L69,112 L68,144 L64,144 Z" fill={fill('adductors')} stroke={stroke('adductors')} />
          <path d="M76,108 L71,112 L72,144 L76,144 Z" fill={fill('adductors')} stroke={stroke('adductors')} />
          {/* Shins */}
          <path d="M52,155 L63,155 L61,192 L54,192 Z" fill="#12141A" />
          <path d="M77,155 L88,155 L86,192 L79,192 Z" fill="#12141A" />
        </g>

        {/* Back silhouette (right, center x=210) */}
        <g stroke="#2A2E38" strokeWidth="1">
          <circle cx="210" cy="18" r="10" fill="#12141A" />
          <path d="M192,32 L228,32 L236,42 L232,90 L228,108 L192,108 L188,90 L184,42 Z" fill="#12141A" />
          {/* Traps */}
          <path d="M196,29 L210,31 L224,29 L217,48 L210,55 L203,48 Z" fill={fill('traps')} stroke={stroke('traps')} />
          {/* Rear Delts */}
          <ellipse cx="184" cy="41" rx="7" ry="6" fill={fill('deltsRear')} stroke={stroke('deltsRear')} />
          <ellipse cx="236" cy="41" rx="7" ry="6" fill={fill('deltsRear')} stroke={stroke('deltsRear')} />
          {/* Back / Lats & Mid-back */}
          <path d="M190,46 L208,54 L208,82 L193,78 Z" fill={fill('back')} stroke={stroke('back')} />
          <path d="M230,46 L212,54 L212,82 L227,78 Z" fill={fill('back')} stroke={stroke('back')} />
          {/* Triceps */}
          <ellipse cx="178" cy="64" rx="5" ry="11" fill={fill('triceps')} stroke={stroke('triceps')} />
          <ellipse cx="242" cy="64" rx="5" ry="11" fill={fill('triceps')} stroke={stroke('triceps')} />
          {/* Forearms (back) */}
          <path d="M172,77 L181,77 L178,105 L171,103 Z" fill={fill('forearms')} stroke={stroke('forearms')} />
          <path d="M239,77 L248,77 L249,103 L242,105 Z" fill={fill('forearms')} stroke={stroke('forearms')} />
          {/* Glutes */}
          <ellipse cx="200" cy="105" rx="10" ry="11" fill={fill('glutes')} stroke={stroke('glutes')} />
          <ellipse cx="220" cy="105" rx="10" ry="11" fill={fill('glutes')} stroke={stroke('glutes')} />
          {/* Hamstrings */}
          <path d="M191,117 L207,117 L205,152 L192,150 Z" fill={fill('hamstrings')} stroke={stroke('hamstrings')} />
          <path d="M213,117 L229,117 L228,150 L215,152 Z" fill={fill('hamstrings')} stroke={stroke('hamstrings')} />
          {/* Calves */}
          <ellipse cx="198" cy="171" rx="6" ry="14" fill={fill('calves')} stroke={stroke('calves')} />
          <ellipse cx="222" cy="171" rx="6" ry="14" fill={fill('calves')} stroke={stroke('calves')} />
        </g>

        <text x="70" y="210" textAnchor="middle" fill="#808A99" fontSize="11" fontWeight="600">Front</text>
        <text x="210" y="210" textAnchor="middle" fill="#808A99" fontSize="11" fontWeight="600">Back</text>
      </svg>

      {showLegend && (
        <div className="lib-diagram-legend" aria-hidden="true">
          <span>
            <i className="lib-diagram-dot" style={{ background: '#FFD60A' }} />
            Primary
          </span>
          {secondary.length > 0 && (
            <span>
              <i className="lib-diagram-dot" style={{ background: '#808A99' }} />
              Secondary
            </span>
          )}
        </div>
      )}
    </div>
  )
}
