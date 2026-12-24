import { workouts } from '../hammer-strength-high-row-vs-low-row/rows.mjs'
import assert from 'node:assert/strict'
import { exercises, musclePages, exerciseById } from '../library/libraryData.mjs'
import { starter } from '../library/starter.mjs'
import { tools } from '../tools/toolData.mjs'
import { calculateNextSet, calculateRirTarget, calculateOneRepMax, calculateWarmups, calculateStrengthLevel, planProgressiveOverload, calculateRestTime } from '../tools/calculators.mjs'
import { calculatorWorkout, encodeWorkout } from './workout.mjs'
import { decodePlanPayload } from './planContract.mjs'

async function verify(plan, campaign) {
  assert.ok(plan, campaign)
  const query = await encodeWorkout(plan, campaign)
  const decoded = await decodePlanPayload({ query, href: 'https://jacked.coach/workout/#' + query })
  assert.deepEqual(decoded.d, plan.d)
  assert.ok(decoded.i)
  const day = decoded.d[0]
  assert.equal(day.c, day.p.length)
  assert.equal(day.s, day.p.reduce((sum, p) => sum + p.s, 0))
  assert.equal(new Set(day.p.map(p => p.i)).size, day.p.length)
  for (const p of day.p) assert.ok(exerciseById[p.i], p.i)
}
assert.equal(workouts.length, 5)
assert.equal(new Set(workouts.map(row => row.campaign)).size, workouts.length)
for (const { id, plan, campaign, store } of workouts) {
  await verify(plan, campaign)
  const day = plan.d[0]
  assert.equal(day.p[0].i, id)
  assert.equal(day.s, 6)
  assert.equal(new URL(store).searchParams.get('ct'), campaign)
  const equipment = day.p.flatMap(p => exerciseById[p.i].equipment)
  if (id === 'cable_row') assert.ok(equipment.every(item => item === 'cable'))
  if (id === 'dumbbell_row') assert.ok(equipment.every(item => ['dumbbell', 'bench'].includes(item)))
}
for (const e of exercises) {
  const plan = starter(e.primary[0], e)
  assert.ok(plan.d[0].p.some(p => p.i === e.id))
  await verify(plan, e.id)
}
for (const page of musclePages) await verify(starter(page.key), page.key)
const calculators = {
  'next-set': calculateNextSet, rir: calculateRirTarget, 'one-rm': calculateOneRepMax,
  warmup: calculateWarmups, 'strength-level': calculateStrengthLevel,
  'overload-plan': planProgressiveOverload, 'rest-time': calculateRestTime,
}
for (const tool of tools) {
  assert.ok(tool.campaign.length <= 30)
  const compute = calculators[tool.type]
  if (!compute) continue
  const result = compute(tool.defaults)
  const plan = calculatorWorkout(tool.type, tool.defaults, result)
  await verify(plan, tool.slug)
  if (tool.type === 'rest-time') assert.equal(plan.d[0].p[0].t, result.seconds)
  if (tool.type === 'warmup') assert.ok(plan.d[0].n.includes(result.sets[0].weight + '×'))
  if (tool.type === 'strength-level') assert.ok(plan.d[0].n.includes(String(result.nextLevelTarget)))
}
assert.equal(calculatorWorkout('next-set', { exercise: 'private gym notes' }, {}), null)
