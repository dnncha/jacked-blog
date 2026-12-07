import Link from 'next/link'
import LibraryStyles from '../library/LibraryStyles'
import MuscleDiagram, { MuscleAnatomySprite } from '../library/MuscleDiagram'
import { SITE, exercises, musclePages } from '../library/libraryData.mjs'

export const metadata = {
  title: 'Muscle Groups & Anatomy Guide',
  description:
    'Browse exercises and weekly training volume targets across 13 major muscle groups — chest, back, shoulders, arms, abs, quads, hamstrings, glutes, and calves.',
  alternates: { canonical: `${SITE}/muscles/` },
  openGraph: {
    title: 'Muscle Groups & Anatomy Guide | Surpass',
    description: 'Find direct exercises and weekly volume coverage across 13 major muscle groups.',
    url: `${SITE}/muscles/`,
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

export default function MusclesHubPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Muscles', item: `${SITE}/muscles/` },
    ],
  }

  return (
    <div className="lib-page">
      <LibraryStyles />
      <MuscleAnatomySprite />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <nav className="lib-wrap lib-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Muscles</span>
      </nav>

      <section className="lib-wrap lib-hero">
        <div>
          <p className="lib-eyebrow">Surpass anatomy guide · {musclePages.length} muscle groups</p>
          <h1>Muscle groups &amp; exercises</h1>
          <p className="lib-lead">
            Browse {exercises.length} exercises organized by the primary muscle trained, compound movements first, plus weekly working set targets from Surpass’s free programs.
          </p>
        </div>
        <div className="lib-cta-featured">
          <strong>Track weekly sets by muscle</strong>
          <p>Surpass Pro maps every completed set across your week against target ranges so lagging muscles never get skipped.</p>
          <div className="lib-actions">
            <Link className="lib-button lib-button-primary" href="/programs">
              Browse free programs
            </Link>
          </div>
        </div>
      </section>

      <section className="lib-wrap lib-section">
        <h2>All muscle groups</h2>
        <div className="lib-grid">
          {musclePages.map((group) => (
            <Link key={group.slug} className="lib-link-card" href={`/muscles/${group.slug}`}>
              <MuscleDiagram primary={[group.key]} secondary={[]} compact useSprite />
              <strong>{group.name}</strong>
              <span>{group.primary.length} primary exercises · {group.secondary.length} secondary</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
