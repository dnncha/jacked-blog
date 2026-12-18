import Link from 'next/link'
import LibraryStyles from '../library/LibraryStyles'
import { SITE, programs } from '../library/libraryData.mjs'

const title = 'Free Workout Programs: PPL, Upper/Lower & More'
const description = 'Free gym programs with every set, rep range, RIR target, and rest time: PPL, upper/lower, full body, Arnold split, and a 12-week physique plan.'

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE}/programs/` },
  openGraph: {
    title,
    description,
    url: `${SITE}/programs/`,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${title} | Surpass` }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
}

const DIFFICULTY = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' }
const ORDER = { beginner: 0, intermediate: 1, advanced: 2 }

export default function ProgramsIndex() {
  const sorted = [...programs].sort((a, b) => ORDER[a.difficulty] - ORDER[b.difficulty] || a.daysPerWeek - b.daysPerWeek)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url: `${SITE}/programs/`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: sorted.map((program, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE}/programs/${program.slug}/`,
        name: program.h1,
      })),
    },
  }

  return (
    <div className="lib-page">
      <LibraryStyles />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="lib-wrap lib-hero">
        <div>
          <p className="lib-eyebrow">Free programs</p>
          <h1>Pick a plan. Then beat it every week.</h1>
          <p>
            Complete gym programs with every exercise, set, rep range, effort target, and rest time written out. Each of the seven programs includes a free CSV sheet to download, print or edit. You can also open a program in Surpass on iPhone.
          </p>
        </div>
        <div className="lib-cta">
          <strong>Not sure which to pick?</strong>
          <p>Training 3 days a week: Full Body. 4 days: Upper/Lower. 5–6 days: PPL or a hybrid.</p>
        </div>
      </section>

      <section className="lib-wrap lib-section">
        <div className="lib-table-wrap">
          <table className="lib-table">
            <thead>
              <tr><th>Program</th><th>Days</th><th>Level</th><th>Frequency</th><th>Session</th></tr>
            </thead>
            <tbody>
              {sorted.map((program) => (
                <tr key={program.slug}>
                  <td><Link href={`/programs/${program.slug}`}>{program.h1}</Link></td>
                  <td>{program.daysPerWeek}</td>
                  <td>{DIFFICULTY[program.difficulty]}</td>
                  <td>{program.frequency}</td>
                  <td>~{program.minutes} min</td>
                </tr>
              ))}
              <tr>
                <td><Link href="/doggcrapp-training">Doggcrapp (DC) Training (2-Way &amp; 3-Way)</Link></td>
                <td>3–4</td>
                <td>Advanced</td>
                <td>Every 4.7 days</td>
                <td>~55 min</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="lib-wrap lib-section">
        <div className="lib-grid">
          {sorted.map((program) => (
            <Link key={program.slug} className="lib-link-card" href={`/programs/${program.slug}`}>
              <strong>{program.h1}</strong>
              <span>{program.intro}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="lib-wrap lib-section">
        <h2>Looking for Doggcrapp (DC) Training?</h2>
        <p>
          Read our complete guide to Dante Trudel’s 2-way and 3-way splits, rest-pause rules, 3-exercise rotation,
          20-rep Widowmakers, extreme stretching, and Blast-and-Cruise periodization.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <Link className="lib-button" href="/doggcrapp-training">Read the Doggcrapp Training Guide</Link>
          <Link className="lib-button lib-button-secondary" href="/exercises">Open the exercise library</Link>
        </div>
      </section>
    </div>
  )
}
