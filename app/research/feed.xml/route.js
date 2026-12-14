export const dynamic = 'force-static'

const SITE_URL = 'https://jacked.coach'

const items = [
  {
    guid: 'surpass-meta-most-attractive-male-muscles-2026-12',
    title: 'Most Attractive Male Muscles: 19-Study Cross-Paradigm Meta-Analysis (N > 180,000)',
    link: `${SITE_URL}/most-attractive-male-muscles/`,
    pubDate: 'Mon, 14 Dec 2026 11:00:00 GMT',
    description:
      'Quantitative random-effects meta-analysis (pooled r = 0.755) synthesizing 19 peer-reviewed studies across 14 male muscle groups, infrared eye-tracking fixations (Garza 2017), 3D body sculpting (Crossley 2012), and real-world mating data (Lidborg 2022, N = 177,044).',
  },
  {
    guid: 'surpass-research-wave1-prereg-2026-12',
    title: 'Wave 1 Pre-Registration Published: 3 Open N-of-1 Hypertrophy Protocols',
    link: `${SITE_URL}/research/#experiments`,
    pubDate: 'Thu, 10 Dec 2026 12:00:00 GMT',
    description:
      'Published pre-registered 4-week within-user crossover specs for Weekly Volume Dose (study_volume_dose_v1), Rest Intervals (study_rest_interval_v1), and Rep-Ceiling Progression (study_ceiling_progression_v1). In-app opt-in enrollment will be free for all lifters when Wave 1 opens.',
  },
]

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Surpass Research Lab Updates</title>
    <link>${SITE_URL}/research/</link>
    <atom:link href="${SITE_URL}/research/feed.xml" rel="self" type="application/rss+xml" />
    <description>Protocol pre-registrations, Wave 1 launch announcements, and cohort milestones from Surpass Research Lab.</description>
    <language>en-us</language>
    <lastBuildDate>${items[0].pubDate}</lastBuildDate>
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="false">${escapeXml(item.guid)}</guid>
      <pubDate>${item.pubDate}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>
`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  })
}
