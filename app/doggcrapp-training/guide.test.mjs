import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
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

test('guide source meets anti-slop, brand, SEO, and design-engineering contracts', async () => {
  const files = ['page.js', 'dcData.mjs', 'ChapterRail.js', 'RotationBuilder.js', 'RestPauseLab.js', 'StretchGuide.js', 'NutritionCompare.js']
  const bannedCopy = [/\bdelve\b/i, /\bunlock\b/i, /\bgame-changer\b/i, /\btestament\b/i, /\btapestry\b/i, /\btimeless\b/i, /\blandmark\b/i, /\bremarkably\b/i, /\bthat said\b/i, /\bpillars\b/i]
  for (const name of files) {
    const content = await readFile(new URL(`./${name}`, import.meta.url), 'utf8')
    assert.ok(!content.includes('—'), `${name} must not contain em dashes`)
    assert.ok(!content.includes('–'), `${name} must not contain en dashes`)
    assert.ok(!content.includes('-&gt;'), `${name} must not render ASCII arrows`)
    const withoutDomain = content.replace(/jacked\.coach/gi, '')
    assert.ok(!/\bjacked\b/i.test(withoutDomain), `${name} must not expose stale Jacked brand text`)
    for (const pattern of bannedCopy) {
      assert.ok(!pattern.test(content), `${name} must not contain slop phrase ${pattern}`)
    }
  }

  const page = await readFile(new URL('./page.js', import.meta.url), 'utf8')
  assert.ok(!/<main\b/i.test(page), 'page must not render a nested main element')
  assert.ok(!/style=\{\{/.test(page), 'page must use stylesheet classes rather than inline style props')
  assert.ok(!page.includes("'@type': 'FAQPage'"), 'page must not emit FAQPage schema')
  assert.ok(!page.includes("'@type': 'HowTo'"), 'page must not emit HowTo schema')
  assert.ok(page.includes("'@type': 'Article'"), 'page must emit Article structured data')
  assert.ok(page.includes('/doggcrapp-training/social.png'), 'page must use dedicated OG social image')
  assert.ok(page.includes('https://jacked.coach/doggcrapp-training/'), 'page must declare canonical URL')
  assert.ok(page.includes('id="dc-training-results"'), 'page must include Doggcrapp training results section')
  assert.ok(page.includes('id="faq"'), 'page must include FAQ section for PAA queries')
  const descMatch = page.match(/const PAGE_DESCRIPTION =\s*\n?\s*'([^']+)'/)
  assert.ok(descMatch && descMatch[1].length <= 160, 'meta description must fit within 160 chars without SERP truncation')
  assert.ok(page.includes('pubmed.ncbi.nlm.nih.gov/28617715/'), 'page must cite Prestes 2019 rest-pause trial')
  assert.ok(page.includes('pubmed.ncbi.nlm.nih.gov/38970765/'), 'page must cite Robinson 2024 failure meta-regression')
  assert.ok(page.includes('pubmed.ncbi.nlm.nih.gov/41343037/'), 'page must cite Pelland 2026 volume meta-regression')

  const logbookPage = await readFile(new URL('../doggcrapp-logbook/page.js', import.meta.url), 'utf8')
  assert.ok(logbookPage.includes("'@type': 'WebApplication'"), 'logbook spoke must emit WebApplication JSON-LD')
  assert.ok(logbookPage.includes('/doggcrapp-training/'), 'logbook spoke must link back to Doggcrapp pillar')

  const css = await readFile(new URL('./guide.module.css', import.meta.url), 'utf8')
  assert.ok(!/outline:\s*none/i.test(css), 'stylesheet must not remove focus outlines')
  assert.ok(!/transition:\s*all\b/i.test(css), 'stylesheet must transition specific properties only')
  assert.ok(css.includes('@media (hover: hover) and (pointer: fine)'), 'hover states must be gated behind fine pointer media query')
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'), 'stylesheet must respect reduced motion')
  assert.ok(css.includes('transform: scale(0.97)'), 'interactive controls must have tactile press scale')
  assert.ok(css.includes('font-variant-numeric: tabular-nums'), 'numeric outputs must lock width with tabular-nums')

  const outsideHoverGuard = css.split('@media (hover: hover) and (pointer: fine)')[0]
  assert.ok(!/:hover\b/.test(outsideHoverGuard), 'all :hover rules must live inside the hover media query')
})
