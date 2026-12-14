import Report from './Report'
import styles from './audit.module.css'

export const metadata = {
  title: 'Free Hevy & Strong Workout History Analyser',
  description: 'Check 12 weeks of lifting from a Hevy or Strong CSV. Find rep gains and repeated sets at the same weight. Your file stays in your browser.',
  alternates: { canonical: 'https://jacked.coach/training-audit/' },
  openGraph: { title: 'Which lifts are moving?', description: 'Compare your last 12 weeks of training with Surpass.', url: 'https://jacked.coach/training-audit/' }
}

export default function Page() {
  return <main className={styles.page}>
    <div className={styles.inner}>
      <a href="/" className={styles.brand}>SURPASS <span> / TRAINING AUDIT</span></a>
      <h1>Which lifts are <em>moving?</em></h1>
      <p>See where you gained reps and where you keep hitting the same number. Turn a Hevy or Strong CSV into a shareable 12-week progress card. Your file stays in this browser.</p>
      <Report />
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
  </main>
}
