import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'

const files = await Promise.all([
  './page.client.js',
  './page.js',
  './layout.js',
  './support/page.js',
  './components/AppScreenshot.js',
].map(async (path) => [path, await readFile(new URL(path, import.meta.url), 'utf8')]))

const publicCopy = files.map(([, contents]) => contents).join('\n')
const homepageClientSource = [
  files.find(([path]) => path === './page.client.js')[1],
  await readFile(new URL('../public/home.css', import.meta.url), 'utf8'),
].join('\n')
const homepageServerSource = files.find(([path]) => path === './page.js')[1]
const layoutSource = files.find(([path]) => path === './layout.js')[1]
const forbiddenClaims = [
  'progress photos',
  'body metrics',
  'subscription terms',
  'Where do I see current pricing?',
  "['Today', 'Log', 'Progress', 'Library', 'More']",
  'Hit your <span className="gold-text">weekly targets.</span> Progress every lift.',
  'For iPhone lifters who have outgrown plain workout logs and spreadsheet upkeep.',
  'Frame Check',
  'Reality Check',
  'Future Frame',
  'Mass Mode',
  'SurpassWatch',
]

for (const phrase of forbiddenClaims) {
  assert.ok(!publicCopy.includes(phrase), `current public conversion surfaces must not contain stale/gated claim: ${phrase}`)
}

for (const phrase of [
  'Get stronger. Every session.',
  'The fast gym log that tells you the exact weight to beat, and why.',
  'No account required',
  'Import CSV from Hevy, Strong, FitNotes, JEFIT, or Boostcamp',
  'https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=surpass_coach&mt=8',
  '/marketing/screens/surpass-web-01-480.avif',
  '$7.99/month, $39.99/year, or $99.99',
]) {
  assert.ok(publicCopy.includes(phrase), `current public conversion surfaces should contain: ${phrase}`)
}

assert.match(homepageClientSource, /<AppScreenshot[\s\S]*index=\{1\}[\s\S]*variant="web"[\s\S]*alt=/, 'homepage should show the clean Surpass 6.0 web preview with descriptive alt text')
assert.match(publicCopy, /surpass-\$\{id\}-\$\{width\}\.webp|prefix\}-\$\{id\}-\$\{width\}\.webp/, 'app screenshots should ship responsive WebP srcsets')
assert.match(publicCopy, /prefix\}-\$\{id\}-\$\{width\}\.avif \$\{width\}w/, 'app screenshots should ship responsive AVIF srcsets')
assert.match(layoutSource, /data-app-store-placement="header"\s+data-copy-version="header_promise_v1"\s*>\s*Start free\s*<\/a>/, 'desktop header CTA should use the current free-start promise')
assert.match(layoutSource, /data-app-store-placement="header_mobile"\s+data-copy-version="header_promise_v1"\s*>\s*Start free\s*<\/a>/, 'mobile header CTA should use the same free-start promise')
assert.match(layoutSource, /className="skip-link"/, 'layout should provide an accessible skip link to main content')
assert.match(layoutSource, /id="main-content"/, 'layout main element should expose the skip-link landmark id')
assert.ok(!homepageClientSource.includes('<path d='), 'homepage markup should stay free of inline icon path soup')
assert.match(homepageClientSource, /\.conversion-dock\[aria-hidden="true"\]\s*\{\s*display:\s*none;/, 'hidden mobile conversion dock should not overlay the hero before hydration')
assert.match(homepageClientSource, /\.conversion-dock \.app-store-button > span\s*\{[^}]*color:\s*#11100c;/, 'mobile conversion button label should retain strong contrast')
assert.match(homepageClientSource, /setShowConversionDock\(!entry\.isIntersecting\)/, 'mobile conversion dock should wait until the hero CTA leaves the viewport')
assert.match(homepageClientSource, /conversion-dock-visible/, 'mobile conversion dock should have an explicit visible state')
assert.match(homepageClientSource, /aria-hidden=\{!showConversionDock\}/, 'hidden mobile conversion dock should stay out of the accessibility tree')
assert.match(homepageClientSource, /ariaLabel="Start free with Surpass on iPhone"/, 'mobile conversion CTA should expose its destination to assistive technology')
assert.match(homepageServerSource, /<link[\s\S]*rel="preload"[\s\S]*as="image"[\s\S]*type="image\/avif"[\s\S]*surpass-web-01-480\.avif 480w[\s\S]*fetchPriority="high"/, 'homepage server entry should preload the hero AVIF image')
assert.ok(!homepageClientSource.includes("'@type': 'FAQPage'"), 'homepage must not emit FAQPage structured data')
assert.match(homepageClientSource, /HOMEPAGE_HERO_EXPERIMENT = Object\.freeze/, 'homepage hero CTA should have an explicit experiment contract')
assert.match(homepageClientSource, /name: 'homepage_hero_cta'/, 'homepage hero CTA should use the predeclared experiment name')
assert.match(homepageClientSource, /storageKey: 'surpass:experiment:homepage-hero-cta:v1'/, 'homepage hero assignment should use a bounded first-party storage key')
assert.match(homepageClientSource, /heroPresentation="screen"/, 'homepage hero CTA should record the proof presentation shown to the visitor')
assert.match(homepageClientSource, /data-experiment-ready=\{experiment \? String\(experimentReady\) : undefined\}/, 'experiment CTA exposure should wait until its assignment is ready')
assert.match(homepageClientSource, /heroVariant\.label/, 'homepage hero copy should render the assigned variant')
assert.match(homepageClientSource, /heroVariant\.campaign/, 'homepage hero handoff should use the assigned campaign')

for (const [placement, campaign] of [
  ['hero', 'surpass_coach_home_hero_control'],
  ['download', 'surpass_coach_home_download'],
  ['final_cta', 'surpass_coach_home_final'],
]) {
  assert.ok(
    homepageClientSource.includes(`${placement}: '${campaign}'`),
    `homepage CTA should have its own attributed App Store campaign: ${campaign}`,
  )
}
for (const phrase of [
  "variant: 'control'",
  "variant: 'outcome_v1'",
  "campaign: 'surpass_coach_home_hero_outcome_v1'",
  'randomHomepageHeroVariant',
  'readHomepageHeroVariant',
]) {
  assert.ok(homepageClientSource.includes(phrase), `homepage hero experiment should include: ${phrase}`)
}
assert.ok(
  homepageClientSource.includes('return `${APP_STORE_URL_BASE}&ct=${campaign}&mt=8`'),
  'homepage App Store URL builder should send the selected campaign to Apple',
)
assert.equal(
  (homepageClientSource.match(/experiment="homepage_lower_cta"/g) || []).length,
  3,
  'homepage lower handoffs should share one measurable outcome variant',
)

const internalPlanningLanguage = [
  'adoption evidence',
  'adoption trust',
  'ai slop',
  'big wins',
  'evidence-bounded',
  'industry exposure',
  'massive industry impact',
  'next wins',
  'pilot conversations',
  'private feedback',
  'quote-approved',
  'turning private evaluation into public adoption evidence',
  'without turning private feedback into public evidence',
]

async function publicSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(entries.map(async entry => {
    const path = `${directory}/${entry.name}`
    if (entry.isDirectory()) return publicSourceFiles(path)
    if (entry.name.includes('.test.') || entry.name === 'posts.generated.json') return []
    return /\.(?:js|jsx|mjs|md|json|txt|xml)$/.test(entry.name) ? [path] : []
  }))
  return nested.flat()
}

const sourcePaths = (await Promise.all(['app', 'content', 'public'].map(publicSourceFiles))).flat()
const publicFacingCopy = (await Promise.all(sourcePaths.map(path => readFile(path, 'utf8')))).join('\n').toLowerCase()

for (const phrase of internalPlanningLanguage) {
  assert.ok(!publicFacingCopy.includes(phrase), `public-facing source must not expose internal planning language: ${phrase}`)
}

for (const phrase of ['iphone only', 'iphone-only', 'never seen before', 'guaranteed results']) {
  assert.ok(!publicFacingCopy.includes(phrase), `public-facing source must not use unsupported positioning: ${phrase}`)
}

assert.ok(publicCopy.includes('Adaptive & 9 auto-progression models'), 'homepage tier cards should separate Free vs Pro automation honestly')

const researchPageSource = await readFile(new URL('./research/page.js', import.meta.url), 'utf8')
const researchCssSource = await readFile(new URL('../public/research.css', import.meta.url), 'utf8')
assert.ok(!homepageClientSource.includes('Priority access to Surpass Research Lab'), 'homepage Pro tier must not paywall unshipped Research Lab study packs')
assert.ok(researchPageSource.includes('Surpass Research Lab'), 'research page should use the Surpass brand')
assert.ok(researchPageSource.includes('Inspect sample Wave 1 JSON payload'), 'research page should expose an inspectable sample Wave 1 JSON payload')
assert.ok(researchPageSource.includes('0 / 50 lifters'), 'research page should show honest pre-launch Wave 1 collection progress')
assert.ok(researchCssSource.includes('scroll-margin-top:'), 'research band anchor targets must clear the sticky header')

console.log('homepage product truth tests passed')
