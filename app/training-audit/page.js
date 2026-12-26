import catalog from '../../data/library/exercise-catalog.json'
import { buildAppStoreUrl } from '../campaign.mjs'
import DesktopQrHandoff from '../components/DesktopQrHandoff'
import Report from './Report'
import styles from './audit.module.css'

const PAGE_URL = 'https://jacked.coach/training-audit/'
const PAGE_TITLE = 'Free Hevy & Strong Workout History Analyser'
const PAGE_DESCRIPTION = 'Check 12 weeks of lifting from a Hevy or Strong CSV. Compare reps, sets and muscle coverage. Save a next-workout checklist. Your file stays in your browser.'

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Surpass free Hevy and Strong 12-week training audit' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/og-image.png'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Any',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Surpass',
        url: 'https://jacked.coach/',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jacked.coach/' },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://jacked.coach/tools/' },
        { '@type': 'ListItem', position: 3, name: 'Training Audit', item: PAGE_URL },
      ],
    },
  ],
}

export default function Page() {
  return <div className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <div className={styles.inner}>
      <a href="/" className={styles.brand}>SURPASS <span> / TRAINING AUDIT</span></a>
      <h1>Analyse your <em>Hevy or Strong</em> workouts</h1>
      <p>See where you gained reps and where you keep hitting the same number. Get a 12-week progress card, a breakdown by muscle and up to three things to check next session. Your file stays in this browser.</p>
      <Report muscles={catalog.map(lift => [lift.name.toLowerCase(), lift.primaryMuscles, lift.id])} />
      <div style={{ margin: '24px 0' }}>
        <DesktopQrHandoff
          url={buildAppStoreUrl('training_audit_page')}
          title="Import on iPhone"
          caption="Scan to install Surpass free and bring your Hevy or Strong CSV on-device"
        />
      </div>
      <h2>How to read your 12-week report</h2>
      <p>If you benched 70 kg for 8 reps and later managed 10 at the same weight, that counts as a two-rep gain. If you moved up to 75 kg for the first time, there’s no earlier set at that weight to compare yet.</p>
      <p>To keep logging on iPhone, follow the <a href="/import-hevy/">Hevy import guide</a> or the <a href="/import-strong/">Strong import guide</a>.</p>
      <details>
        <summary>How to get your workout CSV</summary>
        <p>In Hevy, open Profile → Settings → Export &amp; Import Data and export your workouts. In Strong, open Settings and choose Export Workout Data. Save the original CSV to Files, then select it here.</p>
      </details>
      <details>
        <summary>How we compare your sets</summary>
        <p>We look back 84 days from your latest dated weighted set. Each bar counts seven days of sets, ending with the week up to and including that last lift. A lift is comparable if you have another top set at the same weight on an earlier day. For each lift and unit we use the heaviest set each day, breaking ties by reps. We compare the latest result with the previous day you topped out at that same weight.</p>
        <p>We skip rows without usable dates, positive loads or whole reps, and marked warm-ups and drops. Equipment, technique, effort and rest can change the comparison. A repeated result alone cannot diagnose a plateau.</p>
      </details>
      <a href="/tools/">Explore all lifting calculators →</a>
    </div>
  </div>
}
