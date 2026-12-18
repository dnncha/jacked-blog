'use client'

import { useState } from 'react'
import { estimateE1RM, roundToIncrement } from './calculators.mjs'

export default function StrengthHistory({ values, result }) {
  const [history, setHistory] = useState([])
  const [previous, setPrevious] = useState({ weight: '', reps: '', rir: '0' })
  const valid = Number(previous.weight) > 0 && Number.isInteger(Number(previous.reps)) && Number(previous.reps) > 0 && Number(previous.reps) + Number(previous.rir) <= 15 && previous.rir !== '' && Number(previous.rir) >= 0 && Number(previous.rir) <= 5
  const estimate = valid ? (Number(previous.reps) + Number(previous.rir) === 1
    ? roundToIncrement(Number(previous.weight), values.increment)
    : estimateE1RM({ ...previous, increment: values.increment }).rounded) : null
  const series = [...history, ...(valid ? [estimate] : []), result.estimated1RM]
  const max = Math.max(...series, 1)
  const delta = Number((series.at(-1) - series[0]).toFixed(2))
  return <section style={{ marginTop: 24 }}>
    <h3>Compare your own sets</h3>
    <p>Use the same lift, equipment and range of motion. Enter earlier sessions from oldest to newest. Your entries stay on this page and clear when you change lifts or units.</p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      {Object.entries({ weight: 'Load (' + values.units + ')', reps: 'Reps', rir: 'Reps left' }).map(([key, label]) =>
        <label key={key} className="tool-field" style={{ flex: '1 1 80px', minWidth: 0 }}>
          <span>{label}</span>
          <input type="number" step={key === 'reps' ? 1 : 'any'} min={key === 'rir' ? 0 : 0.01} name={'prior-' + key} value={previous[key]} onChange={event => setPrevious({ ...previous, [key]: event.target.value })} />
        </label>)}
    </div>
    <p className="tool-muted">Use up to 15 reps including reps left. Enter 0–5 reps left.</p>
    <button className="tool-secondary" type="button" disabled={!valid} onClick={() => {
      setHistory([...history, estimate])
      setPrevious({ weight: '', reps: '', rir: '0' })
    }}>Keep set and add another</button>
    {history.length > 0 && <button className="tool-secondary" type="button" onClick={() => setHistory(history.slice(0, -1))}>Undo</button>}
    <figure style={{ margin: '18px 0' }}>
      <figcaption>Estimated one-rep max · {values.units}</figcaption>
      {series.map((value, i) => <div key={i} style={{ display: 'grid', gridTemplateColumns: '4em 1fr 4em', gap: 8, alignItems: 'center', marginTop: 8 }}>
        <span>{i === series.length - 1 ? 'Now' : 'Set ' + (i + 1)}</span>
        <span style={{ width: value / max * 100 + '%', height: 12, borderRadius: 4, background: i === series.length - 1 ? '#ffd60a' : '#9da6b5' }} />
        <span>{value}</span>
      </div>)}
      <p aria-live="polite">{series.length > 1 && (delta === 0 ? 'Same rounded estimate as your first set.' : (delta > 0 ? '+' : '') + delta + ' ' + values.units + ' since your first set. Small differences can reflect rounding or effort estimates.')}</p>
    </figure>
    <a href="/training-audit/">Compare a Hevy or Strong log instead →</a>
  </section>
}
