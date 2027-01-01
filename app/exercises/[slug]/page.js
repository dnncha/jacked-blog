import { comparisonPath, machines } from '../../hammer-strength-high-row-vs-low-row/rows.mjs'
import DesktopQrHandoff from '../../components/DesktopQrHandoff'
import WorkoutHandoff from '../../plan/WorkoutHandoff'
import { starter } from '../../library/starter.mjs'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import LibraryStyles from '../../library/LibraryStyles'
import MuscleDiagram from '../../library/MuscleDiagram'
import {
  SITE,
  alternativesFor,
  equipmentLabel,
  exerciseBySlug,
  exercises,
  formatIncrement,
  formatRir,
  formatRirPhrase,
  libraryAppStoreUrl,
  muscleGroups,
  musclePageBySlug,
  muscleName,
  patternLabel,
  programsUsingExercise,
} from '../../library/libraryData.mjs'
import { tools } from '../../tools/toolData.mjs'

const TOOL_SEEDS = {
  barbell_bench_press: 'bench-press',
  barbell_squat: 'squat',
  deadlift: 'deadlift',
  overhead_press: 'overhead-press',
  leg_press: 'leg-press',
  incline_dumbbell_press: 'incline-dumbbell-press',
  lat_pulldown: 'lat-pulldown',
  barbell_row: 'barbell-row',
  romanian_deadlift: 'romanian-deadlift',
  lateral_raise: 'lateral-raise',
}

const GENERAL_TOOLS = ['one-rep-max-calculator', 'next-set-calculator', 'plate-calculator']

export function generateStaticParams() {
  return exercises.map((exercise) => ({ slug: exercise.slug }))
}

function pageTitle(exercise) {
  const full = `${exercise.name}: Muscles Worked & Form`
  if (full.length <= 49) return full
  const compact = `${exercise.name}: Form & Muscles`
  if (compact.length <= 49) return compact
  const guide = `${exercise.name} Guide`
  return guide.length <= 49 ? guide : exercise.name
}

const ROW_COMPARISON_LINK_IDS = new Set([
  ...machines.map(machine => machine.id),
  'lat_pulldown',
  'cable_row',
  'dumbbell_row',
])

function pageDescription(exercise) {
  const summary = exercise.guide?.summary?.trim()
  if (summary) {
    const firstSentence = summary.match(/^[^.!?]+[.!?]/)?.[0]?.trim() || summary
    const suffix = ` Setup, form cues, ${exercise.repMin}-${exercise.repMax} rep targets, and swaps.`
    const combined = `${firstSentence}${suffix}`
    if (combined.length <= 158) return combined
    if (firstSentence.length <= 158) return firstSentence
    return `${firstSentence.slice(0, 155).replace(/\s+\S*$/, '')}.`
  }
  const primary = exercise.primary.map(muscleName).join(' and ').toLowerCase()
  const full = `${exercise.name}: setup, form cues, common mistakes, muscles worked (${primary}), ${exercise.repMin}-${exercise.repMax} rep targets, and swaps.`
  if (full.length <= 158) return full
  return `${exercise.name}: setup, form cues, mistakes to avoid, muscles worked (${primary}), and best swaps.`
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const exercise = exerciseBySlug[slug]
  if (!exercise) return {}
  const url = `${SITE}/exercises/${exercise.slug}/`
  const title = pageTitle(exercise)
  const description = pageDescription(exercise)
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: exercise.guide ? undefined : { index: false, follow: true },
    openGraph: {
      title,
      description,
      url,
      type: 'article',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${exercise.name} exercise guide | Surpass` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  }
}

function muscleLink(key, role) {
  const group = muscleGroups[key]
  const cls = role === 'primary' ? 'lib-chip-primary' : 'lib-chip-secondary'
  const roleLabel = role === 'primary' ? 'Primary' : 'Secondary'
  const inner = (
    <>
      <span className={`lib-diagram-dot ${role === 'primary' ? 'lib-diagram-dot-primary' : 'lib-diagram-dot-secondary'}`} aria-hidden="true" />
      <span>{muscleName(key)}</span>
      <span className="lib-chip-role">{roleLabel}</span>
    </>
  )
  if (group && musclePageBySlug[group.slug]) {
    return (
      <Link key={`${role}-${key}`} className={cls} href={`/muscles/${group.slug}`}>
        {inner}
      </Link>
    )
  }
  return (
    <span key={`${role}-${key}`} className={cls}>
      {inner}
    </span>
  )
}

export default async function ExercisePage({ params }) {
  const { slug } = await params
  const exercise = exerciseBySlug[slug]
  if (!exercise) notFound()

  const guide = exercise.guide
  const alternatives = alternativesFor(exercise)
  const usedIn = programsUsingExercise(exercise.id)
  const seed = TOOL_SEEDS[exercise.id]
  const liftTools = seed ? tools.filter((tool) => tool.slug.startsWith(`${seed}-`)) : []
  const generalTools = GENERAL_TOOLS.map((toolSlug) => tools.find((tool) => tool.slug === toolSlug)).filter(Boolean)
  const relatedTools = [...liftTools, ...generalTools].slice(0, 5)
  const primaryHub = muscleGroups[exercise.primary[0]]
  const url = `${SITE}/exercises/${exercise.slug}/`
  const campaign = `exercise_${exercise.id}`.slice(0, 60)
  const incrementText = formatIncrement(exercise)
  const rirPhrase = formatRirPhrase(exercise.rir)

  const graph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Exercises', item: `${SITE}/exercises/` },
        { '@type': 'ListItem', position: 3, name: exercise.name, item: url },
      ],
    },
  ]
  if (guide) {
    graph.push({
      '@type': 'HowTo',
      name: `How to do ${exercise.name}`,
      description: pageDescription(exercise),
      step: [...guide.setup, ...guide.execution].map((text, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        text,
      })),
    })
    if (guide.faq?.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: guide.faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      })
    }
  }

  const hasBothProgramsAndTools = usedIn.length > 0 && relatedTools.length > 0

  return (
    <div className="lib-page">
      <LibraryStyles />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />

      <nav className="lib-wrap lib-crumbs" aria-label="Breadcrumb">
        <Link href="/exercises">Exercises</Link>
        {primaryHub && musclePageBySlug[primaryHub.slug] && (
          <>
            <span aria-hidden="true">/</span>
            <Link href={`/muscles/${primaryHub.slug}`}>{primaryHub.name}</Link>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span aria-current="page">{exercise.name}</span>
      </nav>

      <section className="lib-wrap lib-exercise-hero">
        <div>
          <div className="lib-meta-pills">
            <span className="lib-meta-pill lib-meta-pill-accent">{patternLabel(exercise.pattern)}</span>
            {exercise.equipment.map((eq) => (
              <span key={eq} className="lib-meta-pill">{equipmentLabel(eq)}</span>
            ))}
            <span className="lib-meta-pill">{exercise.isCompound ? 'Compound' : 'Isolation'}</span>
          </div>
          <h1>{exercise.name}</h1>
          <p className="lib-lead">{guide ? guide.summary : exercise.instructions}</p>
          {ROW_COMPARISON_LINK_IDS.has(exercise.id) && (
            <div className="lib-actions">
              <Link className="lib-button lib-button-secondary" href={comparisonPath}>Compare Hammer Strength high, low and Iso-Lateral rows →</Link>
            </div>
          )}
          <dl className="lib-spec-grid">
            <div className="lib-spec-cell">
              <dt>Primary muscle</dt>
              <dd>{exercise.primary.map(muscleName).join(', ')}</dd>
            </div>
            <div className="lib-spec-cell">
              <dt>Starting rep range</dt>
              <dd>{exercise.repMin}–{exercise.repMax} reps</dd>
            </div>
            <div className="lib-spec-cell">
              <dt>Target effort</dt>
              <dd>{rirPhrase}</dd>
            </div>
            <div className="lib-spec-cell">
              <dt>Progression</dt>
              <dd>{incrementText}</dd>
            </div>
          </dl>
        </div>

        <MuscleDiagram primary={exercise.primary} secondary={exercise.secondary} />
      </section>

      {guide && (
        <section className="lib-wrap lib-section">
          <div className="lib-two">
            <div>
              <h2>Muscles worked</h2>
              <p>{guide.musclesNote}</p>
            </div>
            <div className="lib-muscle-roles">
              <div className="lib-muscle-role-row">
                <span className="lib-muscle-role-label">Primary movers</span>
                <ul className="lib-chips">
                  {exercise.primary.map((key) => <li key={key}>{muscleLink(key, 'primary')}</li>)}
                </ul>
              </div>
              {exercise.secondary.length > 0 && (
                <div className="lib-muscle-role-row">
                  <span className="lib-muscle-role-label">Secondary synergists</span>
                  <ul className="lib-chips">
                    {exercise.secondary.map((key) => <li key={key}>{muscleLink(key, 'secondary')}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {guide && (
        <section className="lib-wrap lib-section">
          <div className="lib-guide-grid">
            <article className="lib-guide-card">
              <span className="lib-guide-kicker">Step 01 · Setup</span>
              <h2>How to set up</h2>
              <ol className="lib-steps-numbered">
                {guide.setup.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </article>
            <article className="lib-guide-card">
              <span className="lib-guide-kicker">Step 02 · Execution</span>
              <h2>How to do each rep</h2>
              <ol className="lib-steps-numbered">
                {guide.execution.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </article>
          </div>
        </section>
      )}

      {guide && (
        <section className="lib-wrap lib-section">
          <h2>Common {exercise.name.toLowerCase()} mistakes</h2>
          <div className="lib-mistakes">
            {guide.mistakes.map((item) => (
              <article className="lib-mistake-card" key={item.mistake}>
                <span className="lib-mistake-badge">Form check</span>
                <h3>{item.mistake}</h3>
                <p>{item.fix}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="lib-wrap lib-section">
        <div className="lib-two">
          <div>
            <h2>Sets, reps, and progression</h2>
            <p>
              Surpass starts the {exercise.name.toLowerCase()} at {exercise.repMin}–{exercise.repMax} reps with about {rirPhrase}.
              {exercise.isCompound ? ' As a compound lift it usually belongs early in the session, when you are fresh.' : ' As an isolation exercise it fits well after your main compound lifts.'}
            </p>
            {guide && <p>{guide.progression}</p>}
          </div>
          <div className="lib-cta-featured">
            <strong>Know what to lift next time</strong>
            <div className="lib-target-preview">
              <span className="lib-target-tag">Next set</span>
              <span>{exercise.repMin}–{exercise.repMax} reps</span>
              <span aria-hidden="true">·</span>
              <span>{formatRir(exercise.rir)} RIR</span>
              <span aria-hidden="true">·</span>
              <span>{incrementText}</span>
            </div>
            <p>See your last lift and log sets free on iPhone without an account. Surpass Pro adjusts your next target from reps and RIR.</p>
            <div className="lib-actions">
              <a
                className="lib-button lib-button-primary"
                href={libraryAppStoreUrl(campaign)}
                target="_blank"
                rel="noopener noreferrer"
                data-global-cta={`exercise_${exercise.id}`}
                data-app-store-placement="exercise_progression"
              >
                Track it free in Surpass
              </a>
            </div>
            <div style={{ marginTop: 14 }}>
              <DesktopQrHandoff
                url={libraryAppStoreUrl(campaign)}
                title="Scan to track on iPhone"
                caption={`Log ${exercise.name} free in Surpass`}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="lib-wrap">
        <WorkoutHandoff plan={starter(exercise.primary[0], exercise)} campaign={campaign} label="Get this workout free" />
      </div>

      {alternatives.length > 0 && (
        <section className="lib-wrap lib-section">
          <div className="lib-section-head">
            <h2>{exercise.name} alternatives</h2>
          </div>
          <p>These train the same main muscles. Swap when the equipment is busy, something hurts, or progress has stalled for several weeks.</p>
          <div className="lib-alt-grid">
            {alternatives.map((item) => (
              <Link key={item.id} className="lib-link-card" href={`/exercises/${item.slug}`}>
                <div>
                  <strong>{item.name}</strong>
                  <span style={{ display: 'block', marginTop: 6 }}>{item.primary.map(muscleName).join(', ')} · {item.equipment.map(equipmentLabel).join(', ')}</span>
                </div>
                <span className="lib-card-meta">{item.repMin}–{item.repMax} reps · {formatRir(item.rir)} RIR</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(usedIn.length > 0 || relatedTools.length > 0) && (
        <section className="lib-wrap lib-section">
          {hasBothProgramsAndTools ? (
            <div className="lib-two">
              <div>
                <h2>Programs that use it</h2>
                <div className="lib-grid">
                  {usedIn.map((program) => (
                    <Link key={program.slug} className="lib-link-card" href={`/programs/${program.slug}`}>
                      <strong>{program.h1}</strong>
                      <span>{program.daysPerWeek} days a week · {program.difficulty}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h2>Calculators</h2>
                <div className="lib-grid">
                  {relatedTools.map((tool) => (
                    <Link key={tool.slug} className="lib-link-card" href={`/tools/${tool.slug}`}>
                      <strong>{tool.name}</strong>
                      {tool.promise && <span>{tool.promise}</span>}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : usedIn.length > 0 ? (
            <div>
              <h2>Programs that use it</h2>
              <div className="lib-tools-grid">
                {usedIn.map((program) => (
                  <Link key={program.slug} className="lib-link-card" href={`/programs/${program.slug}`}>
                    <strong>{program.h1}</strong>
                    <span>{program.daysPerWeek} days a week · {program.difficulty}</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <h2>Calculators</h2>
              <div className="lib-tools-grid">
                {relatedTools.map((tool) => (
                  <Link key={tool.slug} className="lib-link-card" href={`/tools/${tool.slug}`}>
                    <strong>{tool.name}</strong>
                    {tool.promise && <span>{tool.promise}</span>}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {guide && (
        <section className="lib-wrap lib-section">
          <h2>Questions</h2>
          <div className="lib-faq-grid">
            {guide.faq.map((item) => (
              <article className="lib-faq-card" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
