import LegalPage from '../components/LegalPage'

const faqs = [
  {
    question: 'How do I start a workout?',
    answer: 'Open Today and start the planned session, or resume an active session from the workout bar. The live workout stays focused on set logging, rest timing, exercise swaps, and the next set.',
  },
  {
    question: 'How do next-set targets work?',
    answer: 'Each set shows what you lifted last time with a target for today right beside it. When you finish a workout, Surpass sets your targets for next time from what you just lifted, so the next step is clear before you start.',
  },
  {
    question: 'How are personal records detected?',
    answer: 'Surpass compares each set against your all-time best for that exercise and shows a PR alert the moment you beat it. Your workout summary leads with any PRs you hit.',
  },
  {
    question: 'Can I import my workouts from Hevy, Strong, FitNotes, JEFIT, or Boostcamp?',
    answer: 'Yes. Export your workout history as a CSV file from Hevy, Strong, FitNotes, JEFIT, or Boostcamp, then import that file into Surpass on-device to keep your previous sets and personal bests.',
  },
  {
    question: 'How do I swap an exercise I do not have in my gym?',
    answer: 'In a live workout, use the swap control on the exercise card to replace a machine, cable, dumbbell, or barbell variant without rebuilding the whole session.',
  },
  {
    question: 'Can I log sets from the Lock Screen or Dynamic Island?',
    answer: 'Yes. During an active workout, tap Done directly in the Live Activity on your Lock Screen or Dynamic Island to log the set and advance the rest timer without unlocking your iPhone. Idle workouts auto-close safely and offer a one-tap Reopen option on Today if you need to resume.',
  },
  {
    question: 'How do multiple gym equipment profiles work?',
    answer: 'You can create profiles for different gyms—such as a commercial gym and a home setup—so routines and machine swaps match the gear around you. With optional While Using the App location permission, Surpass detects which pinned gym you walked into while keeping your coordinates strictly on-device.',
  },
  {
    question: 'Do I need an account?',
    answer: 'No. Surpass works without an account. Your workout data is stored on your iPhone.',
  },
  {
    question: 'Where is my data stored?',
    answer: 'On your iPhone. In Surpass 5.3+, optional automatic private iCloud backup covers your workouts, plans, gym profiles, and preferences (no Surpass account required). Surpass operates no server storing your workouts or photos; photos, body entries, and pinned gym GPS coordinates stay strictly on your iPhone and are excluded from Surpass iCloud backup. The privacy policy lists every service that receives any data, and what each one gets.',
  },
  {
    question: 'Is Surpass free?',
    answer: 'Surpass is free to download and use for logging workouts, with no account required. Surpass Pro is an optional subscription purchased through the App Store; current prices are shown in the app before you subscribe.',
  },
  {
    question: 'How do I cancel or manage Surpass Pro?',
    answer: 'Subscriptions are managed by Apple. On your iPhone open Settings, tap your name, then Subscriptions, and choose Surpass. You can cancel there at any time; access continues until the end of the current billing period.',
  },
  {
    question: 'I changed phones. How do I get Pro back?',
    answer: 'Sign in with the same Apple ID and use Restore Purchases in Surpass. If it still does not unlock, email support with your iOS version and the date you subscribed.',
  },
  {
    question: 'Can I export my data?',
    answer: 'Yes. In Settings, tap Export data to save your history as JSON or CSV, with or without your photos.',
  },
  {
    question: 'How do I delete my data?',
    answer: 'Open Settings in Surpass and tap Delete all data to permanently erase local workouts, plans, measurements, photos, settings, and Surpass-saved Apple Health weigh-ins and workouts from your iPhone, and turn off analytics. Delete all data does not delete the copy in your private Apple iCloud database—to remove that cloud backup too, turn off Settings > iCloud backup and delete Surpass data under iOS Settings > [Your Name] > iCloud > Storage > Surpass. Export first if you want to keep a copy.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
}

export const metadata = {
  title: 'Support',
  description: 'Get help with Surpass for iPhone: next-set targets, Lock Screen logging, multi-gym profiles, PRs, importing from Hevy, Strong, FitNotes, JEFIT, or Boostcamp, subscriptions, privacy and data export.',
  alternates: {
    canonical: 'https://jacked.coach/support/',
  },
  openGraph: {
    title: 'Support | Surpass',
    description: 'Get help with Surpass for iPhone: next-set targets, Lock Screen logging, multi-gym profiles, PRs, importing from Hevy, Strong, FitNotes, JEFIT, or Boostcamp, subscriptions, privacy and data export.',
    url: 'https://jacked.coach/support/',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Surpass support' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Support | Surpass',
    description: 'Help with next-set targets, imports, subscriptions, and data export.',
    images: ['/og-image.png'],
  },
}

export default function SupportPage() {
  return (
    <LegalPage
      title="Support"
      intro="Help for Surpass on iPhone: logging workouts, next-set targets, personal records, importing from other apps, subscriptions, privacy, and data export."
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="static-note" aria-labelledby="contact">
        <h2 id="contact" style={{ marginTop: 0 }}>Contact</h2>
        <p>For bugs, feature requests, subscription questions, or feedback, email:</p>
        <p><a href="mailto:support@jacked.coach">support@jacked.coach</a></p>
        <p>Please include your iPhone model, iOS version, Surpass version, and the screen where the issue happened.</p>
      </section>
      <section aria-labelledby="faq">
        <h2 id="faq">Frequently asked questions</h2>
        <div className="static-grid">
          {faqs.map((faq) => (
            <article className="static-card" key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="static-note">
        <h2 style={{ marginTop: 0 }}>App Store and policy links</h2>
        <p style={{ marginBottom: 0 }}>
          Read the <a href="/privacy/">Privacy Policy</a>, <a href="/terms/">Terms of Service</a> and <a href="/accessibility">accessibility information</a>, or open <a href="https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=support_page&mt=8" rel="noopener noreferrer">Surpass on the App Store</a>.
        </p>
      </section>
    </LegalPage>
  )
}
