import Link from 'next/link'
import DesktopQrHandoff from '../components/DesktopQrHandoff'
import LibraryStyles from '../library/LibraryStyles'
import { SITE, equipmentLabel, exercises, libraryAppStoreUrl, musclePages, muscleName, programs } from '../library/libraryData.mjs'
import ExerciseFilterBar from './ExerciseFilterBar'

const title = 'Exercise Library: How to Do 110+ Gym Exercises'
const description = 'Free gym exercise library with form cues, mistakes to avoid, muscles worked, rep ranges, and swaps for 110+ barbell, dumbbell, cable, and machine lifts.'

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE}/exercises/` },
  openGraph: {
    title,
    description,
    url: `${SITE}/exercises/`,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${title} | Surpass` }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
}

const hubKeys = new Set(musclePages.map((page) => page.key))
const unlisted = exercises.filter((exercise) => !hubKeys.has(exercise.primary[0]))

const equipmentOptions = Array.from(
  new Set(exercises.flatMap((exercise) => exercise.equipment)),
)
  .map((key) => ({ key, label: equipmentLabel(key) }))
  .sort((a, b) => a.label.localeCompare(b.label))

export default function ExercisesIndex() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url: `${SITE}/exercises/`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: exercises.length,
      itemListElement: exercises.map((exercise, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE}/exercises/${exercise.slug}/`,
        name: exercise.name,
      })),
    },
  }

  return (
    <div className="lib-page">
      <LibraryStyles />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="lib-wrap lib-hero">
        <div>
          <p className="lib-eyebrow">Exercise library</p>
          <h1>Every exercise, explained.</h1>
          <p className="lib-lead">
            How to set up and perform {exercises.length} gym exercises, the muscles they work, the mistakes that cost progress,
            and what to swap in when the machine is taken. Every exercise here is also in the Surpass exercise list.
          </p>
        </div>
        <div className="lib-cta-featured">
          <strong>Log every lift with next-set targets</strong>
          <p>Free unlimited iPhone workout logging plus {programs.length} structured programs with sets, reps, and rest.</p>
          <div className="lib-actions">
            <a
              className="lib-button lib-button-primary"
              href={libraryAppStoreUrl('exercises_index')}
              target="_blank"
              rel="noopener noreferrer"
              data-global-cta="exercises_index"
              data-app-store-placement="exercises_hero"
            >
              Start free on iPhone
            </a>
            <Link className="lib-button lib-button-secondary" href="/programs">Browse programs</Link>
          </div>
          <div style={{ marginTop: 14 }}>
            <DesktopQrHandoff
              url={libraryAppStoreUrl('exercises_index')}
              title="Scan to open on iPhone"
              caption="Download Surpass free on the App Store"
            />
          </div>
        </div>
      </section>

      <section className="lib-wrap lib-section">
        <h2>Browse by muscle &amp; equipment</h2>
        <ul className="lib-chips">
          {musclePages.map((page) => (
            <li key={page.slug}><Link href={`/muscles/${page.slug}`}>{page.name} ({page.primary.length})</Link></li>
          ))}
        </ul>
        <ExerciseFilterBar equipmentOptions={equipmentOptions} totalCount={exercises.length} />
      </section>

      {musclePages.map((page) => (
        <section className="lib-wrap lib-section" key={page.slug} id={page.slug} data-muscle-section={page.slug}>
          <h2><Link href={`/muscles/${page.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>{page.name}</Link></h2>
          {page.key === 'back' && (
            <p><Link href="/hammer-strength-high-row-vs-low-row/">Hammer Strength high row vs low row · compare handle paths and build a pull workout</Link></p>
          )}
          <div className="lib-grid">
            {page.primary.filter((exercise) => exercise.primary[0] === page.key).map((exercise) => (
              <Link
                key={exercise.id}
                className="lib-link-card"
                href={`/exercises/${exercise.slug}`}
                data-exercise-card="1"
                data-exercise-name={exercise.name}
                data-exercise-muscle={`${page.name} ${exercise.secondary.map(muscleName).join(' ')}`}
                data-exercise-equipment={exercise.equipment.join(',')}
              >
                <strong>{exercise.name}</strong>
                <span>
                  {exercise.equipment.map(equipmentLabel).join(', ')}
                  {exercise.secondary.length > 0 && ` · also ${exercise.secondary.map(muscleName).join(', ').toLowerCase()}`}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {unlisted.length > 0 && (
        <section className="lib-wrap lib-section" id="other" data-muscle-section="other">
          <h2>Other</h2>
          <div className="lib-grid">
            {unlisted.map((exercise) => (
              <Link
                key={exercise.id}
                className="lib-link-card"
                href={`/exercises/${exercise.slug}`}
                data-exercise-card="1"
                data-exercise-name={exercise.name}
                data-exercise-muscle={`${exercise.primary.map(muscleName).join(' ')} ${exercise.secondary.map(muscleName).join(' ')}`}
                data-exercise-equipment={exercise.equipment.join(',')}
              >
                <strong>{exercise.name}</strong>
                <span>{exercise.primary.map(muscleName).join(', ')} · {exercise.equipment.map(equipmentLabel).join(', ')}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
