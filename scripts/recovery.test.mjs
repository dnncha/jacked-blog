import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { calculateStrengthLevel, calculateHevyImportPreview, calculateStrongImportPreview } from '../app/tools/calculators.mjs'
import { audit } from '../app/training-audit/audit.mjs'

const input = { liftWeight: 80, reps: 1, bodyweight: 80 }
for (const exercise of ['unknown', 'incline machine', 'upright row', 'hack squat', 'toString', '']) {
  assert.ok(calculateStrengthLevel({ ...input, exercise }).error)
}
assert.equal(calculateStrengthLevel({ ...input, exercise: 'RDL' }).exercise, 'Romanian Deadlift')
assert.equal(calculateStrengthLevel({ ...input, exercise: 'incline dumbbell press' }).standards[2].ratio, 0.62)
assert.equal(calculateStrengthLevel({ ...input, exercise: 'Squat' }).estimated1RM, 80)
assert.ok(calculateStrengthLevel({ ...input, reps: 37 }).error)
assert.ok(calculateStrengthLevel({ ...input, bodyweight: 0 }).error)
for (const [platform, preview] of [['strong', calculateStrongImportPreview], ['hevy', calculateHevyImportPreview]]) {
  const csv = readFileSync('public/samples/' + platform + '-example.csv', 'utf8')
  const result = preview(csv)
  assert.deepEqual([result.workouts, result.exercises, result.sets], [2, 2, 5])
  const report = audit(csv, 'kg')
  assert.deepEqual([report.days, report.total, report.excluded], [2, 4, 1])
  assert.deepEqual(report.results.map(x => x.delta), [1, 0])
}
for (const preview of [calculateHevyImportPreview, calculateStrongImportPreview]) {
  const csv = 'start_time,exercise_title,set_index,weight_kg,reps\n2026-01-03 10:00,Bench,1,80,5\n2026-01-03 18:00,Bench,1,80,6'
  assert.equal(preview(csv).workouts, 2)
  assert.equal(preview(csv.replace('start_time','updated')).ready, false)
  assert.equal(preview(csv.replace('exercise_title','exercise_notes')).ready, false)
}
