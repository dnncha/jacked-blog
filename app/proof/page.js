import { Suspense } from 'react'
import ProofClient from './proof.client'

export const metadata = {
  title: { absolute: 'Workout Proof | Racked' },
  description: 'A public workout receipt shared from Racked.',
  robots: {
    index: false,
    follow: false,
  },
}

function LoadingProof() {
  return (
    <main className="proof-shell" aria-busy="true">
      <section className="proof-card proof-state-card">
        <p className="proof-kicker">RACKED PROOF</p>
        <h1>Opening receipt…</h1>
      </section>
    </main>
  )
}

export default function ProofPage() {
  return (
    <Suspense fallback={<LoadingProof />}>
      <ProofClient />
    </Suspense>
  )
}
