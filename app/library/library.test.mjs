import assert from 'node:assert/strict'
import { webcrypto } from 'node:crypto'
import catalog from '../../data/library/exercise-catalog.json' with { type: 'json' }
import { decodePlanPayload, MAX_PAYLOAD_BYTES } from '../plan/planContract.mjs'
import {
  alternativesFor,
  exerciseById,
  exercises,
  formatIncrement,
  formatRirPhrase,
  muscleGroups,
  musclePages,
  programs,
} from './libraryData.mjs'
import { BACK_PARTS, FRONT_PARTS, MUSCLE_TO_ANATOMY } from './muscleAnatomyPaths.mjs'

const catalogIds = new Set(catalog.map((entry) => entry.id))

// Every exercise page has a complete guide, so no page ships thin.
for (const exercise of exercises) {
  const guide = exercise.guide
  assert.ok(guide, `missing guide for ${exercise.id}`)
  assert.ok(guide.summary && guide.musclesNote && guide.progression, `incomplete guide text for ${exercise.id}`)
  assert.ok(guide.setup.length >= 3 && guide.execution.length >= 3, `too few steps for ${exercise.id}`)
  assert.equal(guide.mistakes.length, 3, `mistakes for ${exercise.id}`)
  assert.equal(guide.faq.length, 2, `faq for ${exercise.id}`)
  assert.match(exercise.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/)
}

// Slugs are unique.
assert.equal(new Set(exercises.map((exercise) => exercise.slug)).size, exercises.length)

// Every exercise is reachable from the /exercises index: grouped under its first
// primary muscle's hub, or in the "Other" section when that muscle has no hub.
const indexSource = (await import('node:fs')).readFileSync(new URL('../exercises/page.js', import.meta.url), 'utf8')
assert.match(indexSource, /const unlisted = exercises\.filter\(\(exercise\) => !hubKeys\.has\(exercise\.primary\[0\]\)\)/)
assert.ok(musclePages.every((page) => page.primary.length >= 2), 'hub pages need at least two exercises')

// Alternatives always share a primary muscle.
for (const exercise of exercises) {
  for (const alternative of alternativesFor(exercise)) {
    assert.ok(alternative.primary.some((muscle) => exercise.primary.includes(muscle)), `${alternative.id} is not a fair swap for ${exercise.id}`)
  }
}

// Program links must import cleanly in the app: catalog-only ids, within bounds,
// and accepted by the same decoder the /plan page uses.
for (const program of programs) {
  assert.ok(program.days.length <= 6)
  for (const day of program.days) {
    assert.ok(day.exercises.length <= 12)
    for (const item of day.exercises) {
      assert.ok(catalogIds.has(item.exerciseId), `${program.id} uses ${item.exerciseId}, which the app catalog lacks`)
      assert.ok(exerciseById[item.exerciseId], `${program.id} links to hidden exercise ${item.exerciseId}`)
    }
  }
  assert.ok(program.payloadBytes <= MAX_PAYLOAD_BYTES, `${program.id} payload is ${program.payloadBytes} bytes`)

  const shareUrl = new URL(program.shareLink)
  assert.equal(shareUrl.origin + shareUrl.pathname, 'https://jacked.coach/plan/')
  const plan = await decodePlanPayload({ query: shareUrl.searchParams, href: program.shareLink, subtle: webcrypto.subtle })
  assert.equal(plan.t, program.name)
  assert.equal(plan.d.length, program.days.length)
  assert.ok(plan.d.every((day) => day.p.length === day.c && day.p.length > 0), `${program.id} is not importable`)
  assert.match(plan.i, /^[0-9A-F]{8}-[0-9A-F]{4}-4[0-9A-F]{3}-[89AB][0-9A-F]{3}-[0-9A-F]{12}$/)

  const appUrl = new URL(program.appLink)
  assert.equal(appUrl.protocol, 'jacked:')
  assert.equal(appUrl.host, 'plan')
  assert.equal(appUrl.search, shareUrl.search)
}

// Program copy makes claims about its own numbers; keep them true.
const byKey = Object.fromEntries(programs.map((program) => [program.key, program]))
const lateralSets = byKey.physiquePlan.days
  .flatMap((day) => day.exercises)
  .filter((item) => ['lateral_raise', 'cable_lateral_raise', 'machine_lateral_raise'].includes(item.exerciseId))
  .reduce((total, item) => total + item.sets, 0)
assert.equal(lateralSets, 11, 'physique plan copy says 11 weekly lateral raise sets')
const broSessionSets = byKey.broSplit.days.map((day) => day.exercises.reduce((total, item) => total + item.sets, 0))
assert.deepEqual([Math.min(...broSessionSets), Math.max(...broSessionSets)], [17, 22], 'bro split copy says 17 to 22 sets per session')

console.log(`library: ${exercises.length} exercises, ${musclePages.length} muscle pages, ${programs.length} programs OK`)

// Every muscle group maps to real anatomical front/back SVG paths.
const frontSlugs = new Set(FRONT_PARTS.map((part) => part.slug))
const backSlugs = new Set(BACK_PARTS.map((part) => part.slug))
for (const key of Object.keys(muscleGroups)) {
  const mapped = MUSCLE_TO_ANATOMY[key]
  assert.ok(mapped, `missing anatomy mapping for ${key}`)
  assert.ok(mapped.front.length + mapped.back.length > 0, `empty anatomy mapping for ${key}`)
  for (const slug of mapped.front) {
    assert.ok(frontSlugs.has(slug), `unknown front anatomy slug ${slug} for ${key}`)
    assert.ok(FRONT_PARTS.find((part) => part.slug === slug)?.paths?.length > 0, `no paths for front ${slug}`)
  }
  for (const slug of mapped.back) {
    assert.ok(backSlugs.has(slug), `unknown back anatomy slug ${slug} for ${key}`)
    assert.ok(BACK_PARTS.find((part) => part.slug === slug)?.paths?.length > 0, `no paths for back ${slug}`)
  }
}

// Formatting helpers avoid singular/plural grammar bugs and clarify weight steps.
assert.equal(formatRirPhrase(1), '1 rep in reserve')
assert.equal(formatRirPhrase(1.5), '1.5 reps in reserve')
assert.equal(formatRirPhrase(2), '2 reps in reserve')
assert.equal(formatIncrement({ increment: 0 }), 'Add reps, then difficulty')
assert.equal(formatIncrement({ increment: 5, incrementType: 'machineSteps' }), '+5 kg / one stack step')
assert.equal(formatIncrement({ increment: 2.5, incrementType: 'fixedKg' }), '+2.5 kg (5 lb) jumps')

// Progression prose must never contradict the catalog's starting rep range.
for (const exercise of exercises) {
  const matches = [...exercise.guide.progression.matchAll(/(\d+)[–-](\d+)\s+reps\b/g)]
  for (const match of matches) {
    const low = Number(match[1])
    const high = Number(match[2])
    assert.deepEqual(
      [low, high],
      [exercise.repMin, exercise.repMax],
      `${exercise.id} progression range ${low}-${high} contradicts catalog ${exercise.repMin}-${exercise.repMax}`,
    )
  }
}
