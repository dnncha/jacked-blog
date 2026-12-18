import { isValidPlan } from './planContract.mjs'

const lifts = {
  'barbell curl': 'barbell_curl',
  'bench press': 'barbell_bench_press', squat: 'barbell_squat', deadlift: 'deadlift',
  'leg press': 'leg_press', 'overhead press': 'overhead_press', 'lat pulldown': 'lat_pulldown',
  'incline dumbbell press': 'incline_dumbbell_press', 'barbell row': 'barbell_row',
  'romanian deadlift': 'romanian_deadlift', 'lateral raise': 'lateral_raise',
  'barbell back squat': 'barbell_squat', 'barbell bench press': 'barbell_bench_press',
}
const examples = {
  squat: 'squat', hinge: 'romanian deadlift', 'horizontal press': 'bench press',
  'vertical press': 'overhead press', 'row / pull': 'barbell row', isolation: 'lateral raise',
}

export function calculatorWorkout(type, v, result) {
  if (result.error) return null
  const timer = type === 'rest-time'
  const name = timer ? examples[v.movementType] : (type === 'strength-level' ? result.exercise : v.exercise)?.trim().toLowerCase()
  const i = lifts[name]
  if (typeof i !== 'string') return null
  let t, n = name, a, b, r = 2, rest = 120
  const load = weight => weight + ' ' + v.units
  if (timer) {
    rest = result.seconds
    t = name + ' · ' + rest + 's rest'
    a = Number(v.reps)
    r = Number(v.rir)
  } else if (type === 'warmup') {
    t = name + ' · ' + load(result.working.weight) + ' × ' + result.working.reps
    n = 'Warm-up ' + v.units + ' · ' + result.sets.map(s => s.weight + '×' + s.reps).join(', ')
    a = result.working.reps
  } else if (type === 'overload-plan') {
    t = name + ' · ' + v.units + ' · ' + result.weeks.slice(0, 4).map(w => w.weight + '×' + w.reps).join(' → ')
    n = 'Repeat weekly · targets in order'
    a = Number(v.minReps)
    b = Number(v.maxReps)
  } else if (type === 'strength-level') {
    t = name + ' · ' + load(v.liftWeight) + ' × ' + v.reps
    n = 'Estimated max ' + load(result.estimated1RM) + ' · ' + result.nextLevel + ' ' + load(result.nextLevelTarget)
    a = Number(v.reps)
    r = Number(v.rir)
  } else if (type === 'next-set') {
    t = name + ' · ' + load(result.targetWeight)
    ;[a, b] = result.targetRepText.split('-').map(Number)
    r = result.targetRir
  } else if (type === 'rir' || type === 'one-rm') {
    const target = result.usefulTarget || { weight: result.targetWeight, reps: result.targetReps, rir: result.targetRir }
    t = name + ' · ' + load(target.weight)
    a = target.reps
    r = target.rir
  } else return null
  const sets = timer ? 3 : 1
  const p = [{ i, s: sets, a, b: b ?? a, r, t: rest }]
  const x = [name + ' · ' + sets + ' × ' + (b && b !== a ? a + '–' + b : a) + ' · ' + r + ' RIR · ' + rest + 's rest']
  const plan = { v: 1, t, d: [{ n, c: 1, s: sets, x, p }] }
  return isValidPlan(plan) ? plan : null
}

export async function encodeWorkout(plan, campaign) {
  if (!isValidPlan(plan)) throw new Error('Invalid workout')
  const bytes = new TextEncoder().encode(JSON.stringify({ ...plan, i: crypto.randomUUID() }))
  const p = btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
  const c = Array.from(digest.slice(0, 8), b => b.toString(16).padStart(2, '0')).join('')
  return new URLSearchParams({ p, c, ct: campaign }).toString()
}
