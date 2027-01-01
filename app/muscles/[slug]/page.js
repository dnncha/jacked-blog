import { comparisonPath } from '../../hammer-strength-high-row-vs-low-row/rows.mjs'
import DesktopQrHandoff from '../../components/DesktopQrHandoff'
import WorkoutHandoff from '../../plan/WorkoutHandoff'
import { starter } from '../../library/starter.mjs'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import LibraryStyles from '../../library/LibraryStyles'
import MuscleDiagram from '../../library/MuscleDiagram'
import {
  SITE,
  equipmentLabel,
  formatRir,
  libraryAppStoreUrl,
  musclePageBySlug,
  musclePages,
  muscleName,
  programs,
  weeklySetsByMuscle,
} from '../../library/libraryData.mjs'
import { DURKEE_MUSCLES } from '../../most-attractive-male-muscles/studyData.mjs'

const SLUG_TO_META_MUSCLE = {
  chest: 'chest',
  back: 'lats',
  'front-delts': 'shoulders',
  'side-delts': 'deltoids',
  'rear-delts': 'shoulders',
  traps: 'traps',
  biceps: 'biceps',
  triceps: 'triceps',
  abs: 'abs',
  quads: 'quads',
  glutes: 'glutes',
  calves: 'calves',
}

export function generateStaticParams() {
  return musclePages.map((page) => ({ slug: page.slug }))
}

function titleFor(page) {
  return `${page.primary.length} Best ${page.plural.replace(/\b[a-z]/g, letter => letter.toUpperCase())}`
}

function descriptionFor(page) {
  const names = page.primary.slice(0, 2).map((exercise) => exercise.name.toLowerCase()).join(' and ')
  const full = `The ${page.primary.length} best ${page.plural} for size and strength, including ${names}. Form cues, rep ranges, and weekly set targets.`
  if (full.length <= 158) return full
  return `The ${page.primary.length} best ${page.plural} for size and strength. Form cues, rep ranges, and weekly set targets.`
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const page = musclePageBySlug[slug]
  if (!page) return {}
  const url = `${SITE}/muscles/${page.slug}/`
  const title = titleFor(page)
  const description = descriptionFor(page)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${title} | Surpass` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  }
}

function ordered(list) {
  return [...list].sort((a, b) => Number(b.isCompound) - Number(a.isCompound) || a.name.localeCompare(b.name))
}

export default async function MusclePage({ params }) {
  const { slug } = await params
  const page = musclePageBySlug[slug]
  if (!page) notFound()

  const url = `${SITE}/muscles/${page.slug}/`
  const primary = ordered(page.primary)
  const programVolume = programs
    .map((program) => ({ program, sets: weeklySetsByMuscle(program).find((row) => row.muscle === page.key)?.sets || 0 }))
    .filter((row) => row.sets > 0)
    .sort((a, b) => b.sets - a.sets)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Muscles', item: `${SITE}/muscles/` },
          { '@type': 'ListItem', position: 3, name: `${page.name} exercises`, item: url },
        ],
      },
      {
        '@type': 'ItemList',
        name: titleFor(page),
        itemListElement: primary.map((exercise, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE}/exercises/${exercise.slug}/`,
          name: exercise.name,
        })),
      },
    ],
  }

  return (
    <div className="lib-page">
      <LibraryStyles />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="lib-wrap lib-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/muscles">Muscles</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{page.name}</span>
      </nav>

      <section className="lib-wrap lib-exercise-hero">
        <div>
          <p className="lib-eyebrow">{page.name} · {primary.length} primary exercises</p>
          <h1>Best {page.plural}</h1>
          <p className="lib-lead">
            {primary.length} exercises that train the {page.name.toLowerCase()} directly, compound lifts first. Pick one or two that
            suit your gym and train them hard and consistently. Steady progress on a few lifts beats rotating through all of them.
          </p>
          <div className="lib-actions" style={{ marginTop: 22 }}>
            <a
              className="lib-button lib-button-primary"
              href={libraryAppStoreUrl(`muscle_${page.key}`)}
              target="_blank"
              rel="noopener noreferrer"
              data-global-cta={`muscle_${page.key}`}
              data-app-store-placement="muscle_hero"
            >
              Start free on iPhone
            </a>
            <Link className="lib-button lib-button-secondary" href="/exercises">
              Full exercise library
            </Link>
          </div>
          <div style={{ marginTop: 16 }}>
            <DesktopQrHandoff
              url={libraryAppStoreUrl(`muscle_${page.key}`)}
              title={`Scan to track ${page.name.toLowerCase()} on iPhone`}
              caption="Log weekly hard sets and next-set targets free in Surpass"
            />
          </div>
        </div>
        <MuscleDiagram primary={[page.key]} secondary={[]} />
      </section>

      <section className="lib-wrap lib-section">
        <WorkoutHandoff plan={starter(page.key)} campaign={`muscle_${page.key}`} label="Get this workout free" />
        <h2>Direct {page.name.toLowerCase()} exercises</h2>
        {page.key === 'back' && (
          <p>
            <Link href={comparisonPath}>
              Hammer Strength high row vs low row vs Iso-Lateral Row: compare handle paths and build a pull workout →
            </Link>
          </p>
        )}
        <div className="lib-ranked-list">
          {primary.map((exercise, index) => (
            <Link key={exercise.id} className="lib-ranked-card" href={`/exercises/${exercise.slug}`}>
              <span className="lib-rank-num">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <div className="lib-ranked-head">
                  <strong>{exercise.name}</strong>
                  <span className="lib-ranked-meta">
                    {exercise.equipment.map(equipmentLabel).join(', ')} · {exercise.repMin}–{exercise.repMax} reps @ {formatRir(exercise.rir)} RIR
                  </span>
                </div>
                <p>{exercise.guide?.summary || exercise.instructions}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {page.secondary.length > 0 && (
        <section className="lib-wrap lib-section">
          <h2>Also trains the {page.name.toLowerCase()}</h2>
          <p>These exercises work the {page.name.toLowerCase()} as a secondary muscle, which counts toward your weekly work but not as much as a direct set.</p>
          <div className="lib-grid">
            {page.secondary.map((exercise) => (
              <Link key={exercise.id} className="lib-link-card" href={`/exercises/${exercise.slug}`}>
                <strong>{exercise.name}</strong>
                <span>Mainly {exercise.primary.map(muscleName).join(', ').toLowerCase()}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {programVolume.length > 0 && (
        <section className="lib-wrap lib-section">
          <h2>How much {page.name.toLowerCase()} work do the programs include?</h2>
          <p>Direct weekly sets for the {page.name.toLowerCase()} in each free program. Secondary work is not counted.</p>
          <div className="lib-bars">
            {programVolume.map(({ program, sets }) => (
              <div className="lib-bar" key={program.slug}>
                <Link href={`/programs/${program.slug}`} style={{ color: '#F2F4F8' }}>{program.h1.replace(/ \(.*\)$/, '')}</Link>
                <div className="lib-bar-track"><div className="lib-bar-fill" style={{ width: `${Math.min(100, (sets / programVolume[0].sets) * 100)}%` }} /></div>
                <span>{sets}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {(() => {
        const metaId = SLUG_TO_META_MUSCLE[page.slug]
        const metaMuscle = DURKEE_MUSCLES.find((m) => m.id === metaId)
        if (!metaMuscle) return null
        return (
          <section className="lib-wrap lib-section">
            <h2>Where {page.name.toLowerCase()} rank in attractiveness research</h2>
            <p>
              In our 19-study meta-analysis on{' '}
              <Link href="/most-attractive-male-muscles/" style={{ color: '#f4cb65' }}>
                what muscles women find most attractive on men
              </Link>
              , {metaMuscle.name.toLowerCase()} scored <strong>{metaMuscle.womenMean.toFixed(2)} / 7.00</strong>{' '}
              among women (rank #{metaMuscle.womenRank} of 14 in Durkee et al., 2019; male rating{' '}
              {metaMuscle.menMean.toFixed(2)}). {metaMuscle.note}
            </p>
            <p style={{ marginTop: 10 }}>
              <Link href="/most-attractive-male-muscles/#muscle-heatmap" style={{ color: '#f4cb65' }}>
                Explore the full 14-muscle attractiveness heatmap &amp; V-taper calculator -&gt;
              </Link>
            </p>
          </section>
        )
      })()}

      <section className="lib-wrap lib-section">
        <h2>Other muscle groups</h2>
        <ul className="lib-chips">
          {musclePages.filter((other) => other.slug !== page.slug).map((other) => (
            <li key={other.slug}><Link href={`/muscles/${other.slug}`}>{other.name}</Link></li>
          ))}
        </ul>
      </section>
    </div>
  )
}
