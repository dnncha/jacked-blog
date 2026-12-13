import Counter from './Counter'
import s from '../training-audit/audit.module.css'

export const metadata = {
  title: 'Doggcrapp Logbook & Rest-Pause Calculator',
  description: 'Add three rest-pause efforts and see how many reps would beat your last Doggcrapp total at the same weight. Free, with no sign-in.',
  alternates: { canonical: 'https://jacked.coach/doggcrapp-logbook/' }
}

export default function Page() {
  return <div className={s.page}><div className={s.inner}>
    <a className={s.brand} href="/">SURPASS <span> / DOGGCRAPP LOGBOOK</span></a>
    <h1>Beat your <em>last set.</em></h1>
    <p>Enter the reps from each part of one rest-pause set. Compare the same lift at the same weight.</p>
    <Counter />
    <h2>How to count a rest-pause set</h2>
    <p>Eight reps, then four, then two gives you 14 total. If you got 13 last time, you’ve added one rep. Leave out warm-ups and count lighter back-off sets separately.</p>
    <p>The numbers stay on this page until you clear it or reload. Sharing includes the reps, comparison and a link to this calculator.</p>
    <p><a href="/doggcrapp-training/">Read the complete Doggcrapp (DC) Training Guide: splits, rotation builder, Widowmakers, extreme stretching, and science →</a></p>
    <section className={s.next}>
      <h2>Keep the number for next time.</h2>
      <p>Log your workouts free on iPhone. Surpass Pro includes Doggcrapp progression.</p>
      <a className={s.primary} data-app-store-placement="dc_logbook" data-app-store-campaign="dc_logbook" href="https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=dc_logbook&mt=8">Get Surpass for iPhone ↗</a>
    </section>
    <p><a href="/training-audit/">Already logging in Hevy or Strong? Check your last 12 weeks →</a></p>
  </div></div>
}
