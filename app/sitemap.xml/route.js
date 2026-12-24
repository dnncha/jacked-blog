import { comparisonPath, machines } from '../hammer-strength-high-row-vs-low-row/rows.mjs'
import { isIndexableTool, tools } from '../tools/toolData.mjs'
import { canonicalBlogPosts } from '../blog/posts'
import { exercises, musclePages, programs } from '../library/libraryData.mjs'

export const dynamic = 'force-static'

const SITE_LASTMOD = '2026-12-19'

function isValidDate(value) {
  return Boolean(value && !Number.isNaN(new Date(value).getTime()))
}

function fallbackDateForSlug(slug) {
  const match = String(slug || '').match(/20\d{2}/)
  return match ? `${match[0]}-01-01` : '2025-01-01'
}

function getPosts() {
  return canonicalBlogPosts
    .map(post => ({
      slug: post.slug,
      date: isValidDate(post.date) ? post.date : '',
      updatedAt: isValidDate(post.updatedAt) ? post.updatedAt : '',
      sortDate: isValidDate(post.date) ? post.date : fallbackDateForSlug(post.slug),
    }))
    .sort((a, b) => {
      const ad = isValidDate(a.sortDate) ? new Date(a.sortDate).getTime() : 0
      const bd = isValidDate(b.sortDate) ? new Date(b.sortDate).getTime() : 0
      return bd - ad || a.slug.localeCompare(b.slug)
    })
}

function staticUrl(loc, lastmod = SITE_LASTMOD) {
  const path = loc === '/' ? '/' : `${String(loc).replace(/\/$/, '')}/`
  return { loc: `https://jacked.coach${path}`, lastmod }
}

export async function GET() {
  const posts = getPosts()
  const indexableTools = tools.filter(isIndexableTool)

  const urls = [
    staticUrl('/', '2026-12-17'),
    staticUrl('/blog'),
    staticUrl('/tools'),
    staticUrl('/exercises', '2026-12-24'),
    staticUrl(comparisonPath, '2026-12-24'),
    staticUrl('/muscles'),
    staticUrl('/programs'),
    staticUrl('/research', '2026-12-07'),
    staticUrl('/methodology'),
    staticUrl('/workout-tracker'),
    staticUrl('/gym-workout-planner'),
    staticUrl('/progressive-overload'),
    staticUrl('/hypertrophy-app'),
    staticUrl('/alpha-progression-alternative'),
    staticUrl('/hevy-alternative'),
    staticUrl('/strong-alternative'),
    staticUrl('/fitnotes-alternative'),
    staticUrl('/training-audit', '2026-12-17'),
    staticUrl('/doggcrapp-training', '2026-12-14'),
    staticUrl('/most-attractive-male-muscles', '2026-12-14'),
    staticUrl('/doggcrapp-logbook', '2026-12-14'),
    staticUrl('/import-workout-history'),
    staticUrl('/surpass-vs-hevy'),
    staticUrl('/surpass-vs-fitbod'),
    staticUrl('/best-physique-tracker-apps'),
    staticUrl('/bigger-arms'),
    staticUrl('/wider-shoulders'),
    staticUrl('/bigger-chest'),
    staticUrl('/wider-back'),
    staticUrl('/whole-frame'),
    staticUrl('/press'),
    staticUrl('/about'),
    staticUrl('/hevy-vs-strong'),
    staticUrl('/import-hevy'),
    staticUrl('/import-strong'),
    staticUrl('/support'),
    staticUrl('/accessibility'),
    ...programs.map(program => staticUrl(`/programs/${program.slug}`)),
    ...musclePages.map(page => staticUrl(`/muscles/${page.slug}`)),
    ...exercises.map(exercise => staticUrl(`/exercises/${exercise.slug}`, machines.some(machine => machine.id === exercise.id) ? '2026-12-24' : SITE_LASTMOD)),
    ...indexableTools.map(tool => staticUrl(`/tools/${tool.slug}`, tool.exerciseSpecific ? '2026-12-17' : SITE_LASTMOD)),
    ...posts.map(post => ({
      loc: `https://jacked.coach/blog/${post.slug}/`,
      lastmod: post.updatedAt || post.date || SITE_LASTMOD,
    })),
  ]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
  </url>`).join('\n')}
</urlset>`

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate',
    },
  })
}
