'use client'

import { useState } from 'react'
import { score } from './score.mjs'
import s from './counter.module.css'
import ui from '../training-audit/audit.module.css'

export default function Counter() {
  const [last, setLast] = useState('')
  const [parts, setParts] = useState(['','',''])
  const [status, setStatus] = useState('')
  const result = score(parts, last)
  const summary = result?.complete ? parts.join(' + ') + ' = ' + result.total + ' reps' + (last ? ' · ' + result.message : '') + '\nhttps://jacked.coach/doggcrapp-logbook/' : ''
  async function share() {
    try {
      if (navigator.share) await navigator.share({text:summary})
      else {
        await navigator.clipboard.writeText(summary)
        setStatus('Result copied')
      }
    } catch (error) {
      if (error.name !== 'AbortError') setStatus(summary)
    }
  }
  return <section className={s.panel} aria-label="Rest-pause calculator" onChange={() => setStatus('')}>
    <label className={s.last}>Last total at this weight<input inputMode="numeric" placeholder="Optional" maxLength={3} value={last} onChange={e => setLast(e.target.value)} /></label>
    <div className={s.parts}>{parts.map((value,i) => <label key={i}>Part {i+1}
      <input inputMode="numeric" maxLength={2} placeholder="–" value={value} onChange={e => setParts(parts.map((n,j) => i === j ? e.target.value : n))} />
    </label>)}</div>
    <div className={s.result} role="status">{result ? <><strong>{result.total} reps</strong><span>{result.message}</span></> : 'Use whole reps from 1 to 99 for each part and a positive whole total.'}</div>
    <div className={ui.actions}>
      {summary && <button onClick={share}>Share result</button>}
      {!last && !parts.some(Boolean) ? <button onClick={() => {setLast('13');setParts(['8','4','2'])}}>Try 8 + 4 + 2</button> :
        <button onClick={() => {setParts(['','','']);setLast('');setStatus('')}}>Clear</button>}
    </div>
    {status && <p role="status">{status}</p>}
  </section>
}
