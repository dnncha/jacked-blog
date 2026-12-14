import AcquisitionLanding from '../components/AcquisitionLanding'

const APP_STORE_URL = 'https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=seo_import_workout_history&mt=8&ppid=17c620c3-741d-4a4e-9cbb-67c365eec41c'

export const metadata = {
  title: 'Import Workout History (5 Apps CSV)',
  description: 'Move Hevy, Strong, FitNotes, JEFIT, or Boostcamp CSV workout history into Surpass on iPhone with a full preview before saving and no account connection.',
  alternates: { canonical: 'https://jacked.coach/import-workout-history/' },
  openGraph: {
    title: 'Import Workout History to Surpass',
    description: 'Review Hevy, Strong, FitNotes, JEFIT, or Boostcamp CSV data locally on iPhone before saving.',
    url: 'https://jacked.coach/import-workout-history/',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Import workout history from 5 apps into Surpass' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Import Workout History to Surpass',
    description: 'Review a supported workout CSV before importing it into Surpass on iPhone.',
    images: ['/og-image.png'],
  },
}

const benefits = [
  {
    title: 'Review before anything is saved',
    copy: 'Surpass validates the file, shows the date range and workout summary, and waits for your confirmation before adding history.',
  },
  {
    title: 'Keep the details that affect the next set',
    copy: 'Supported sessions, exercises, sets, weights, reps, notes, distance, duration, and effort context can become useful training evidence.',
  },
  {
    title: 'No account connection required',
    copy: 'Choose the CSV on your iPhone. Surpass does not request credentials for Hevy, Strong, FitNotes, JEFIT, or Boostcamp, and the original app data stays where it is.',
  },
]

const steps = [
  {
    title: 'Export the original workout file',
    copy: 'Use the workout CSV export from Hevy, Strong, FitNotes, JEFIT, or Boostcamp. Keep the file unchanged so its headers and dates can be checked correctly.',
  },
  {
    title: 'Choose the matching source in Surpass',
    copy: 'Select Hevy, Strong, FitNotes, JEFIT, or Boostcamp in Import Workout History, then choose the CSV from Files. Source-specific validation explains what needs attention.',
  },
  {
    title: 'Map, inspect, and confirm',
    copy: 'Review exercise matches and the import summary. Unmatched movements can remain custom and be mapped later; nothing is saved until you confirm.',
  },
]

const comparison = [
  ['Starting over', 'Re-enter old sessions and sets by hand.', 'Bring supported history into one reviewable training record.'],
  ['Exercise names', 'Guess at matches or create duplicates silently.', 'Review automatic matches and keep unmatched movements visible as custom exercises.'],
  ['First session after switching', 'Train without knowing what the old log says.', 'Use imported results as context for lift history, weekly muscle coverage, and the next target.'],
]

const faqs = [
  {
    question: 'Which workout apps can Surpass import CSVs from?',
    answer: 'Surpass currently supports CSV imports from Hevy, Strong (English exports), FitNotes, JEFIT, and Boostcamp directly on device. Select the workout CSV rather than a full binary database backup.',
  },
  {
    question: 'What fields are required?',
    answer: 'Strong requires date and exercise_name fields, FitNotes requires date and exercise, while Hevy, JEFIT, and Boostcamp exports map session, exercise, weight, and rep columns; optional RPE, distance, duration, and notes are preserved when present.',
  },
  {
    question: 'How large can the CSV be?',
    answer: 'The current importer rejects files larger than 25 MB and guards against overly complex files with more than 100,000 CSV rows or 256 columns. A fresh, smaller source export is the safest recovery path.',
  },
  {
    question: 'Does Surpass need my external app login?',
    answer: 'No. The import is file-based and happens from the CSV you select on your iPhone. Surpass does not connect to your accounts on Hevy, Strong, FitNotes, JEFIT, or Boostcamp.',
  },
  {
    question: 'Can I remove imported history later?',
    answer: 'Yes. Imported sessions and their derived history can be removed separately while workouts logged manually in Surpass remain untouched.',
  },
]

export default function ImportWorkoutHistoryPage() {
  return <AcquisitionLanding
    eyebrow="5-app CSV workout history import"
    title="Bring the log. Keep the next decision."
    intro="Move Hevy, Strong, FitNotes, JEFIT, or Boostcamp workout history to Surpass on iPhone. Preview workouts and exercise matches before saving, completely locally."
    campaignUrl={APP_STORE_URL}
    campaignKey="seo_import_workout_history"
    canonicalPath="/import-workout-history"
    heroImage="/marketing/screens/surpass-web-06-480.webp"
    heroImageAlt="Surpass import screen showing Hevy, Strong, FitNotes, JEFIT, and Boostcamp CSV options"
    heroPresentation="screen"
    benefits={benefits}
    benefitsTitle="Switch without throwing away the work you already logged."
    benefitsIntro="A migration is useful when it leaves you with a trustworthy starting point, not another archive to search manually."
    steps={steps}
    flowTitle="Export, review, then confirm."
    flowIntro="The import path keeps the file boundary visible and gives you a chance to correct exercise matches before history is saved."
    comparison={comparison}
    comparisonTitle="Your old training record can do more than sit in the old app."
    comparisonIntro="Surpass turns supported history into evidence you can see before the next working set."
    comparisonLabel="Starting over and importing workout history comparison"
    faqs={faqs}
    faqTitle="Questions before moving workout history."
    related={[
      ['/hevy-alternative', 'Hevy alternative'],
      ['/strong-alternative', 'Strong alternative'],
      ['/fitnotes-alternative', 'FitNotes alternative'],
      ['/tools/hevy-import-checker', 'Check a Hevy export'],
      ['/tools/strong-csv-import-checker', 'Check a Strong export'],
      ['/tools/fitnotes-csv-import-checker', 'Check a FitNotes export'],
      ['/methodology', 'Training methodology'],
    ]}
    finalTitle="Make the switch once. Use the history every session."
    finalCopy="Start free on iPhone, choose your supported workout CSV, and review the history before you bring it into your next block."
  />
}
