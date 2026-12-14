'use client'

import { useState } from 'react'
import s from './study.module.css'

const APA_CITATION =
  "O'Toole, D. (2026). What Muscles Do Women Find Most Attractive on Men? A Cross-Paradigm Meta-Analysis of 19 Peer-Reviewed Studies. Surpass Research Lab. https://jacked.coach/most-attractive-male-muscles/"

export default function CitationBox() {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(APA_CITATION)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className={s.callout} id="cite-this-study">
      <p className={s.calloutTitle}>Cite or Download the Meta-Analysis Dataset</p>
      <p style={{ marginBottom: 12 }}>{APA_CITATION}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <button
          type="button"
          onClick={handleCopy}
          className={s.segBtnActive}
          style={{ border: '1px solid #0f1115' }}
        >
          {copied ? 'Citation copied' : 'Copy APA citation'}
        </button>
        <a
          href="/most-attractive-male-muscles-data.csv"
          download
          className={s.blueprintLink}
          style={{ alignSelf: 'center' }}
        >
          Download 14-muscle CSV
        </a>
        <a
          href="/most-attractive-male-muscles-data.json"
          download
          className={s.blueprintLink}
          style={{ alignSelf: 'center' }}
        >
          Download full JSON dataset
        </a>
      </div>
    </div>
  )
}
