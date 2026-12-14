export const REP_PRESETS = [
  {
    id: 'rp-11-15',
    label: '11-15 RP (Chest, Back Width, Biceps, Shoulders)',
    min: 11,
    max: 15,
    stepLb: 5,
    stepKg: 2.5,
  },
  {
    id: 'rp-15-20',
    label: '15-20 RP (Triceps, Machine Presses, Isolation)',
    min: 15,
    max: 20,
    stepLb: 5,
    stepKg: 2.5,
  },
  {
    id: 'rp-15-30',
    label: '15-30 RP (Leg Curls, Joint-Sensitive Arms)',
    min: 15,
    max: 30,
    stepLb: 5,
    stepKg: 2.5,
  },
]

export const SLOT_LIBRARY = {
  chest: {
    slot: 'Chest',
    protocol: 'Rest-Pause',
    repTarget: '11-15 RP',
    defaults: [
      'Incline Smith Machine Press',
      'Hammer Strength Decline Press',
      'Flat Dumbbell Press',
    ],
    options: [
      'Incline Smith Machine Press',
      'Hammer Strength Decline Press',
      'Flat Dumbbell Press',
      'Weighted Parallel Bar Dips',
      'Incline Barbell Press (with safeties)',
      'Hammer Strength Incline Press',
      'Converging Chest Press Machine',
    ],
  },
  shoulders: {
    slot: 'Shoulders',
    protocol: 'Rest-Pause',
    repTarget: '11-15 RP',
    defaults: [
      'Smith Machine Seated Overhead Press',
      'Hammer Strength Shoulder Press',
      'Seated Dumbbell Overhead Press',
    ],
    options: [
      'Smith Machine Seated Overhead Press',
      'Hammer Strength Shoulder Press',
      'Seated Dumbbell Overhead Press',
      'Standing Barbell Overhead Press (pins)',
      'Machine Overhead Press (neutral grip)',
      'Upright Cable Row (wide grip, 15-20 RP)',
    ],
  },
  triceps: {
    slot: 'Triceps',
    protocol: 'Rest-Pause',
    repTarget: '15-20 RP',
    defaults: [
      'Reverse-Grip Smith Bench Press',
      'Weighted Dip Machine',
      'Close-Grip Smith Bench Press',
    ],
    options: [
      'Reverse-Grip Smith Bench Press',
      'Weighted Dip Machine',
      'Close-Grip Smith Bench Press',
      'Decline EZ-Bar Skullcrusher (15-25 RP)',
      'Overhead Cable Rope Extension (15-25 RP)',
      'Parallel Bar Triceps Dips (upright)',
    ],
  },
  backWidth: {
    slot: 'Back Width',
    protocol: 'Rest-Pause',
    repTarget: '11-15 RP',
    defaults: [
      'Weighted Wide-Grip Pull-Up',
      'Rack Chin (bodyweight or weighted)',
      'Front Lat Pulldown (medium neutral grip)',
    ],
    options: [
      'Weighted Wide-Grip Pull-Up',
      'Rack Chin (bodyweight or weighted)',
      'Front Lat Pulldown (medium neutral grip)',
      'Hammer Strength High Row',
      'Reverse-Grip Lat Pulldown',
      'Single-Arm Cable Lat Pulldown',
    ],
  },
  backThickness: {
    slot: 'Back Thickness',
    protocol: 'Straight Set',
    repTarget: '6-9 + 10-12 SS',
    defaults: [
      'Deadlift (from floor, 6-9 then 10-12)',
      'Chest-Supported T-Bar Row (8-12 SS)',
      'Rack Pull (just below knee, 6-9)',
    ],
    options: [
      'Deadlift (from floor, 6-9 then 10-12)',
      'Chest-Supported T-Bar Row (8-12 SS)',
      'Rack Pull (just below knee, 6-9)',
      'Barbell Bent-Over Row (8-12 SS)',
      'Pendlay Row (6-10 SS)',
      'Hammer Strength Low Row (8-12 SS)',
      'Seated Cable Row (heavy 8-12 SS)',
    ],
  },
  biceps: {
    slot: 'Biceps',
    protocol: 'Rest-Pause',
    repTarget: '15-20 RP',
    defaults: [
      'Barbell Drag Curl',
      'Preacher Machine Curl',
      'Alternating Dumbbell Curl',
    ],
    options: [
      'Barbell Drag Curl',
      'Preacher Machine Curl',
      'Alternating Dumbbell Curl',
      'EZ-Bar Standing Curl',
      'Cable Straight-Bar Curl',
      'Incline Dumbbell Curl',
    ],
  },
  forearms: {
    slot: 'Forearms',
    protocol: 'Straight Set',
    repTarget: '12-20 SS',
    defaults: [
      'Pinwheel Dumbbell Curl',
      'Reverse-Grip EZ-Bar Curl',
      'Hammer Cable Rope Curl',
    ],
    options: [
      'Pinwheel Dumbbell Curl',
      'Reverse-Grip EZ-Bar Curl',
      'Hammer Cable Rope Curl',
      'Hammer Dumbbell Curl',
      'Reverse-Grip Cable Curl',
      'Behind-the-Back Barbell Wrist Curl',
    ],
  },
  calves: {
    slot: 'Calves',
    protocol: 'DC Tempo',
    repTarget: '10-12 (5s neg / 15s hold)',
    defaults: [
      'Leg Press Calf Raise',
      'Standing Calf Raise Machine',
      'Seated Calf Raise',
    ],
    options: [
      'Leg Press Calf Raise',
      'Standing Calf Raise Machine',
      'Seated Calf Raise',
      'Hack Squat Calf Raise',
      'Donkey Calf Raise',
      'Smith Machine Calf Raise on Block',
    ],
  },
  hamstrings: {
    slot: 'Hamstrings',
    protocol: 'Rest-Pause / SS',
    repTarget: '15-25 RP or 10-12 SS',
    defaults: [
      'Seated Leg Curl (15-25 RP)',
      'Lying Leg Curl (15-25 RP)',
      'Romanian Deadlift (8-12 SS)',
    ],
    options: [
      'Seated Leg Curl (15-25 RP)',
      'Lying Leg Curl (15-25 RP)',
      'Romanian Deadlift (8-12 SS)',
      'Stiff-Legged Deadlift (8-12 SS)',
      'Sumo Leg Press High-Feet (15-20 SS)',
      'Standing Single-Leg Curl (15-20 RP)',
    ],
  },
  quads: {
    slot: 'Quads',
    protocol: 'Heavy + WM',
    repTarget: '6-10 SS + 20-Rep WM',
    defaults: [
      'Back Squat (4-8 + 20-rep WM)',
      'Hack Squat (6-10 + 20-rep WM)',
      'Leg Press (6-10 + 20-rep WM)',
    ],
    options: [
      'Back Squat (4-8 + 20-rep WM)',
      'Hack Squat (6-10 + 20-rep WM)',
      'Leg Press (6-10 + 20-rep WM)',
      'Front Squat (5-8 + 20-rep WM)',
      'Pendulum Squat (6-10 + 20-rep WM)',
      'Smith Machine Squat (6-10 + 20-rep WM)',
    ],
  },
}

export const SPLITS = {
  twoWay: {
    id: 'twoWay',
    name: 'Classic 2-Way (A / B)',
    frequency: '3 days/week (Mon / Wed / Fri)',
    cadence: 'Each muscle trained 3x every 14 days (~once every 4.7 days)',
    whoFor: '90% of lifters running DC. Dante built the system around this split.',
    schedule: [
      { week: 'Week 1', days: ['Mon: A1', 'Wed: B1', 'Fri: A2'] },
      { week: 'Week 2', days: ['Mon: B2', 'Wed: A3', 'Fri: B3'] },
    ],
    workouts: [
      {
        key: 'A',
        label: 'Workout A (Upper Torso)',
        note: 'Exact order matters: pressing precedes back width, and heavy spinal back thickness sits last so grip and lower back stay fresh for pressing and pull-ups.',
        slots: ['chest', 'shoulders', 'triceps', 'backWidth', 'backThickness'],
      },
      {
        key: 'B',
        label: 'Workout B (Arms & Lower)',
        note: 'Biceps, forearms, calves, and hamstrings come before quads. Once you survive a 20-rep quad Widowmaker, your nervous system is finished for the day.',
        slots: ['biceps', 'forearms', 'calves', 'hamstrings', 'quads'],
      },
    ],
  },
  threeWay: {
    id: 'threeWay',
    name: 'Advanced 3-Way (A / B / C)',
    frequency: '4 days/week rotating (e.g. Mon / Tue / Thu / Fri)',
    cadence: 'Each muscle trained once every 5 to 6 days',
    whoFor: 'Very strong lifters whose A/B sessions exceed 75 minutes or whose systemic fatigue limits quad output.',
    schedule: [
      { week: 'Week 1', days: ['Mon: A1', 'Tue: B1', 'Thu: C1', 'Fri: A2'] },
      { week: 'Week 2', days: ['Mon: B2', 'Tue: C2', 'Thu: A3', 'Fri: B3'] },
    ],
    workouts: [
      {
        key: 'A',
        label: 'Workout A (Push + Arms)',
        note: 'Chest, shoulders, and triceps run first, followed by biceps and forearms while upper-body blood flow is high.',
        slots: ['chest', 'shoulders', 'triceps', 'biceps', 'forearms'],
      },
      {
        key: 'B',
        label: 'Workout B (Back Specialization)',
        note: 'Dedicated back day allows maximal output on both vertical pulling and heavy hip-hinged or supported rowing.',
        slots: ['backWidth', 'backThickness'],
      },
      {
        key: 'C',
        label: 'Workout C (Lower Body)',
        note: 'Calves and hamstrings prime knee stability before the heavy quad straight set and 20-rep Widowmaker.',
        slots: ['calves', 'hamstrings', 'quads'],
      },
    ],
  },
}

export const EXTREME_STRETCHES = [
  {
    id: 'chest',
    muscle: 'Chest',
    duration: '60-90 seconds',
    load: 'Moderate dumbbells (roughly 50-65% of your flat DB press weight)',
    setup: 'Lie flat on a bench and lower the dumbbells into the deep bottom of a dumbbell fly with softly bent elbows. Let the ribcage expand and drop the shoulders back into the bench.',
    cue: 'For the first 10 seconds, settle smoothly into the bottom without bouncing. Then slowly deepen the stretch while keeping the sternum lifted and breathing slowly through your nose and mouth.',
    feel: 'A deep, burning pull across the sternal and clavicular pec bellies rather than a sharp pinch in the front of the shoulder capsule.',
    stopIf: 'You feel pinching in the anterior shoulder joint, tingling down the arm, or your elbows flare above shoulder height.',
    science: 'Adds 60-90 seconds of loaded time at long muscle length right after peak mechanical fatigue. Direct human evidence for extra hypertrophy from brief post-set stretching is mixed, though mobility and lengthened-position tolerance improve reliably.',
  },
  {
    id: 'shoulders',
    muscle: 'Shoulders',
    duration: '60 seconds',
    load: 'Bodyweight (squat rack or Smith bar at shoulder height)',
    setup: 'Stand facing away from a bar set at roughly shoulder height. Grab the bar behind you with palms facing upward, walk forward slowly, and sink your hips down until the anterior deltoids pull tight.',
    cue: 'Roll the shoulders gently back rather than letting the humeral head dump forward. Sink a fraction of an inch lower only if the joint feels clean.',
    feel: 'Broad tension across the front deltoid and upper pec tie-in.',
    stopIf: 'Sharp pain appears in the biceps tendon groove or AC joint. Dante explicitly warned that lifters with cranky shoulders should shorten or skip the shoulder stretch rather than force it.',
    science: 'The shoulder joint capsule is far less forgiving than the belly of the quad or lat. Keep this stretch conservative: joint health preserves Blast continuity.',
  },
  {
    id: 'triceps',
    muscle: 'Triceps',
    duration: '60 seconds per arm',
    load: 'One heavy dumbbell held overhead behind the neck',
    setup: 'Sit upright on a low-back bench. Raise one heavy dumbbell overhead and lower it smoothly behind your head into full elbow flexion, letting gravity pull the forearm down along your upper back.',
    cue: 'Keep your elbow pointed roughly toward the ceiling and your ribs stacked over your pelvis. Let the weight sink deeper over the final 30 seconds.',
    feel: 'Intense stretch down the entire long head of the triceps from the shoulder blade to the elbow.',
    stopIf: 'You feel sharp medial or posterior elbow tendon pain (olecranon irritation). Drop the weight and keep the shoulder slightly less flexed.',
    science: 'Because the long head of the triceps crosses the shoulder joint, overhead elbow flexion places it at its longest physiological length.',
  },
  {
    id: 'back',
    muscle: 'Back / Lats',
    duration: '60-90 seconds',
    load: 'Bodyweight + dipping belt or heavy dumbbell held between feet (using wrist straps)',
    setup: 'Strap into a chin-up bar or heavy lat pulldown handle (or pull against a fixed upright post one arm at a time). Hang dead weight and let the lats and teres major open up completely.',
    cue: 'Use straps so grip failure never cuts the stretch short. Keep minimal scapular control at the very top of the hang rather than yanking violently into dead ligaments.',
    feel: 'Deep lengthening along the lateral border of the lats from armpit to lower ribs.',
    stopIf: 'You feel shoulder impingement, subacromial pinching, or radiating numbness into the hands.',
    science: 'Loaded hanging decompresses the lumbar spine after heavy rows or deadlifts while holding the latissimus dorsi in full overhead flexion.',
  },
  {
    id: 'biceps',
    muscle: 'Biceps',
    duration: '60 seconds',
    load: 'Bodyweight on a bar set at waist-to-chest height',
    setup: 'Stand facing away from a Smith bar or racked barbell. Reach behind you and grip the bar palms down (pronated or neutral depending on wrist comfort), then squat down slightly until the arms are straight behind the torso.',
    cue: 'Keep the elbows locked gently straight and chest proud. Sink your hips incrementally to control intensity.',
    feel: 'Tight stretch along the biceps belly into the front of the shoulder.',
    stopIf: 'Sharp pain strikes the distal biceps tendon at the elbow crease or the front of the shoulder. Reduce hip drop immediately.',
    science: 'Shoulder extension combined with elbow extension stretches both heads of the biceps simultaneously, something standard curls rarely achieve.',
  },
  {
    id: 'quads',
    muscle: 'Quads',
    duration: '60-90 seconds',
    load: 'Bodyweight (holding a squat rack upright or Smith bar at hip height)',
    setup: 'Stand facing a bar set at hip height. Rise onto the balls of your feet, push your knees forward and down toward the floor like a deep sissy squat, and lean your torso backward while keeping your hips extended.',
    cue: 'Drive the hips forward so the rectus femoris (which crosses the hip) stretches along with the vasti. Breathe steadily while your quads shake.',
    feel: 'Overwhelming stretch across the entire front thigh, especially the rectus femoris right above the kneecap.',
    stopIf: 'You feel sharp patellar tendon pain or crunching inside the knee joint. Switch to a rear-foot-elevated couch stretch instead.',
    science: 'Extending the hip while flexing the knee is the only way to maximally lengthen the biarticular rectus femoris after heavy squats or leg presses.',
  },
  {
    id: 'hamstrings',
    muscle: 'Hamstrings',
    duration: '60-90 seconds per leg',
    load: 'Bodyweight (foot propped on a high rack pin or bench)',
    setup: 'Prop one heel on a high bench or rack pin roughly hip height. Keep the elevated leg straight with a micro-soft knee, keep the lower back flat, and hinge forward from the hips toward the shin.',
    cue: 'Tilt your pelvis anteriorly (tailbone back) instead of rounding your lumbar spine. Pull the toes slightly toward your shin only if it stays in the hamstring belly.',
    feel: 'Deep pull through the mid-belly of the semitendinosus, semimembranosus, and biceps femoris.',
    stopIf: 'You feel electrical zapping behind the knee (sciatic nerve tension) or sharp pain at the sit bone (proximal hamstring tendon). Slightly bend the knee and back off.',
    science: 'Hip flexion with an extended knee places maximum passive tension across the posterior thigh without spinal shear.',
  },
  {
    id: 'calves',
    muscle: 'Calves',
    duration: '15 seconds at the bottom of EVERY rep',
    load: 'Your actual working calf set load',
    setup: 'Calves do not use a separate post-set stretch in DC Training. Instead, the extreme stretch is built straight into the working set on a leg press, standing calf raise, or seated calf raise.',
    cue: 'Explode up smoothly, lower for a strict 5-second negative, sink into full dorsiflexion, and hold a dead-stop 15-second stretch at the bottom of every single rep for 10 to 12 reps.',
    feel: 'Searing burn across the gastrocnemius and soleus by rep 5, eliminating Achilles tendon bounce completely.',
    stopIf: 'Sharp pain appears in the Achilles tendon or plantar fascia. Reduce the load and shorten the pause to 5-8 seconds while connective tissue adapts.',
    science: 'Kassiano et al. (2023) demonstrated significantly greater gastrocnemius hypertrophy when calf training emphasizes the lengthened bottom position, validating Dante’s instinct to eliminate elastic bounce.',
  },
]

export function getDefaultSelections(splitKey = 'twoWay') {
  const split = SPLITS[splitKey] || SPLITS.twoWay
  const selections = {}
  for (const workout of split.workouts) {
    for (const slotKey of workout.slots) {
      selections[slotKey] = [...SLOT_LIBRARY[slotKey].defaults]
    }
  }
  return selections
}

export function formatRotationText(splitKey, selections) {
  const split = SPLITS[splitKey] || SPLITS.twoWay
  const lines = [
    `DOGGCRAPP (DC) BLAST ROTATION - ${split.name.toUpperCase()}`,
    `Schedule: ${split.frequency} (${split.cadence})`,
    '',
  ]
  for (let rot = 0; rot < 3; rot += 1) {
    lines.push(`=== ROTATION ${rot + 1} ===`)
    for (const workout of split.workouts) {
      lines.push(`${workout.key}${rot + 1} - ${workout.label}`)
      for (const slotKey of workout.slots) {
        const slot = SLOT_LIBRARY[slotKey]
        const lift = selections?.[slotKey]?.[rot] || slot.defaults[rot]
        lines.push(`  - ${slot.slot}: ${lift} [${slot.repTarget}]`)
      }
    }
    lines.push('')
  }
  lines.push('Built with the Doggcrapp Training Guide on https://jacked.coach/doggcrapp-training/')
  return lines.join('\n')
}

function csvCell(value) {
  const str = String(value ?? '')
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str
}

export function formatRotationCsv(splitKey, selections) {
  const split = SPLITS[splitKey] || SPLITS.twoWay
  const header = [
    'Blast Cycle',
    'Session',
    'Workout',
    'Order',
    'Muscle Slot',
    'Exercise',
    'Protocol',
    'Target',
    'Prior Weight',
    'Prior Total',
    'Today Weight',
    'Part 1',
    'Part 2',
    'Part 3',
    'Today Total',
    'Next Rotation Rule',
  ]
  const rows = [header.map(csvCell).join(',')]
  for (let cycle = 1; cycle <= 4; cycle += 1) {
    for (let rot = 0; rot < 3; rot += 1) {
      for (const workout of split.workouts) {
        workout.slots.forEach((slotKey, index) => {
          const slot = SLOT_LIBRARY[slotKey]
          const lift = selections?.[slotKey]?.[rot] || slot.defaults[rot]
          rows.push(
            [
              `Cycle ${cycle} (Weeks ${cycle * 2 - 1}-${cycle * 2})`,
              `${workout.key}${rot + 1}`,
              workout.label,
              index + 1,
              slot.slot,
              lift,
              slot.protocol,
              slot.repTarget,
              '',
              '',
              '',
              '',
              '',
              '',
              '',
              '',
            ].map(csvCell).join(','),
          )
        })
      }
    }
  }
  return `${rows.join('\n')}\n`
}

function parsePositiveInt(value, max = 999) {
  const clean = String(value ?? '').trim()
  if (!/^\d+$/.test(clean)) return null
  const num = Number(clean)
  if (num < 1 || num > max) return null
  return num
}

function parsePositiveFloat(value) {
  const clean = String(value ?? '').trim()
  if (!clean) return null
  if (!/^\d+(?:\.\d{1,2})?$/.test(clean)) return null
  const num = Number(clean)
  return num > 0 && num <= 2500 ? num : null
}

export function evaluateLogbook({
  parts = ['', '', ''],
  lastTotal = '',
  lastWeight = '',
  unit = 'lb',
  repMin = 11,
  repMax = 15,
  consecutiveMisses = 0,
} = {}) {
  const parsedParts = parts.map((p) => parsePositiveInt(p, 99))
  const hasAnyPart = parts.some((p) => String(p ?? '').trim() !== '')
  if (!hasAnyPart) return { status: 'empty' }

  const invalidPart = parts.some((p, i) => String(p ?? '').trim() !== '' && parsedParts[i] === null)
  if (invalidPart) {
    return {
      status: 'invalid',
      error: 'Enter whole numbers from 1 to 99 for each rest-pause mini-set.',
    }
  }

  const total = parsedParts.reduce((sum, n) => sum + (n || 0), 0)
  const complete = parsedParts.every((n) => n !== null)
  const prevTotal = String(lastTotal ?? '').trim() === '' ? null : parsePositiveInt(lastTotal, 297)
  if (String(lastTotal ?? '').trim() !== '' && prevTotal === null) {
    return {
      status: 'invalid',
      error: 'Last total must be a whole number between 1 and 297.',
    }
  }

  const weight = parsePositiveFloat(lastWeight)
  if (String(lastWeight ?? '').trim() !== '' && weight === null) {
    return {
      status: 'invalid',
      error: 'Working weight must be a positive number (up to 2 decimal places).',
    }
  }

  const delta = prevTotal !== null ? total - prevTotal : null
  const step = unit === 'kg' ? 2.5 : 5
  const nextWeight = weight !== null ? Number((weight + step).toFixed(2)) : null

  if (!complete) {
    return {
      status: 'partial',
      total,
      delta,
      complete: false,
      verdict: 'In progress',
      action: prevTotal !== null
        ? total > prevTotal
          ? `Already ${total - prevTotal} rep${total - prevTotal === 1 ? '' : 's'} ahead of last rotation.`
          : `Need ${prevTotal - total + 1} more rep${prevTotal - total + 1 === 1 ? '' : 's'} across remaining mini-sets to beat ${prevTotal}.`
        : 'Finish all three mini-sets to get your next-rotation rule.',
    }
  }

  const hitCeiling = total >= repMax
  const beatPrevious = delta === null ? true : delta > 0

  if (delta !== null && delta <= 0 && Number(consecutiveMisses) >= 2) {
    return {
      status: 'complete',
      total,
      delta,
      complete: true,
      hitCeiling: false,
      tone: 'swap',
      verdict: 'Rotate this exercise out',
      action: `You failed to beat ${prevTotal} reps twice in a row. Replace this lift in its rotation slot next session.`,
      explanation: 'DC Training has one non-negotiable filter: beat the logbook or lose the lift. Rotating out a stalled movement protects recovery and restarts progression immediately.',
    }
  }

  if (hitCeiling && beatPrevious) {
    return {
      status: 'complete',
      total,
      delta,
      complete: true,
      hitCeiling: true,
      tone: 'advance',
      nextWeight,
      verdict: nextWeight ? `Add weight next rotation: ${nextWeight} ${unit}` : 'Add weight next rotation',
      action: delta !== null
        ? `Beat your previous total by +${delta} rep${delta === 1 ? '' : 's'} and crossed the ${repMax}-rep ceiling.`
        : `Crossed the ${repMax}-rep ceiling for a ${repMin}-${repMax} RP slot.`,
      explanation: `Next time this workout comes around in ~14 days, jump by ${step} ${unit} (or the smallest clean increment on that machine) and build back toward ${repMax} total reps.`,
    }
  }

  if (beatPrevious) {
    const repsToCeiling = Math.max(1, repMax - total)
    return {
      status: 'complete',
      total,
      delta,
      complete: true,
      hitCeiling: false,
      tone: 'beat',
      verdict: 'Beat the logbook: hold weight next time',
      action: delta !== null
        ? `Added +${delta} rep${delta === 1 ? '' : 's'} over last rotation. Keep the same load next time and aim for ${total + 1}+ reps (${repsToCeiling} away from the ${repMax}-rep ceiling).`
        : `Baseline logged (${total} reps). Keep this load next rotation and aim for ${total + 1}+ reps.`,
      explanation: 'Do not rush weight jumps before reaching the top of your target rep window. Owning every rep with a controlled negative builds cleaner progression across a full Blast.',
    }
  }

  const behind = Math.abs(delta)
  return {
    status: 'complete',
    total,
    delta,
    complete: true,
    hitCeiling: false,
    tone: 'hold',
    verdict: delta === 0 ? 'Matched logbook: one more shot' : `Short by ${behind} rep${behind === 1 ? '' : 's'}: check recovery`,
    action: `Keep the same load next rotation and aim for ${prevTotal + 1} total reps. If it misses a second time in a row, rotate the exercise out.`,
    explanation: 'A single flat session usually reflects poor sleep, under-eating, or a rushed warm-up. Two consecutive misses on the same lift signal a genuine stall or a Cruise coming due.',
  }
}

export function planNutrition({ bodyweight = 190, unit = 'lb', phase = 'blast' } = {}) {
  const bw = Number(bodyweight)
  if (!Number.isFinite(bw) || bw < 40 || bw > 400) return null
  const bwLb = unit === 'kg' ? bw * 2.20462 : bw
  const bwKg = unit === 'kg' ? bw : bw / 2.20462

  const classicProteinLow = Math.round(bwLb * 1.5)
  const classicProteinHigh = Math.round(bwLb * 2.0)
  const evidenceProteinLow = Math.round(bwKg * 1.6)
  const evidenceProteinHigh = Math.round(bwKg * 2.2)

  const maintKcal = Math.round(bwLb * 15)
  const targetKcal = phase === 'blast'
    ? { low: maintKcal + 250, high: maintKcal + 450, label: 'Moderate surplus (+250 to +450 kcal/day)' }
    : { low: maintKcal - 100, high: maintKcal + 100, label: 'Maintenance calories during Cruise' }

  const cardioSessions = phase === 'blast' ? '3-4 sessions/week, 25-40 min low-intensity' : '3-4 sessions/week, 30-45 min low-intensity'

  return {
    bwLb: Math.round(bwLb),
    bwKg: Math.round(bwKg * 10) / 10,
    classicProteinLow,
    classicProteinHigh,
    evidenceProteinLow,
    evidenceProteinHigh,
    targetKcal,
    cardioSessions,
  }
}
