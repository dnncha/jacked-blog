import Link from 'next/link'
import { SITE, exerciseById } from '../library/libraryData.mjs'
import { comparisonPath, machines, workouts } from './rows.mjs'
import RowSession from './RowSession'
import styles from './rows.module.css'

const title = 'Hammer Strength High Row vs Low Row: Path & Form'
const description = 'Compare Hammer Strength high row, low row, and Iso-Lateral Row handle paths, muscles worked, setup, and cable or dumbbell swaps, plus a free pull workout.'
const url = SITE + comparisonPath

export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'article', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
}

function HandlePath({ start }) {
  return (
    <svg viewBox="0 0 220 100" aria-hidden="true">
      <path d="M37 91V40q0-7 7-7h9q7 0 7 7v51 M69 42v38" stroke="#8593a6" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="49" cy="15" r="11" fill="#8593a6" />
      <path d="M81 49H211" stroke="#778297" strokeDasharray="3 5" />
      <g transform={`rotate(${Math.atan2(start - 49, 112) * 180 / Math.PI} 82 49)`}>
        <path d={`M82 49h${Math.hypot(112, start - 49)} M94 40 82 49 94 58`} stroke="#ffd60a" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle cx="194" cy={start} r="7" stroke="#ffd60a" strokeWidth="3" fill="#12151a" />
    </svg>
  )
}

export default function RowComparison() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: title,
        description,
        url,
        mainEntityOfPage: url,
        image: 'https://jacked.coach/og-image.png',
        author: {
          '@type': 'Organization',
          name: 'Surpass',
          url: 'https://jacked.coach/about/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Surpass',
          logo: {
            '@type': 'ImageObject',
            url: 'https://jacked.coach/icon-512.png',
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jacked.coach/' },
          { '@type': 'ListItem', position: 2, name: 'Exercises', item: 'https://jacked.coach/exercises/' },
          { '@type': 'ListItem', position: 3, name: title, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is the difference between the Hammer Strength high row and low row?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'On the high row you pull down and back from above shoulder height toward your upper ribs. On the low row you pull back from below your ribs with elbows close to your sides. Both train your lats and upper back.',
            },
          },
          {
            '@type': 'Question',
            name: 'What if the Hammer Strength row machine is taken?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'For a high row, set a cable above shoulder height and pull diagonally toward your ribs, or use a lat pulldown. For a low row, use a seated cable row with a low pulley or a bench-supported one-arm dumbbell row.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I use the same weight on the high row and low row?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Start a separate log for each machine because lever arms and starting resistance differ even when plates match. Record your seat setting and keep one plate-counting convention every session.',
            },
          },
        ],
      },
    ],
  }

  return (
    <article className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb"><Link href="/exercises/">Exercise library</Link> / Back</nav>
      <h1>Hammer Strength high row vs low row</h1>
      <p className={styles.lead}>Look at where your hands start. On the high row you pull down and back from above shoulder height. On the low row you pull back from below your ribs. Both work your lats and upper back.</p>
      <div className={styles.grid}>
        {machines.map(({ id, name, start, path, choice }) => (
          <section key={id}>
            <h2>{name}</h2>
            <HandlePath start={start} />
            <strong>{path}</strong>
            <p>{choice}</p>
            <Link href={`/exercises/${exerciseById[id].slug}/`}>{name} setup and form →</Link>
          </section>
        ))}
      </div>
      <p>“Iso-Lateral” means the arms move independently. All three machines here have that feature. Check the full name on the frame or follow the handle path above to tell them apart.</p>
      <div className={styles.tableWrap}>
        <table className={styles.compareTable}>
          <thead>
            <tr>
              <th scope="col">Machine</th>
              <th scope="col">Handle start</th>
              <th scope="col">Pull path</th>
              <th scope="col">Starting target</th>
              <th scope="col">Best swap if busy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">High row</th>
              <td>Above shoulder height</td>
              <td>Down and back to upper ribs</td>
              <td>8–12 reps · 2 RIR</td>
              <td>High-pulley single-arm cable row or lat pulldown</td>
            </tr>
            <tr>
              <th scope="row">Low row</th>
              <td>Below rib height</td>
              <td>Low and back with elbows tucked</td>
              <td>8–12 reps · 2 RIR</td>
              <td>Low-pulley seated cable row or one-arm dumbbell row</td>
            </tr>
            <tr>
              <th scope="row">Iso-Lateral Row</th>
              <td>Straight ahead at chest height</td>
              <td>Level pull toward lower chest</td>
              <td>8–12 reps · 2 RIR</td>
              <td>Chest-supported row or mid-height cable row</td>
            </tr>
          </tbody>
        </table>
      </div>
      <RowSession workouts={workouts} />
      <section>
        <h2>What if the machine is taken?</h2>
        <p>For a high row, set a cable above shoulder height, step back and pull a single handle diagonally toward your ribs. A <Link href="/exercises/lat-pulldown/">lat pulldown</Link> starts high too, but the pull is more vertical.</p>
        <p>For a low row, use a <Link href="/exercises/seated-cable-row/">seated cable row</Link> with a low pulley. Without cables, brace one hand on a bench for a <Link href="/exercises/dumbbell-row/">one-arm dumbbell row</Link> and pull toward your hip. The bench supports you, but you control the path.</p>
        <h2>Can I use the same weight on both machines?</h2>
        <p>Start a separate log for each row. The lever arms and starting resistance can differ even when the plates match. Record your seat setting and use the same counting convention every time. For example, one 20 kg plate on each arm is 20 kg per side or 40 kg total in added plates.</p>
        <p>Try a light set on a new machine. Once you can do two sets of 12 with two clean reps left in each, try the smallest available increase next time. If you have to rock back to finish, keep the previous load.</p>
      </section>
      <footer>
        Manufacturer descriptions for the plate-loaded models
        {machines.map(({ name, model }) => <a key={model} href={`https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-${model}`}>{name}</a>)}
      </footer>
    </article>
  )
}
