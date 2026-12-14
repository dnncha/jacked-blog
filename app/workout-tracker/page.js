import AcquisitionLanding from '../components/AcquisitionLanding'

const APP_STORE_URL = 'https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=seo_workout_tracker&mt=8&ppid=0272684d-f87d-4283-941c-e7dea038e7cc'

export const metadata = {
  title: 'Workout Tracker for iPhone',
  description: 'Fast iPhone gym log with live plate math, Lock Screen rest timers, weekly muscle set tracking, and 5-app CSV import from Hevy, Strong, and FitNotes.',
  alternates: { canonical: 'https://jacked.coach/workout-tracker/' },
  openGraph: {
    title: 'Workout Tracker for iPhone That Guides Your Next Set',
    description: 'Fast set logging, next-lift targets, rest timers, weekly muscle targets, and compatible Hevy import.',
    url: 'https://jacked.coach/workout-tracker/',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Surpass strength training for iPhone' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Workout Tracker for iPhone That Guides Your Next Set',
    description: 'Fast set logging, next-lift targets, rest timers, weekly muscle targets, and compatible Hevy import.',
    images: ['/og-image.png'],
  },
}

const benefits = [
  { title: 'Log weight and reps from one screen', copy: 'Your previous result, current target, and active rest timer stay close to the set you are recording.' },
  { title: 'See what each muscle still needs', copy: 'Weekly hard-set totals show completed sets and sets left for each muscle across your training split.' },
  { title: 'Keep your existing training context', copy: 'Import compatible Hevy workouts, routines, notes, and set history instead of rebuilding your log from zero.' },
]

const steps = [
  { title: 'Open today’s workout', copy: 'Exercises, rep ranges, previous sets, and targets are ready before the first working set.' },
  { title: 'Record the work', copy: 'Log weight and reps, time your rest, correct a set quickly, and continue without leaving the session.' },
  { title: 'Carry the result forward', copy: 'Lift history, PRs, and weekly hard-set totals give the next workout useful context.' },
]

const comparison = [
  ['Before the set', 'Search workout history for the last result.', 'See the previous result, target load, and rep range together.'],
  ['Between sets', 'Track rest separately or estimate it.', 'Keep the rest timer inside the active workout.'],
  ['After the workout', 'Review a list of sets without muscle-level context.', 'See lift history, PRs, and weekly hard sets by muscle.'],
  ['Weight math & timer', 'Count barbell plates in your head between sets.', 'Inline plates per side inside the keypad plus Lock Screen rest timing.'],
]

const faqs = [
  { question: 'Is Surpass free to use as a workout tracker?', answer: 'Yes. Unlimited workout logging, unlimited custom routines, live plate math, Lock Screen rest timers, all-time PR alerts, iCloud sync, and 5-app CSV import are free with no account required. Surpass Pro ($7.99/mo, $39.99/yr, or $99.99 lifetime) adds full adaptive auto-progression and weekly muscle coverage planning.' },
  { question: 'Can I use my own workout routine?', answer: 'Yes. You keep control of your routine, exercise selection, set targets, and rep ranges. Surpass helps you run and record the session.' },
  { question: 'Can I import workouts from Hevy, Strong, FitNotes, JEFIT, or Boostcamp?', answer: 'Yes. Surpass imports workout CSV exports directly on your iPhone with a full preview before saving.' },
  { question: 'Where is my workout data stored?', answer: 'Workout history is stored locally on your iPhone with private iCloud sync. You do not need to create an account to start training.' },
]

export default function WorkoutTrackerPage() {
  return <AcquisitionLanding
    eyebrow="Workout tracker for iPhone"
    title="Log the set. Know what comes next."
    intro="Surpass is a focused weight-lifting tracker for lifters who want fast logging, visible training history, inline bar math, rest timing, and clear next-set targets."
    campaignUrl={APP_STORE_URL}
    campaignKey="seo_workout_tracker"
    canonicalPath="/workout-tracker"
    heroImage="/marketing/screens/surpass-web-04-480.webp"
    heroImageAlt="Surpass Today screen with gym profile, active split, and weekly set targets"
    heroPresentation="screen"
    benefits={benefits}
    steps={steps}
    comparison={comparison}
    faqs={faqs}
    related={[
      ['/progressive-overload', 'Progressive overload app'],
      ['/tools/next-set-calculator', 'Next-set calculator'],
      ['/import-hevy', 'Import Hevy CSV'],
    ]}
    finalTitle="Make the workout log useful before your next set."
    finalCopy="Start free on iPhone and run your next session with history, targets, rest, and weekly muscle totals in one place."
  />
}
