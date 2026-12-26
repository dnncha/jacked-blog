import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { flightRowProblems } from './flight-rows.mjs'

const exportDirectory = path.resolve(
  process.argv[2] || process.env.JACKED_STATIC_EXPORT_DIR || 'out',
)
const flightPushPrefix = 'self.__next_f.push([1,'
const nextAssetPattern = /\/_next\/static\/[^"'\s<>]+/g

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      files.push(...await walk(absolutePath))
    } else {
      files.push(absolutePath)
    }
  }

  return files
}

function relativePath(absolutePath) {
  return path.relative(exportDirectory, absolutePath).split(path.sep).join('/')
}

function isNotFoundDocument(filePath) {
  return filePath === '404.html'
    || filePath === '404/index.html'
    || filePath === '_not-found/index.html'
}

function flightPayloads(html, filePath) {
  const payloads = []
  let cursor = 0

  while (true) {
    const start = html.indexOf(flightPushPrefix, cursor)
    if (start < 0) break

    const scriptEnd = html.indexOf('</script>', start)
    if (scriptEnd < 0) {
      throw new Error(`${filePath}: unterminated React Flight script`)
    }

    const body = html.slice(start + flightPushPrefix.length, scriptEnd)
    const close = body.lastIndexOf('])')
    if (close < 0) {
      throw new Error(`${filePath}: malformed React Flight script`)
    }

    try {
      payloads.push(JSON.parse(body.slice(0, close)))
    } catch (error) {
      throw new Error(`${filePath}: invalid React Flight JSON (${error.message})`)
    }

    cursor = scriptEnd + '</script>'.length
  }

  return payloads.join('')
}

function nextAssetReferences(content) {
  return new Set([...content.matchAll(nextAssetPattern)].map(([reference]) => reference))
}

const absoluteFiles = await walk(exportDirectory).catch((error) => {
  if (error.code === 'ENOENT') {
    throw new Error(`Static export directory does not exist: ${exportDirectory}`)
  }
  throw error
})
const files = new Set(absoluteFiles.map(relativePath))
const failures = []
if (!files.has('.well-known/apple-app-site-association')) {
  failures.push('missing .well-known/apple-app-site-association in static export')
} else {
  try {
    const aasa = JSON.parse(await readFile(path.join(exportDirectory, '.well-known', 'apple-app-site-association'), 'utf8'))
    if (!aasa?.applinks?.details?.[0]?.appIDs?.includes('952M2MVR9R.com.jacked.app')) {
      failures.push('.well-known/apple-app-site-association missing expected Surpass appID')
    }
  } catch (error) {
    failures.push(`.well-known/apple-app-site-association invalid JSON: ${error.message}`)
  }
}
const sitemap = await readFile(path.join(exportDirectory, 'sitemap.xml'), 'utf8')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
if (!urls.length || new Set(urls).size !== urls.length) failures.push('Expected a nonempty sitemap with unique URLs')
for (const url of urls) {
  const { origin, pathname } = new URL(url)
  const file = pathname.slice(1) + 'index.html'
  if (origin !== 'https://jacked.coach' || !files.has(file)) {
    failures.push(`${url}: missing local sitemap destination`)
    continue
  }
  const html = await readFile(path.join(exportDirectory, file), 'utf8')
  if (!html.includes(`rel="canonical" href="${url}"`) || /<meta name="(?:robots|googlebot)" content="[^"]*noindex/i.test(html)) {
    failures.push(`${url}: sitemap entry must be self-canonical and indexable`)
  }
}

const assetReferences = new Set()
const htmlFiles = absoluteFiles.filter((file) => file.endsWith('.html'))
const textFiles = absoluteFiles.filter((file) => file.endsWith('.txt'))

for (const absolutePath of [...htmlFiles, ...textFiles]) {
  const filePath = relativePath(absolutePath)
  const content = await readFile(absolutePath, 'utf8')

  const disclosure = /^(privacy|terms)\//.test(filePath)
  if (disclosure && filePath.endsWith('.html') && !/<meta name="robots" content="[^"]*noindex/i.test(content)) {
    failures.push(`${filePath}: publisher disclosure must stay out of search`)
  }
  if (!disclosure && /donncha|toole/i.test(content)) {
    failures.push(`${filePath}: unexpected personal attribution`)
  }

  for (const rawReference of nextAssetReferences(content)) {
    const reference = rawReference.replace(/\\+$/, '')
    assetReferences.add(reference)
    const assetPath = reference.split(/[?#]/, 1)[0].slice(1)
    if (!files.has(assetPath)) {
      failures.push(`${filePath}: missing referenced asset ${reference}`)
    }
  }

  if (!absolutePath.endsWith('.html') || isNotFoundDocument(filePath)) continue

  const flight = flightPayloads(content, filePath)
  if (!flight) {
    failures.push(`${filePath}: no React Flight payload found`)
    continue
  }

  const flightPath = filePath.slice(0, -'.html'.length) + '.txt'
  if (!files.has(flightPath)) {
    failures.push(`${filePath}: missing matching Flight payload ${flightPath}`)
    continue
  }

  const externalFlight = await readFile(path.join(exportDirectory, flightPath), 'utf8')
  if (flight !== externalFlight) {
    failures.push(`${filePath}: inline Flight payload differs from ${flightPath}`)
  }

  for (const problem of flightRowProblems(flight)) {
    failures.push(`${filePath}: ${problem}`)
  }

  const title = content.match(/<title>([^<]*)<\/title>/)
  if (title && /(?:Surpass\s*\|\s*Surpass|Surpass\s*\|\s*Surpass)/.test(title[1])) {
    failures.push(`${filePath}: document title repeats the brand (${title[1]})`)
  }
}

if (failures.length) {
  console.error(`static export contract failed (${failures.length} issue${failures.length === 1 ? '' : 's'})`)
  for (const failure of failures.slice(0, 40)) console.error(`- ${failure}`)
  if (failures.length > 40) console.error(`- ...and ${failures.length - 40} more`)
  process.exitCode = 1
} else {
  console.log(
    `static export contract passed: ${htmlFiles.length} HTML files, `
      + `${textFiles.length} text payloads, ${assetReferences.size} referenced Next assets`,
  )
}
