'use client'

import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { encodeWorkout } from './workout.mjs'
import { campaignToken } from '../campaign.mjs'
import styles from './workout.module.css'

export default function WorkoutHandoff({ plan, campaign, label, calculated = false }) {
  if (!plan) return null
  return <Workout key={JSON.stringify(plan)} plan={plan} campaign={campaignToken(campaign)} label={label} calculated={calculated} />
}

function Workout({ plan, campaign, label, calculated }) {
  const [url, setUrl] = useState('')
  const day = plan.d[0]
  async function prepare() {
    try {
      const encoded = await encodeWorkout(plan, campaign)
      const preview = 'https://jacked.coach/workout/#' + encoded
      if (window.matchMedia('(max-width: 600px)').matches) location.assign(preview)
      else setUrl(preview)
      window.mixpanel?.track?.('workout_preview_created', { campaign, path: location.pathname })
    } catch {
      setUrl('error')
    }
  }
  return <section className={styles.card}>
    <div>
      <strong>FREE IPHONE WORKOUT</strong>
      <h2>{plan.t}</h2>
      <p>{plan.d.length > 1 ? `${day.n} · ${plan.d.length} workouts included` : day.n}</p>
      <ol>{day.x.map(line => <li key={line}>{line}</li>)}</ol>
      {calculated && <p>Reps and rest copy into your template. Any weights and warm-ups stay in the headings for reference. Enter the load when you train.</p>}
      {url && url !== 'error'
        ? <a className={styles.button} href={url}>Preview and open in Surpass →</a>
        : <button className={styles.button} type="button" onClick={prepare}>{label}</button>}
      {url === 'error' && <p role="alert">Couldn’t create the link. Try again in Safari.</p>}
      {url && url !== 'error' && <p role="status">Open the preview on iPhone or scan the code. Anyone with the link can see this workout.</p>}
    </div>
    {url && url !== 'error' && <QRCodeSVG className={styles.qr} value={url} size={280} marginSize={4} title="Scan to preview on iPhone" />}
  </section>
}
