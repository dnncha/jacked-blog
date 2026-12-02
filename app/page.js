import HomeClient from './page.client'

export const metadata = {
  title: 'Surpass: Adaptive Hypertrophy Tracker',
  description: 'Get bigger on purpose. Surpass is an adaptive hypertrophy tracker for iPhone with free unlimited logging, live all-time PR alerts, no account, and CSV import from Hevy, Strong, FitNotes, JEFIT, and Boostcamp. Surpass Pro adds next-set targets beside last time.',
  alternates: {
    canonical: 'https://jacked.coach/',
  },
  openGraph: {
    title: 'Surpass: Adaptive Hypertrophy Tracker',
    description: 'Get bigger on purpose. Free unlimited iPhone gym logging with live all-time PR alerts and no account. Surpass Pro puts today’s load and reps beside what you lifted last time.',
    url: 'https://jacked.coach/',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Surpass gym workout tracker for iPhone' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Surpass: Adaptive Hypertrophy Tracker',
    description: 'Get bigger on purpose. Free unlimited iPhone gym logging with live PR alerts and on-device history. Surpass Pro adds next-set targets.',
    images: ['/og-image.png'],
  },
}

export default function Home() {
  return (
    <>
      <link rel="stylesheet" href="/home.css" precedence="default" />
      <HomeClient />
    </>
  )
}
