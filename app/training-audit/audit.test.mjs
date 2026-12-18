import { cardStats } from './card.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import { audit, example, demoLog } from './audit.mjs'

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

test('card uses rolling weeks ending on the last lift and excludes personal fields', () => {
  const data = ['Date,Exercise Name,Weight,Weight Unit,Reps',
    ...[0,6,7,83,84].map(days => new Date(Date.UTC(2026,3,1-days)).toISOString().slice(0,10) + ',Private lift,1234,lb,' + (days ? 5 : 6))
  ].join('\n')
  assert.deepEqual(cardStats(audit(data)), {
    weeks:[1,0,0,0,0,0,0,0,0,0,1,2],days:4,total:4,gains:1,comparable:1,sample:false
  })
  assert.equal(cardStats({...audit(example),sample:true}).sample,true)
})

test('creator example demonstrates both filters over twelve weeks', () => {
  const report = audit(demoLog())
  assert.equal(report.days,35)
  assert.ok(report.weeks.every(n => n > 0))
  assert.equal(report.weeks.reduce((sum,n) => sum+n,0), report.total)
  assert.ok(report.results.some(lift => lift.delta > 0))
  assert.ok(report.results.some(lift => lift.name === 'Bench press' && lift.repeated && lift.load === 80 && lift.count === 8))
})

import { coverage, nextChecks, checklist } from './review.mjs'

test('extra sets count lighter back-offs and exclude prior units and warmups', () => {
  const report = audit(['Date,Exercise Name,Weight,Weight Unit,Reps,Set Type',
    '2026-01-03,Bench Press (Barbell),65,kg,10,normal',
    '2026-01-03,Bench Press (Barbell),80,kg,8,normal',
    '2026-01-03,Bench Press (Barbell),70,kg,8,normal',
    '2026-01-02,Bench Press (Barbell),80,kg,9,normal',
    '2026-01-02,Bench Press (Barbell),60,kg,9,warmup',
    '2026-01-02,Bench Press (Barbell),80,lb,10,normal',
    '2026-01-02,Private,60,kg,10,normal'].join('\n'))
  const lift = report.results[0]
  assert.deepEqual([lift.daySets,lift.previous.daySets,lift.moreWork,lift.delta],[3,1,true,-1])
  assert.deepEqual(coverage(report.results,new Map([['barbell bench press',['chest']]])),{matched:5,groups:[['chest',5]]})
  assert.match(nextChecks(report)[0].action,/3 sets instead of 1/)
  assert.match(checklist(report),/80 kg × 8/)
})
test('notes stay recent, cap at three and never claim a first result improved', () => {
  const demo = nextChecks(audit(demoLog()))
  assert.ok(demo.length >= 2 && demo.length <= 3)
  assert.equal(new Set(demo.map(item => item.action)).size,demo.length)
  assert.equal(demo.filter(item => item.action.includes('extra work')).length,1)
  const report = audit(example + '\n2026-02-02,New,10,kg,5')
  assert.equal(nextChecks(report).length,1)
  assert.match(checklist(report),/baseline/)
  assert.doesNotMatch(checklist(report),/Bench press/)
})
