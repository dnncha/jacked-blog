import test from 'node:test'
import assert from 'node:assert/strict'
import { audit, example } from './audit.mjs'

test('compares dated top sets at the same load, including three identical days', () => {
  const result = audit(example + '\n2026-01-19,Bench press,80,kg,5\n2024-01-01,Curl,15,kg,5')
  assert.deepEqual([result.days,result.total,result.excluded], [3,7,1])
  assert.deepEqual(result.results.map(r => [r.delta,r.repeated]), [[0,true],[2,false],[null,false]])
})
test('handles Hevy, quoted fields, decimal commas, warmups and reversed dates', () => {
  const data = '\ufeff"start_time";exercise_title;weight_lbs;reps;set_type\r\n"6 Jan 2026, 21:06";"Row; cable";52,5;12;normal\n4 Jan 2026;"Row; cable";52,5;9;normal\n4 Jan 2026;"Row; cable";100;5;warmup'
  const [r] = audit(data).results
  assert.deepEqual([r.label,r.load,r.delta], ['lb',52.5,3])
})
test('requires missing units and never combines lb and kg or different loads', () => {
  const data = 'Date,Exercise Name,Weight,Reps\n2026-01-01,Squat,100,5'
  assert.equal(audit(data).needsUnit,true)
  assert.equal(audit(data,'lb').results[0].label,'lb')
  assert.equal(audit(example+'\n2026-01-20,Bench press,80,lb,10\n2026-01-21,Bench press,85,kg,6').results[0].delta,null)
  assert.throws(() => audit('bad'))
  assert.throws(() => audit(data.replace('01-01','02-31')))
  assert.throws(() => audit(data+'"'))
})
