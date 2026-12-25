import assert from 'node:assert/strict'
import { flightRowProblems } from './flight-rows.mjs'

const text = 'hello'
const length = Buffer.byteLength(text, 'utf8').toString(16)
const valid = `1:T${length},${text}2:["$","div",null,{"children":"$L1"}]\n`
assert.deepEqual(flightRowProblems(valid), [])

const overflow = `${text} TRUE`
const swallowed = `0:["$","html",null,{"children":"$L6"}]\nc:T${length},${overflow}6:["$","script",null,{}]\n`
const swallowedProblems = flightRowProblems(swallowed)
assert.ok(
  swallowedProblems.some((problem) => problem.includes('swallowed the following row')),
  'a short text row must fail when its declared length runs into the next row',
)
assert.ok(
  swallowedProblems.some((problem) => problem.includes('$L6')),
  'a reference to a swallowed row must be reported as undefined',
)

console.log('flight row tests passed')
