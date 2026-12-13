import test from 'node:test'
import assert from 'node:assert/strict'
import { score } from './score.mjs'

test('only entered parts count and ties require another rep', () => {
  assert.deepEqual(score(['8','',''],'13'), { total:8, complete:false, message:'6 to beat last time' })
  assert.equal(score(['8','5',''],'13').message, '1 to beat last time')
  assert.equal(score(['8','4','1'],'13').message, 'Matched last time')
  assert.equal(score(['8','4','2'],'13').message, '+1 vs last time')
  assert.equal(score(['8','4','2'],'15').message, '1 fewer than last time')
  assert.equal(score(['8','4','2'],'').message, 'First result')
  for (const bad of ['0','-1','1.5','2e1','100']) assert.equal(score(['8','4',bad],''), null)
})
