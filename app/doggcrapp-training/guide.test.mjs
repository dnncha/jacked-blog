import assert from 'node:assert/strict'
import test from 'node:test'
import {
  EXTREME_STRETCHES,
  SLOT_LIBRARY,
  SPLITS,
  evaluateLogbook,
  formatRotationCsv,
  formatRotationText,
  getDefaultSelections,
  planNutrition,
} from './dcData.mjs'

test('evaluateLogbook recommends weight jump when beating logbook at ceiling', () => {
  const result = evaluateLogbook({
    parts: ['9', '4', '2'],
    lastTotal: '13',
    lastWeight: '225',
    unit: 'lb',
    repMin: 11,
    repMax: 15,
    consecutiveMisses: 1,
  })
  assert.equal(result.status, 'complete')
  assert.equal(result.total, 15)
  assert.equal(result.delta, 2)
  assert.equal(result.hitCeiling, true)
  assert.equal(result.tone, 'advance')
  assert.equal(result.nextWeight, 230)
})

test('evaluateLogbook holds load when beating logbook below ceiling', () => {
  const result = evaluateLogbook({
    parts: ['8', '4', '2'],
    lastTotal: '12',
    lastWeight: '100',
    unit: 'kg',
    repMin: 11,
    repMax: 15,
    consecutiveMisses: 1,
  })
  assert.equal(result.status, 'complete')
  assert.equal(result.total, 14)
  assert.equal(result.delta, 2)
  assert.equal(result.hitCeiling, false)
  assert.equal(result.tone, 'beat')
})

test('evaluateLogbook triggers exercise swap after two consecutive misses', () => {
  const result = evaluateLogbook({
    parts: ['7', '3', '2'],
    lastTotal: '13',
    lastWeight: '230',
    unit: 'lb',
    repMin: 11,
    repMax: 15,
    consecutiveMisses: 2,
  })
  assert.equal(result.status, 'complete')
  assert.equal(result.total, 12)
  assert.equal(result.delta, -1)
  assert.equal(result.tone, 'swap')
})

test('evaluateLogbook rejects invalid inputs cleanly', () => {
  const badPart = evaluateLogbook({ parts: ['0', '4', '2'] })
  assert.equal(badPart.status, 'invalid')
  const partial = evaluateLogbook({ parts: ['8', '4', ''], lastTotal: '13' })
  assert.equal(partial.status, 'partial')
  assert.equal(partial.total, 12)
})

test('default 2-way and 3-way splits cover all 10 slots with 3 exercises each', () => {
  for (const key of ['twoWay', 'threeWay']) {
    const split = SPLITS[key]
    const selections = getDefaultSelections(key)
    const slots = split.workouts.flatMap((w) => w.slots)
    assert.equal(slots.length, 10)
    for (const slot of slots) {
      assert.equal(selections[slot].length, 3)
      assert.ok(SLOT_LIBRARY[slot].options.length >= 5)
    }
    const text = formatRotationText(key, selections)
    assert.match(text, /ROTATION 1/)
    assert.match(text, /ROTATION 3/)
    assert.match(text, /jacked\.coach\/doggcrapp-training\//)

    const csv = formatRotationCsv(key, selections)
    const lines = csv.trim().split('\n')
    assert.equal(lines[0].startsWith('Blast Cycle,Session,Workout,Order,Muscle Slot,Exercise'), true)
    assert.equal(lines.length, 1 + 4 * 3 * 10)
  }
})

test('planNutrition returns bounded classic and evidence ranges', () => {
  const plan = planNutrition({ bodyweight: 200, unit: 'lb', phase: 'blast' })
  assert.equal(plan.classicProteinLow, 300)
  assert.equal(plan.classicProteinHigh, 400)
  assert.ok(plan.evidenceProteinLow < plan.classicProteinLow)
  assert.ok(plan.evidenceProteinHigh <= 210)
  assert.equal(planNutrition({ bodyweight: 10, unit: 'lb' }), null)
})

test('extreme stretches cover all 8 body parts with safety guidance', () => {
  assert.equal(EXTREME_STRETCHES.length, 8)
  for (const item of EXTREME_STRETCHES) {
    assert.ok(item.setup.length > 40)
    assert.ok(item.stopIf.length > 30)
    assert.ok(item.science.length > 30)
  }
})
