import LegalPage from '../components/LegalPage'

export const metadata = {
  robots: { index: false, follow: true },
  title: 'Terms of Service',
  description: 'Terms of Service for Surpass, the iPhone hypertrophy workout logger and training coach.',
  alternates: {
    canonical: 'https://jacked.coach/terms/',
  },
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="Last updated: December 26, 2026"
      intro="By downloading, installing, or using Surpass, you agree to these terms. If you do not agree, do not use the app."
    >
      <h2>Description of service</h2>
      <p>Surpass is provided by Donncha O’Toole, trading as North Atlantic Works in Ireland.</p>
      <p>
        Surpass is a strength and hypertrophy training app that helps you plan workouts, log sets, track progression, estimate daily nutrition and macros, view HRV readiness trends, and manage training volume.
      </p>

      <h2>Use of the app</h2>
      <p>
        You agree to use Surpass for personal fitness tracking and training support. You must be at least 13 years old to use the app.
      </p>

      <h2>Health disclaimer</h2>
      <p>
        Surpass is a fitness and wellness tracking tool, not a medical device. Training targets, AI nutrition estimates, and HRV readiness readings are algorithmically generated from logged data and should not be treated as medical advice or clinical diagnosis.
      </p>
      <ul>
        <li>Consult a qualified healthcare professional before starting a new exercise program.</li>
        <li>Stop exercising if you experience pain, dizziness, or unusual discomfort.</li>
        <li>You are responsible for your training decisions, exercise technique, and loading choices.</li>
      </ul>

      <h2>Your data</h2>
      <p>
        You own your workout data. See the <a href="/privacy/">Privacy Policy</a> for details on local storage, Apple Health, exports, data handling, and the upcoming opt-in Surpass Research Lab architecture.
      </p>

      <h2>In-app purchases</h2>
      <p>
        Surpass is free to download. Surpass Pro is an optional auto-renewing subscription sold through Apple&apos;s In-App Purchase system. The price, billing period and any free trial are shown in the app before you confirm, and Apple charges your Apple ID.
      </p>
      <ul>
        <li>Your subscription renews automatically unless you cancel it at least 24 hours before the end of the current period.</li>
        <li>If you cancel during a free trial at least 24 hours before it ends, you are not charged.</li>
        <li>Manage or cancel in iOS Settings &gt; your name &gt; Subscriptions. Access continues until the end of the period you paid for.</li>
        <li>Refunds are handled by Apple under its policies. You can ask at reportaproblem.apple.com.</li>
        <li>Your use of the app is also subject to Apple&apos;s Licensed Application End User License Agreement.</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>
        The app, site, design, code, algorithms, and written content are protected by copyright and other intellectual property laws. You may not copy, modify, distribute, or reverse engineer any part of the app except where permitted by law.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, Surpass and its developers are not liable for indirect, incidental, special, consequential, or punitive damages arising from use of the app.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of Ireland. Any disputes arising from these terms shall be resolved in the courts of Ireland.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href="mailto:support@jacked.coach">support@jacked.coach</a>.
      </p>
    </LegalPage>
  )
}
