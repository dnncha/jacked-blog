import AcquisitionLanding from '../components/AcquisitionLanding'

const APP_STORE_URL = 'https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=seo_surpass_vs_fitbod&mt=8'

export const metadata = {
  title: { absolute: 'Racked vs Fitbod (2026): Structured Blocks | Racked' },
  description: 'Fitbod’s algorithm picks each workout from recovery estimates. Racked keeps structured hypertrophy blocks, adaptive next-set targets, and weekly muscle coverage on iPhone.',
  alternates: { canonical: 'https://jacked.coach/surpass-vs-fitbod/' },
  openGraph: {
    title: 'Racked vs Fitbod: you pick the muscle, or the algorithm does',
    description: 'An honest comparison of Racked and Fitbod for lifters who want to look bigger.',
    url: 'https://jacked.coach/surpass-vs-fitbod/',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Racked compared with Fitbod' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Racked vs Fitbod: you pick the muscle, or the algorithm does',
    description: 'An honest comparison of Racked and Fitbod, with prices.',
    images: ['/og-image.png'],
  },
}

const benefits = [
  { title: 'You decide what grows', copy: 'Tell Racked what you want people to notice first. The block gives that muscle its own weekly set target instead of spreading work by recovery alone.' },
  { title: 'You can see why a set is there', copy: 'Today shows the week on a front and back body map and how many sets each priority muscle still needs. The plan stays the same week to week, so loads can climb.' },
  { title: 'You can see it working', copy: 'Front, side and back progress photos, each lined up with the last, stay on your phone. No score.' },
]

const steps = [
  { title: 'Pick one visible priority', copy: 'Bigger arms, wider shoulders, more chest, a wider back, your whole frame, legs or strength. Then set your days, session length and equipment.' },
  { title: 'Train the same block for weeks', copy: 'Anchor lifts stay put so the weight and rep targets can move up. Every set shows its target beside your last result.' },
  { title: 'Check it, then pick the next change', copy: 'Compare your progress photos when the block ends, then pick the next muscle to build.' },
]

const comparison = [
  ['Who decides the workout', 'An algorithm recommends muscles and exercises each session from your training history and recovery.', 'You choose the muscle you want people to notice; the block gives it extra weekly sets.'],
  ['Week to week', 'Workouts update as the algorithm learns, so sessions can change often.', 'A block of weeks with the same anchor lifts, so loads can progress.'],
  ['Seeing progress', 'Your logged workouts and lift history.', 'A body map of this week’s sets, plus progress photos compared only with your own past.'],
  ['Price (US)', '$15.99 a month or $95.99 a year, with a 7-day free trial. Duo and Family plans are also offered.', 'Free logging, unlimited routines, and import. Pro is $7.99 a month, $39.99 a year with a 7-day trial on annual, or $99.99 lifetime.'],
]

const sources = [
  ['https://fitbod.me/', 'Fitbod homepage'],
  ['https://fitbod.me/blog/fitbods-new-family-plan-offering/', 'Fitbod Duo and Family plans'],
  ['https://www.sensai.fit/blog/fitbod-review-2026', 'Fitbod review 2026 (pricing)'],
  ['https://apps.apple.com/us/app/fitbod-gym-fitness-planner/id1041517543', 'Fitbod on the App Store'],
]

const faqs = [
  { question: 'Is Racked better than Fitbod?', answer: 'It depends on what you want to hand over. Fitbod is a strong choice if you want an algorithm to plan every session for you. Racked is for lifters who already know which muscle they want to grow and want a plan, and proof, aimed at it.' },
  { question: 'Is Racked cheaper than Fitbod?', answer: 'Yes, in the US. Racked Pro is $7.99 a month, $39.99 a year, or $99.99 lifetime, against Fitbod’s $15.99 a month or $95.99 a year. Racked’s 7-day trial is on the annual plan; Fitbod also offers a 7-day trial. Racked logging, routines, history, and import stay free without a subscription.' },
  { question: 'Does Racked explain why I am doing each set?', answer: 'Yes. Today shows how many hard sets each priority muscle still needs this week on a muscle map, and each set shows its weight and rep target beside your last result with plain-English progression rationale.' },
  { question: 'Can I move my existing history to Racked?', answer: 'Racked imports CSV files from Hevy, Strong, FitNotes, JEFIT, and Boostcamp locally on your iPhone. If you are coming from Fitbod, start fresh in Racked and your first block will set targets from the weights you log.' },
  { question: 'Does Racked rate my physique from photos?', answer: 'No. Progress photos stay on your phone, with your last photo shown faintly as a guide so each one lines up. There is no score and no comparison with anyone else, only with your own past photos.' },
]

export default function SurpassVsFitbodPage() {
  return <AcquisitionLanding
    eyebrow="Racked vs Fitbod"
    title="Fitbod picks the workout. You pick the muscle."
    intro="Fitbod’s algorithm recommends each session from your history and recovery. Racked starts with what you want people to notice first, gives that muscle a block of weeks to grow, and keeps private photos that show whether it is working."
    campaignUrl={APP_STORE_URL}
    campaignKey="seo_surpass_vs_fitbod"
    canonicalPath="/surpass-vs-fitbod"
    heroImage="/marketing/screens/surpass-web-03-480.webp"
    heroImageAlt="Racked Plan screen highlighting Side Delts on the weekly muscle coverage map"
    heroPresentation="screen"
    benefits={benefits}
    benefitsTitle="Priority, block, proof."
    benefitsIntro="Racked is built as one loop: choose the change, train for it, and see it showing."
    steps={steps}
    flowTitle="How a Racked block runs."
    flowIntro="One priority, the same anchor lifts for the whole block, and a photo check at the end."
    comparison={comparison}
    comparisonTitle="Racked and Fitbod, side by side."
    comparisonIntro="Fitbod is one of the most popular planning apps on iPhone. This table shows where the two apps take different routes."
    comparisonLabel="Racked and Fitbod comparison"
    comparisonMomentLabel="Moment"
    comparisonLeftLabel="Fitbod"
    sources={sources}
    sourcesNote="Fitbod details and prices were checked on 29 September 2026 and may have changed since."
    faqs={faqs}
    faqTitle="Questions before choosing between Racked and Fitbod."
    related={[
      ['/surpass-vs-hevy', 'Racked vs Hevy'],
      ['/best-physique-tracker-apps', 'Best physique tracker apps'],
      ['/alpha-progression-alternative', 'Alpha Progression comparison'],
      ['/bigger-arms', 'Bigger arms'],
      ['/wider-back', 'Wider back'],
      ['/whole-frame', 'Better whole frame'],
    ]}
    finalTitle="Pick the muscle. Let the block do the rest."
    finalCopy="Start free on iPhone. The first screen asks what you want people to notice first, and your first workout follows your answer."
    dockTitle="Get stronger. Every session."
  />
}
