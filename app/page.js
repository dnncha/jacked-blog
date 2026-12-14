import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import HomeClient from './page.client'

const HOME_CSS_VERSION = createHash('sha256')
  .update(readFileSync(path.join(process.cwd(), 'public', 'home.css')))
  .digest('hex')
  .slice(0, 10)

export const metadata = {
  title: {
    absolute: 'Surpass — Adaptive Strength & Hypertrophy Instrument for iPhone',
  },
  description:
    'Get stronger. Every session. Fast iPhone lifting instrument with adaptive next-set targets, 10 progression systems, training-synced AI macros & barcode scan, camera/Polar HRV readiness, and 5-app CSV import.',
  alternates: {
    canonical: 'https://jacked.coach/',
  },
  openGraph: {
    title: 'Surpass — Get stronger. Every session.',
    description:
      'Every set adapts to beat your last. Precision lifting instrument with 10 progression systems, training-synced AI & barcode macros, camera/Polar HRV readiness, and 5-app CSV import.',
    url: 'https://jacked.coach/',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Surpass adaptive strength and hypertrophy instrument for iPhone' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Surpass — Get stronger. Every session.',
    description:
      'Every set adapts to beat your last. 10 progression systems, training-synced AI & barcode macros, camera/Polar HRV readiness, and 5-app CSV import.',
    images: ['/og-image.png'],
  },
}

const siteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Surpass',
  alternateName: ['Surpass', 'jacked.coach'],
  url: 'https://jacked.coach/',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://jacked.coach/blog/?search={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Surpass',
  url: 'https://jacked.coach/',
  logo: 'https://jacked.coach/icon-512.png',
  founder: {
    '@type': 'Person',
    name: "Donncha O'Toole",
    url: 'https://jacked.coach/about/',
  },
  sameAs: ['https://apps.apple.com/app/id6757132605'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    url: 'https://jacked.coach/support/',
  },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Surpass: Adaptive Strength & Hypertrophy',
  alternateName: ['Surpass', 'Surpass: Adaptive Hypertrophy Tracker'],
  operatingSystem: 'iOS 17 or later',
  applicationCategory: 'HealthApplication',
  description:
    'Get stronger. Every session. The fast gym log for iPhone that tells you the exact weight to beat — and why. Unlimited logging and barcode macro scanning included, with 10 progression models, AI meal photos, camera/Polar HRV readiness, live plate math, weekly muscle map, and CSV import from Hevy, Strong, FitNotes, JEFIT, and Boostcamp.',
  url: 'https://jacked.coach/',
  image: 'https://jacked.coach/icon-512.png',
  downloadUrl: 'https://apps.apple.com/app/id6757132605',
  installUrl: 'https://apps.apple.com/app/id6757132605',
  screenshot: [
    'https://jacked.coach/marketing/screens/surpass-web-01-640.webp',
    'https://jacked.coach/marketing/screens/surpass-web-02-640.webp',
    'https://jacked.coach/marketing/screens/surpass-web-03-640.webp',
    'https://jacked.coach/marketing/screens/surpass-web-04-640.webp',
    'https://jacked.coach/marketing/screens/surpass-web-05-640.webp',
    'https://jacked.coach/marketing/screens/surpass-web-06-640.webp',
  ],
  offers: [
    {
      '@type': 'Offer',
      name: 'Surpass Free',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    {
      '@type': 'Offer',
      name: 'Surpass Pro Monthly',
      price: '7.99',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    {
      '@type': 'Offer',
      name: 'Surpass Pro Annual',
      price: '39.99',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    {
      '@type': 'Offer',
      name: 'Surpass Pro Lifetime',
      price: '99.99',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  ],
  featureList: [
    'Adaptive next-set load and rep targets with plain-English rationale',
    '10 progression models including Adaptive Strength Peak, Doggcrapp (DC), 5/3/1, GZCLP, RP-style Mesocycle, Double Progression, Wave Loading, Top/Backoff Sets, Rep Ladder, and RIR-Based',
    'Built-in Macros & Protein tab synced to your training day with barcode scanning, AI meal photo/label logging, and Fix with AI',
    'Morning HRV & Autonomic Readiness via iPhone Camera Finger PPG, Polar H10 BLE, Apple Health fusion, Poincaré lab, and resonance breathing',
    'Custom keypad with live color-coded per-side bar plate calculator, on-device GPS gym calibration, and camera machine scanner',
    'Weekly muscle coverage map with priority targets and one-tap deloads',
    'Unlimited routines, barcode macro scanning, and workout history stored locally with private iCloud sync',
    'CSV import with full preview from Hevy, Strong, FitNotes, JEFIT, and Boostcamp',
    'Lock Screen and Dynamic Island rest timer that never interrupts music',
  ],
}

export default function Home() {
  return (
    <>
      <link rel="stylesheet" href={`/home.css?v=${HOME_CSS_VERSION}`} precedence="default" />
      <link
        rel="preload"
        as="image"
        type="image/avif"
        href="/marketing/screens/surpass-web-01-480.avif"
        imageSrcSet="/marketing/screens/surpass-web-01-320.avif 320w, /marketing/screens/surpass-web-01-480.avif 480w, /marketing/screens/surpass-web-01-640.avif 640w, /marketing/screens/surpass-web-01-960.avif 960w"
        imageSizes="(max-width: 760px) 72vw, 370px"
        fetchPriority="high"
        precedence="default"
      />
      <link
        rel="preload"
        as="image"
        type="image/avif"
        href="/marketing/hero-iron-1440.avif"
        imageSrcSet="/marketing/hero-iron-960.avif 960w, /marketing/hero-iron-1440.avif 1440w, /marketing/hero-iron-1920.avif 1920w"
        imageSizes="100vw"
        precedence="default"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <HomeClient />
    </>
  )
}
