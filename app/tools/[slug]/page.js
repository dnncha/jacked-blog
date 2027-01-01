import Link from 'next/link'
import { notFound } from 'next/navigation'
import DesktopQrHandoff from '../../components/DesktopQrHandoff'
import ToolCalculator from '../ToolCalculator'
import ToolStyles from '../ToolStyles'
import { calculateStrengthLevel } from '../calculators.mjs'
import { appStoreUrl, isIndexableTool, toolMap, tools } from '../toolData.mjs'
import { toolQualityNotes } from '../toolSeo.mjs'
import { toolSocialImageUrl } from '../toolSocial.mjs'

const CORE_PARENT_BY_TYPE = {
  'next-set': 'next-set-calculator',
  warmup: 'smart-warm-up-calculator',
  'one-rm': 'one-rep-max-calculator',
  'strength-level': 'strength-level-calculator',
  swaps: 'exercise-swap-finder',
}

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const tool = toolMap[slug]
  if (!tool) return {}

  const parentSlug = !isIndexableTool(tool) ? CORE_PARENT_BY_TYPE[tool.type] || tool.slug : tool.slug
  const canonicalUrl = `https://jacked.coach/tools/${parentSlug}/`

  return {
    title: tool.title,
    description: tool.metaDescription,
    ...(!isIndexableTool(tool) ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: tool.title,
      description: tool.metaDescription,
      url: `https://jacked.coach/tools/${tool.slug}/`,
      images: [
        {
          url: toolSocialImageUrl(tool.slug),
          width: 1200,
          height: 630,
          alt: `${tool.name} | Surpass`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: tool.title,
      description: tool.metaDescription,
      images: [toolSocialImageUrl(tool.slug)],
    },
  }
}

function StrengthStandards({ tool }) {
  const male = calculateStrengthLevel({ ...tool.defaults, sex: 'male' }).standards
  const female = calculateStrengthLevel({ ...tool.defaults, sex: 'female' }).standards
  return (
    <section className="tools-wrap tool-section">
      <h2>{tool.defaults.exercise} strength standards by bodyweight</h2>
      <p>Divide your estimated one-rep max by your bodyweight in the same units. These are Surpass training benchmarks, not population percentiles.</p>
      <table style={{ width: '100%', maxWidth: '36rem', textAlign: 'left', lineHeight: 2 }}>
        <thead><tr><th scope="col">Level</th><th scope="col">Men</th><th scope="col">Women</th></tr></thead>
        <tbody>{male.map(({ level, ratio }, i) => (
          <tr key={level}><th scope="row">{level}</th><td>{ratio}×</td><td>{female[i].ratio}×</td></tr>
        ))}</tbody>
      </table>
      <p>For example, at 80 kg bodyweight the intermediate benchmark is {Number((80 * male[2].ratio).toFixed(1))} kg for men and {Number((80 * female[2].ratio).toFixed(1))} kg for women.</p>
      {tool.defaults.exercise === 'Leg press' && <p>Use the same machine, seat angle and depth each time. A sled loaded with plates and a cable machine can feel different at the same displayed weight. Record whether you included the empty sled.</p>}
      {tool.defaults.exercise === 'Romanian deadlift' && <p>Count the bar and plates together. Compare sets with the same bottom position and strap use. A conventional deadlift from the floor uses a different starting position and has its own benchmarks.</p>}
    </section>
  )
}

export default async function ToolPage({ params }) {
  const { slug } = await params
  const tool = toolMap[slug]
  if (!tool) notFound()

  const related = tool.related.map((relatedSlug) => toolMap[relatedSlug]).filter(Boolean)
  const qualityNotes = toolQualityNotes(tool)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: tool.title,
        description: tool.metaDescription,
        url: `https://jacked.coach/tools/${tool.slug}/`,
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jacked.coach/' },
            { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://jacked.coach/tools/' },
            { '@type': 'ListItem', position: 3, name: tool.name, item: `https://jacked.coach/tools/${tool.slug}/` },
          ],
        },
      },
      {
        '@type': 'WebApplication',
        name: tool.name,
        description: tool.metaDescription,
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Web',
        url: `https://jacked.coach/tools/${tool.slug}/`,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    ],
  }

  return (
    <div className="tools-page">
      <ToolStyles />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="tools-wrap tools-hero">
        <div>
          <h1>{tool.h1}</h1>
          <p><strong>{tool.promise}</strong> {tool.intro}</p>
        </div>
        <div className="tools-signal">
          Log the set in Surpass and the next target stays with the workout.{' '}
          <a
            href={appStoreUrl(tool.campaign, 'hero_signal')}
            target="_blank"
            rel="noopener noreferrer"
            data-global-cta={`tools_${tool.campaign}_hero`}
            data-app-store-placement={`tools_${tool.campaign}_hero`}
          >
            Start free on iPhone →
          </a>
        </div>
      </section>

      <section className="tools-wrap">
        <ToolCalculator tool={tool} />
      </section>

      {tool.exerciseSpecific && tool.type === 'strength-level' && <StrengthStandards tool={tool} />}
      {tool.type === 'strength-level' && <section className="tools-wrap tool-section">
        <h2>Where the numbers come from</h2>
        <p>We use your best set to estimate a maximum. For 100 kg × 5 with one rep left, we use 6 potential reps. Epley gives 100 × (1 + 6/30) = 120 kg. Brzycki gives 100 × 36/(37 − 6) ≈ 116.1 kg. Their average is 118.1 kg, displayed as 117.5 kg at 2.5 kg increments. We use the unrounded estimate for the level. A maximal single uses the weight you lifted.</p>
        <p>The five levels are editorial targets chosen by Surpass. Age changes the guidance only. The formulas and adjustment for reps left are estimates. <a href="https://pubmed.ncbi.nlm.nih.gov/16937972/">Reynolds and colleagues</a> studied multiple-rep prediction for bench and leg press. Their study did not validate our levels or this averaging method.</p>
        <h3>What competitive lifters actually lifted</h3>
        <p>In <a href="https://pubmed.ncbi.nlm.nih.gov/39060209/">809,986 competition entries analysed by van den Hoek and colleagues</a>, the 90th percentile for lifters aged 18–35 was as follows. These are competition results relative to bodyweight. They apply to those competitors and lifts only.</p>
        <table style={{ width: '100%', maxWidth: '36rem', textAlign: 'left', lineHeight: 2 }}>
          <thead><tr><th scope="col">Competition lift</th><th scope="col">Men</th><th scope="col">Women</th></tr></thead>
          <tbody>{[['Squat', '2.83', '2.26'], ['Bench press', '1.95', '1.35'], ['Deadlift', '3.25', '2.66']].map(([lift, m, f]) => <tr key={lift}><th scope="row">{lift}</th><td>{m}×</td><td>{f}×</td></tr>)}</tbody>
        </table>
        <p>For machines, compare your own sets on the same station. Record the seat position, pulley setting, range of motion and whether the sled is included. Two stacks marked 80 kg can produce different resistance at the handle.</p>
      </section>}

      <section className="tools-wrap tool-section">
        <div className="copy-blocks">
          <div className="copy-list">
            <article>
              <h2>How to read the result</h2>
              <p>{tool.promise} The notes below show the assumptions behind that recommendation.</p>
            </article>

            {tool.sections.map(([title, copy]) => (
              <article key={title}>
                <h2>{title}</h2>
                <p>{copy}</p>
              </article>
            ))}
          </div>

          <aside>
            <h2>Examples</h2>
            <ul>
              {tool.examples.map((example) => <li key={example}>{example}</li>)}
            </ul>

            <h2 style={{ marginTop: '28px' }}>Related tools</h2>
            <div className="related-tools">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/tools/${item.slug}`}
                  data-related-tool={item.slug}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="tools-wrap tool-section">
        <div className="copy-blocks">
          <div>
            <h2>Short answers</h2>
            {tool.faqs.map(([question, answer]) => (
              <article key={question} style={{ marginBottom: '18px' }}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </article>
            ))}
          </div>
          <div className="tools-signal">
            Surpass turns your training history into next-set targets, RIR tracking, rest timing, smart warm-ups, PRs, and progress feedback.
          </div>
        </div>
      </section>

      <section className="tools-wrap tool-section">
        <div className="copy-blocks">
          <div>
            <h2>Method, assumptions, and privacy</h2>
            <article style={{ marginBottom: '18px' }}>
              <h3>Method</h3>
              <p>{qualityNotes.method}</p>
            </article>
            <article style={{ marginBottom: '18px' }}>
              <h3>Assumptions</h3>
              <p>{qualityNotes.assumptions}</p>
            </article>
            <article>
              <h3>Privacy</h3>
              <p>{qualityNotes.privacy}</p>
            </article>
          </div>
          <div className="tools-signal">
            Check the method before you trust the number. Bad inputs still produce tidy-looking outputs.
          </div>
        </div>
      </section>

      <section className="tool-cta-band">
        <div className="tools-wrap">
          <h2>This is one set.</h2>
          <p>
            Surpass does it for your whole workout: next-set targets, RIR, rest timing, warm-ups, PRs, and progress feedback.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
            <a
              className="tool-primary"
              href={appStoreUrl(tool.campaign, 'final_cta')}
              target="_blank"
              rel="noopener noreferrer"
              data-global-cta={`tools_${tool.campaign}_final`}
              data-app-store-placement={`tools_${tool.campaign}_final`}
            >
              Start free on iPhone
            </a>
            <DesktopQrHandoff
              url={appStoreUrl(tool.campaign, 'final_cta')}
              title="Scan on iPhone"
              caption="Open Surpass directly in the App Store"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
