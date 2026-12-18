import { campaignToken, productPage } from '../campaign.mjs'
import styles from '../plan/workout.module.css'

const hevy = ['Hevy', '$23.99/year', 'Keep Hevy if sharing workouts and following friends helps you train consistently.', 'Export your Hevy CSV. Check one exercise with an old personal record and compare the weight, units and date before you switch.', 'https://www.hevyapp.com/hevy-pricing-comparison/', '/tools/hevy-import-checker/', 'Check my Hevy file']
const strong = ['Strong', '$29.99/year', 'Keep Strong if your existing templates cover your week and you want a familiar, simple log.', 'Try a Strong export first. Check how a dumbbell exercise and a warm-up set appear before importing your history.', 'https://apps.apple.com/us/app/strong-workout-tracker-gym-log/id464254577', '/tools/strong-csv-import-checker/', 'Preview my Strong CSV']
const rp = ['RP Hypertrophy', '$299.99/year', 'Keep RP if you want feedback on soreness and workout difficulty to shape the next week of a training block.', 'If you already choose your exercises and sets, try planning one lift yourself. Start with 80 kg for 8 reps, cap the range at 10 and see when the load changes.', 'https://rpstrength.com/pages/hypertrophy-app', '/tools/progressive-overload-planner/', 'Plan four weeks free']
const pages = {
  seo_hevy_alternative: hevy,
  seo_strong_alternative: strong,
  seo_surpass_vs_hevy: [hevy[0], hevy[1], hevy[2], 'Compare your last month of training by muscle. If your main question is which lifts stalled, try the free training audit before moving any data.', hevy[4], '/training-audit/', 'Audit my last month'],
  seo_surpass_vs_fitbod: ['Fitbod', '$95.99/year', 'Fitbod makes sense if equipment changes often and you want a fresh session generated for you.', 'For a repeatable routine, pick a three-day program and compare the same lifts each week. Preview every set before installing.', 'https://apps.apple.com/us/app/fitbod-gym-fitness-planner/id1041517543', '/programs/', 'Browse free programs'],
  seo_alpha_progression_alt: ['Alpha Progression', '$79.99/year', 'Stay with Alpha Progression if you rely on its plan generator or need Android support.', 'Try an actual set from your last workout. Enter the weight, reps and reps in reserve to see a suggested target and a more conservative option.', 'https://apps.apple.com/us/app/alpha-progression-gym-tracker/id1462277793', '/tools/next-set-calculator/', 'Calculate my next set'],
  'alternatives-to-rp-hypertrophy-app': rp,
  'best-hypertrophy-app-ios-review': rp,
}

export default function CompareWorkout({ source }) {
  if (!Object.hasOwn(pages, source)) return null
  const [name, price, stay, test, reference, url, label] = pages[source]
  return <section className={styles.card}>
    <div>
      <strong>FROM THE MAKERS OF SURPASS · US PRICES · DEC 2026</strong>
      <h2>When to keep {name}</h2>
      <p>{stay}</p>
      <p><a href={reference} style={{ color: 'inherit', textDecoration: 'underline' }}>{name} paid plan</a> · {price}. Surpass logging and routines are free on iPhone. Adaptive targets require <a href={`https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=${campaignToken(source.startsWith('seo_') ? source : 'blog_' + source)}&mt=8&ppid=${productPage(source)}`} data-app-store-placement="comparison_price" style={{ color: 'inherit', textDecoration: 'underline' }}>Surpass Pro</a> at $39.99/year. Offers vary.</p>
      <p>{test}</p>
      {source.startsWith('seo_') && <p><a style={{ color: 'inherit', textDecoration: 'underline' }} href="/blog/alternatives-to-rp-hypertrophy-app/">See our iPhone checks and reproduce the CSV comparison</a></p>}
      <a className={styles.button} href={url}>{label} →</a>
    </div>
    <img src="/marketing/screens/surpass-web-01-480.webp" alt="The Surpass workout screen on iPhone" width="172" loading="lazy" style={{ height: 'auto', margin: 'auto', maxWidth: '100%' }} />
  </section>
}
