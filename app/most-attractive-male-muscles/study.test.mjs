import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import {
  CHAPTERS,
  computeRandomEffectsMeta,
  DURKEE_MUSCLES,
  evaluateProportions,
  EYE_TRACKING_ROIS,
  FREDERICK_CURVE,
  LIDBORG_TRAITS,
  RANKED_MUSCLES,
  REFERENCES,
  scoreCompositeMuscle,
  STUDY_METADATA,
} from './studyData.mjs'

test('DerSimonian-Laird random-effects meta-analysis computes exact pooled estimate', () => {
  const meta = computeRandomEffectsMeta()
  assert.equal(meta.k, 5)
  assert.equal(meta.totalN, 528)
  assert.ok(meta.pooledR > 0.74 && meta.pooledR < 0.77, `unexpected pooled r: ${meta.pooledR}`)
  assert.ok(meta.pooledLow > 0.55 && meta.pooledHigh < 0.88)
  assert.ok(meta.pooledR2Pct > 55 && meta.pooledR2Pct < 59)
  assert.ok(meta.i2Pct > 85 && meta.i2Pct < 95)
  const weightSum = meta.studies.reduce((acc, s) => acc + s.weightPct, 0)
  assert.ok(Math.abs(weightSum - 100) < 0.5, `weights should sum to ~100, got ${weightSum}`)
})

test('Durkee et al. 2019 dataset covers all 14 muscle groups with intact primary values', () => {
  assert.equal(DURKEE_MUSCLES.length, 14)
  assert.equal(RANKED_MUSCLES.length, 14)
  const obliques = DURKEE_MUSCLES.find((m) => m.id === 'obliques')
  const glutes = DURKEE_MUSCLES.find((m) => m.id === 'glutes')
  const traps = DURKEE_MUSCLES.find((m) => m.id === 'traps')
  assert.equal(obliques.womenMean, 4.88)
  assert.equal(glutes.womenMean, 4.87)
  assert.equal(traps.womenMean, 3.04)
  for (const muscle of DURKEE_MUSCLES) {
    assert.ok(muscle.menMean > muscle.womenMean, `${muscle.id} men mean should exceed women mean`)
    assert.ok(muscle.cohenD < 0, `${muscle.id} Cohen d should be negative`)
    const score = scoreCompositeMuscle(muscle)
    assert.ok(score >= 0 && score <= 100)
  }
  assert.equal(RANKED_MUSCLES[RANKED_MUSCLES.length - 1].id, 'traps')
})

test('Eye-tracking, Frederick curve, and Lidborg traits satisfy published totals', () => {
  const totalFixations = EYE_TRACKING_ROIS.reduce((acc, row) => acc + row.firstFixations, 0)
  assert.equal(totalFixations, 898)
  assert.equal(FREDERICK_CURVE.length, 6)
  const peak = [...FREDERICK_CURVE].sort((a, b) => b.desirability - a.desirability)[0]
  assert.equal(peak.build, 'Built')
  assert.equal(peak.desirability, 6.97)
  assert.equal(LIDBORG_TRAITS[0].matingR, 0.133)
  assert.equal(LIDBORG_TRAITS[0].reproR, 0.143)
  assert.equal(REFERENCES.length, 19)
})

test('Proportion calculator identifies waist cut vs frame building bottlenecks accurately', () => {
  const highBf = evaluateProportions({
    shouldersCm: 124,
    chestCm: 104,
    waistCm: 96,
    hipsCm: 102,
    bodyFatPct: 24,
  })
  assert.ok(highBf.wcr > 0.9)
  assert.match(highBf.primaryLever, /Cut body fat/i)

  const leanNarrow = evaluateProportions({
    shouldersCm: 112,
    chestCm: 95,
    waistCm: 78,
    hipsCm: 92,
    bodyFatPct: 14,
  })
  assert.match(leanNarrow.primaryLever, /lateral delts/i)

  const sweetSpot = evaluateProportions({
    shouldersCm: 128,
    chestCm: 108,
    waistCm: 80,
    hipsCm: 94,
    bodyFatPct: 14,
  })
  assert.ok(sweetSpot.wcr <= 0.77)
  assert.ok(sweetSpot.swr >= 1.56)
  assert.match(sweetSpot.primaryLever, /sweet spot/i)
})

test('Study page passes SEO, schema, chapter anchor, and brand cleanliness checks', async () => {
  const pageSource = await readFile(new URL('./page.js', import.meta.url), 'utf8')
  const dataSource = await readFile(new URL('./studyData.mjs', import.meta.url), 'utf8')
  const jsonDataset = await readFile(new URL('../../public/most-attractive-male-muscles-data.json', import.meta.url), 'utf8')
  const csvDataset = await readFile(new URL('../../public/most-attractive-male-muscles-data.csv', import.meta.url), 'utf8')
  const prioritySource = await readFile(new URL('../components/PriorityLanding.js', import.meta.url), 'utf8')
  const musclePageSource = await readFile(new URL('../muscles/[slug]/page.js', import.meta.url), 'utf8')
  const researchFeed = await readFile(new URL('../research/feed.xml/route.js', import.meta.url), 'utf8')
  const spokeSource = await readFile(new URL('../../content/blog/male-v-taper-waist-to-chest-ratio-science.md', import.meta.url), 'utf8')

  const plates = [
    'hero-vtaper-anatomy.webp',
    'eyetracking-gaze-plate.webp',
    'physique-spectrum-triptych.webp',
    'vtaper-geometry-blueprint.webp',
  ]
  for (const plate of plates) {
    const buf = await readFile(new URL(`../../public/images/attractiveness-study/${plate}`, import.meta.url))
    assert.ok(buf.byteLength > 10000, `missing or empty visual plate ${plate}`)
    assert.ok(pageSource.includes(`/images/attractiveness-study/${plate}`), `page missing plate ${plate}`)
  }
  assert.ok(spokeSource.includes('/images/attractiveness-study/vtaper-geometry-blueprint.webp'))

  assert.match(pageSource, /'@type': 'ScholarlyArticle'/)
  assert.match(pageSource, /'@type': 'ItemList'/)
  assert.match(pageSource, /'@type': 'Dataset'/)
  assert.match(pageSource, /'@type': 'WebApplication'/)
  assert.match(pageSource, /'@type': 'BreadcrumbList'/)
  assert.match(pageSource, /id="direct-answer-summary"/)
  assert.ok(!pageSource.includes('| Surpass'), 'page title must not duplicate layout template suffix')
  assert.ok(STUDY_METADATA.url.endsWith('/most-attractive-male-muscles/'))
  assert.ok(JSON.parse(jsonDataset).rankedMuscles.length === 14)
  assert.ok(csvDataset.trim().split('\n').length === 15)
  assert.ok(prioritySource.includes('/most-attractive-male-muscles'))
  assert.ok(musclePageSource.includes('/most-attractive-male-muscles/'))
  assert.ok(researchFeed.includes('/most-attractive-male-muscles/'))

  for (const chapter of CHAPTERS) {
    assert.ok(pageSource.includes(`id="${chapter.id}"`), `missing section anchor ${chapter.id}`)
  }

  const withoutUrls = `${pageSource}\n${dataSource}`.replace(/https?:\/\/[^\s'"`)]+/g, '')
  assert.ok(!/\bjacked\b/i.test(withoutUrls), 'visible study copy must not contain stale brand word')
  assert.ok(!/[—–]/.test(withoutUrls), 'study prose should avoid typographic em/en dashes')
})
