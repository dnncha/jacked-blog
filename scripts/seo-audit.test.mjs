import assert from 'node:assert/strict'
import { analysePage, fetchWithRedirects, summarizeAuditStatuses } from './seo-audit.mjs'

const summary = summarizeAuditStatuses([
  { audit_status: 'audited' },
  { audit_status: 'asset' },
  { audit_status: 'blocked' },
  { audit_status: 'not_audited' },
  { audit_status: 'audited' },
  { audit_status: 'unexpected' },
])

assert.deepEqual(summary, {
  audited: 2,
  assets: 1,
  notAudited: 1,
  blocked: 1,
  other: 1,
})
assert.equal(
  summary.audited + summary.assets + summary.notAudited + summary.blocked + summary.other,
  6,
  'every discovered record must belong to exactly one status bucket',
)

const seenRequests = []
const mockFetch = async (url) => {
  seenRequests.push(url)
  if (url === 'https://jacked.coach/blog') {
    return new Response('', {
      status: 301,
      headers: { location: '/blog/' },
    })
  }
  if (url === 'https://jacked.coach/blog/') {
    return new Response(
      '<html><head><title>Blog</title><link rel="canonical" href="https://jacked.coach/blog/"></head><body><h1>Blog</h1><img src="/icon.png" alt=""><img src="/hero.png" alt="Hero"><img src="/missing.png"></body></html>',
      {
        status: 200,
        headers: { 'content-type': 'text/html; charset=utf-8' },
      },
    )
  }
  throw new Error(`unexpected fetch url: ${url}`)
}

const redirectResult = await fetchWithRedirects('https://jacked.coach/blog', mockFetch)
assert.equal(redirectResult.error, null)
assert.equal(redirectResult.status, 200)
assert.equal(redirectResult.finalUrl, 'https://jacked.coach/blog/')
assert.equal(redirectResult.chain.length, 1)
assert.equal(redirectResult.chain[0].location, 'https://jacked.coach/blog/')
assert.deepEqual(seenRequests, ['https://jacked.coach/blog', 'https://jacked.coach/blog/'])

const record = analysePage(redirectResult, new Set(['https://jacked.coach/blog']))
assert.equal(record.image_count, 3)
assert.equal(record.missing_alt_count, 1, 'decorative alt="" images must not count as missing alt text')
assert.equal(record.sitemap_inclusion, 'yes')

const decorativeOnly = analysePage({
  requested: 'https://jacked.coach/',
  finalUrl: 'https://jacked.coach/',
  status: 200,
  chain: [],
  html: '<html><head><title>Surpass</title><link rel="canonical" href="https://jacked.coach/"></head><body><h1>Surpass</h1><img src="/mark.png" alt=""></body></html>',
  headers: new Headers({ 'content-type': 'text/html' }),
  durationMs: 10,
  error: null,
}, new Set(['https://jacked.coach/']))
assert.equal(decorativeOnly.image_count, 1)
assert.equal(decorativeOnly.missing_alt_count, 0)

console.log('seo audit tests passed')
