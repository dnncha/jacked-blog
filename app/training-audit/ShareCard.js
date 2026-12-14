'use client'

import { useEffect, useRef, useState } from 'react'
import { cardStats, paintCard } from './card.mjs'
import s from './audit.module.css'

export default function ShareCard({report, track}) {
  const canvas = useRef(null)
  const [image, setImage] = useState(null)
  const [message, setMessage] = useState('')
  useEffect(() => {
    let active = true
    let url
    const node = canvas.current
    const ctx = node.getContext('2d')
    if (!ctx) {
      setMessage('Image preview unavailable in this browser.')
      return
    }
    paintCard(ctx, cardStats(report))
    node.toBlob(blob => {
      if (!active) return
      if (!blob) {
        setMessage('Could not create an image. Try copying the summary instead.')
        return
      }
      url = URL.createObjectURL(blob)
      const files = [new File([blob], 'surpass-training.png', {type:'image/png'})]
      setImage({url, files, shareable: navigator.canShare?.({files}) && !!navigator.share})
    }, 'image/png')
    return () => {
      active = false
      if (url) URL.revokeObjectURL(url)
    }
  }, [report])
  async function share() {
    try {
      await navigator.share({files:image.files})
      track('shared', report.sample)
    } catch (error) {
      if (error.name !== 'AbortError') setMessage('Sharing unavailable. Save the image instead.')
    }
  }
  return <div className={s.card}>
    <canvas ref={canvas} width="1080" height="1350" role="img" aria-label={'Weekly weighted sets, oldest first — '+report.weeks.join(', ')} />
    <div>
      <h2>Your 12-week card</h2>
      <p>Only totals and weekly set counts appear on the card. Exercise names, weights and dates stay private.</p>
      <div className={s.actions}>
        {image?.shareable && <button onClick={share}>Share image</button>}
        {image && <a className={s.primary} download="surpass-training.png" href={image.url} onClick={() => track('download_clicked', report.sample)}>Save image</a>}
      </div>
      {message && <p role="status">{message}</p>}
    </div>
  </div>
}
