import Link from 'next/link'
import Counter from './Counter'
import s from '../training-audit/audit.module.css'

const PAGE_URL = 'https://jacked.coach/doggcrapp-logbook/'
const PAGE_TITLE = 'Doggcrapp Logbook & Rest-Pause Calculator'
const PAGE_DESCRIPTION =
  'Free Doggcrapp (DC) training logbook and rest-pause rep calculator. Sum three mini-sets, check if you beat your last rotation, and know when to add weight.'

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'doggcrapp logbook',
    'doggcrapp rest pause calculator',
    'dc training logbook',
    'rest pause rep counter',
    'doggcrapp app',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    images: [
      {
        url: '/doggcrapp-training/social.png',
        width: 1200,
        height: 630,
        alt: 'Doggcrapp Logbook and Rest-Pause Calculator by Surpass',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/doggcrapp-training/social.png'],
  },
}

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${PAGE_URL}#app`,
        name: PAGE_TITLE,
        url: PAGE_URL,
        description: PAGE_DESCRIPTION,
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        isPartOf: {
          '@type': 'WebSite',
          name: 'Surpass',
          url: 'https://jacked.coach/',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jacked.coach/' },
          { '@type': 'ListItem', position: 2, name: 'Doggcrapp Training Guide', item: 'https://jacked.coach/doggcrapp-training/' },
          { '@type': 'ListItem', position: 3, name: 'Doggcrapp Logbook', item: PAGE_URL },
        ],
      },
    ],
  }

  return (
    <div className={s.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className={s.inner}>
        <Link className={s.brand} href="/">SURPASS <span> / DOGGCRAPP LOGBOOK</span></Link>
        <h1>Beat your <em>last set.</em></h1>
        <p>
          Enter the reps from each part of one Doggcrapp rest-pause set to compare against your
          prior rotation at the same working weight. Free, with no sign-in.
        </p>
        <Counter />
        <h2>How to count a Doggcrapp rest-pause set</h2>
        <p>
          Eight reps, then four, then two gives you 14 total. If you got 13 last time, you have
          added one rep. Leave out warm-ups and log straight back-off sets or 20-rep quad
          Widowmakers separately.
        </p>
        <p>
          Standard DC rest-pause ceilings are <strong>11-15 RP</strong> for most upper-body
          compounds (chest, shoulders, back width), <strong>15-20 RP</strong> for triceps and
          biceps, and <strong>15-30 RP</strong> for leg curls and joint-sensitive arms. Once you
          cross the ceiling cleanly, add weight next rotation. Miss twice in a row and swap the
          exercise out of its slot.
        </p>
        <p>
          The numbers stay on this page until you clear it or reload. Sharing includes the reps,
          comparison, and a link back to this calculator.
        </p>
        <p>
          <Link href="/doggcrapp-training/">
            Read the complete Doggcrapp (DC) Training Guide: 2-way &amp; 3-way splits, free 8-week
            CSV spreadsheet, Widowmakers, extreme stretching, and sports science →
          </Link>
        </p>
        <section className={s.next}>
          <h2>Keep the number for next time.</h2>
          <p>Log your workouts free on iPhone. Surpass Pro includes Doggcrapp progression.</p>
          <a
            className={s.primary}
            data-app-store-placement="dc_logbook"
            data-app-store-campaign="dc_logbook"
            href="https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=dc_logbook&mt=8&ppid=4ce8ed5d-6cee-49a1-aae4-23bd5f8951db"
          >
            Get Surpass for iPhone ↗
          </a>
        </section>
        <p>
          <Link href="/training-audit/">
            Already logging in Hevy or Strong? Check your last 12 weeks →
          </Link>
        </p>
      </div>
    </div>
  )
}
