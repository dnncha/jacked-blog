'use client'

import { useState } from 'react'
import { audit, demoLog } from './audit.mjs'
import { coverage, nextChecks, checklist } from './review.mjs'
import ShareCard from './ShareCard'
import s from './audit.module.css'

const day = value => new Date(value).toISOString().slice(0,10)

function event(action, sample) {
  try {
    window.mixpanel?.track?.('training_audit_' + action, { source: sample ? 'sample' : 'file' })
  } catch {}
}

function insight(lift) {
  if (lift.repeated) return 'Same result three times. Compare your rest and effort before changing the load.'
  if (lift.delta === null) return 'First comparison point at this load. Log effort next time too.'
  if (lift.delta > 0) return 'More reps at the same weight. Check whether you reached the top of your rep range.'
  if (lift.delta < 0) return 'Fewer reps this time. Check whether rest, exercise order or equipment changed.'
  return 'Matched your last result. If your plan allows, aim for one more rep at the same effort.'
}

export default function Report({ muscles }) {
  const [report, setReport] = useState(null)
  const [pending, setPending] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [limit, setLimit] = useState(6)
  const [copied, setCopied] = useState('')
  const [filter, setFilter] = useState('All')
  function reset() {
    setPending(null)
    setReport(null)
    setError('')
    setCopied('')
    setFilter('All')
    setLimit(6)
  }
  async function run(file, unit) {
    reset()
    setBusy(true)
    const sample = !file
    if (!unit) event('started', sample)
    try {
      if (file && file.size > 5000000) throw new Error('Choose a CSV smaller than 5 MB.')
      const result = audit(file ? await file.text() : demoLog(), unit)
      if (result.needsUnit) { setPending(file); return }
      setReport({ ...result, sample })
      event('completed', sample)
    } catch (e) {
      setError(e instanceof DOMException ? 'Could not open this file. Save it locally and try again.' : e.message)
      event('failed', sample)
    } finally { setBusy(false) }
  }
  const gains = report?.results.filter(r => r.delta > 0).length
  const repeats = report?.results.filter(r => r.repeated).length
  const visible = report?.results.filter(lift => filter === 'All' || (filter === 'Gains' ? lift.delta > 0 : filter === 'More sets, no rep gain' ? lift.moreWork : lift.repeated))
  const extra = report?.results.filter(l => l.moreWork).length
  const breakdown = report && coverage(report.results, new Map(muscles))
  const campaign = report?.sample ? 'audit_demo' : 'audit_report'
  function saveChecklist() {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([checklist(report)], { type:'text/plain;charset=utf-8' }))
    link.download = 'surpass-checklist.txt'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 60000)
    event('checklist_requested', report.sample)
  }
  async function copy() {
    const text = `My training audit · ${report.days} lifting ${report.days === 1 ? 'day' : 'days'} · ${report.total} weighted ${report.total === 1 ? 'set' : 'sets'} · ${gains} ${gains === 1 ? 'lift' : 'lifts'} with rep gains at the same weight. https://jacked.coach/training-audit/`
    try {
      await navigator.clipboard.writeText(text)
      setCopied('Summary copied')
      event('copied', false)
    } catch { setCopied(text) }
  }
  return <>
    <div className={s.actions}>
      <label className={s.primary}>Choose workout CSV<input type="file" accept=".csv,text/csv,text/plain" disabled={busy} onChange={e => {
        const file = e.target.files[0]
        e.target.value = ''
        if (file) run(file)
      }} /></label>
      <button disabled={busy} onClick={() => run(null)}>Try example data</button>
    </div>
    <details>
      <summary>Check the analyser with two sample logs</summary>
      <p>Download the <a href="/samples/hevy-example.csv" download>Hevy example</a> or <a href="/samples/strong-example.csv" download>Strong example</a> and open it above. Choose kg for Strong. Both contain the same five fictional rows on two dates. One warm-up is excluded. Bench press improves from 8 to 9 at 80 kg and the row stays at 9 at 55 kg.</p>
      <p>The report compares your heaviest set per day, breaking ties by reps. It looks back for the same load and unit. A heavier set on a different day can hide a lighter set at the same weight.</p>
    </details>
    {busy && <p role="status">Reading sets…</p>}
    {error && <p role="alert">{error}</p>}
    {pending && <section><h2>Which unit is missing?</h2><p>Choose the unit for all unlabelled weights in this file.</p>
      <div className={s.actions}>{['kg','lb'].map(u => <button key={u} onClick={() => run(pending,u)}>{u}</button>)}<button onClick={reset}>Cancel</button></div></section>}
    {report && <section aria-label="Training report" className={s.report}>
      <div role="status">
        <small>{report.sample ? 'EXAMPLE DATA' : 'YOUR REPORT'} · 12 WEEKS ENDING {day(report.latest)}</small>
        <h2>{report.days} lifting {report.days === 1 ? 'day' : 'days'} · {report.total} weighted {report.total === 1 ? 'set' : 'sets'}</h2>
        <p>{gains} {gains === 1 ? 'lift' : 'lifts'} gained reps · {repeats} repeated three times · {report.excluded} {report.excluded === 1 ? 'row' : 'rows'} excluded</p>
      </div>
      <section className={s.next}>
        <h2>Next time you train</h2>
        <p>Checks for lifts from the last 14 days of this log. Use them when each lift comes up in your plan.</p>
        {nextChecks(report).map(lift => <article key={lift.name + lift.last}>
          <strong>{lift.name}</strong>
          <div className={s.line}>Last top set <span>{lift.last}</span></div>
          <p>{lift.action}</p>
        </article>)}
        <button onClick={saveChecklist}>Save checklist with lift names</button>
      </section>
      <div className={s.next}>
        <h2>Take your log to the gym</h2>
        <p>{report.sample ? 'Try your own file above or start with a routine in Surpass.' : 'Open Surpass on iPhone, choose Import and select your original file.'} Logging is free. Surpass Pro suggests weights and reps. Your file won’t transfer automatically.</p>
        <a className={s.primary} data-app-store-placement="audit_result" data-app-store-campaign={campaign} href={`https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=${campaign}&mt=8&ppid=17c620c3-741d-4a4e-9cbb-67c365eec41c`}>Get Surpass for iPhone ↗</a>
      </div>
      <h2>Which muscles did you log?</h2>
      <p>Matched {breakdown.matched} of {report.total} sets by exercise name. Each set counts for every primary muscle listed for that lift. Unmatched names and unweighted work can leave gaps.</p>
      {breakdown.groups.map(([name,count]) => <div key={name} className={s.muscle}>
        <span>{name}</span><meter aria-label={name + ' sets'} min="0" max={breakdown.groups[0][1]} value={count} /><b>{count}</b>
      </div>)}
      <ShareCard report={report} track={event} />
      <h2>Compare your top sets</h2>
      {extra > 0 && <p>On {extra} {extra === 1 ? 'lift you logged' : 'lifts you logged'} more sets in a day without beating your previous top set at the same weight. Extra sets can still be useful.</p>}
      <div className={s.filters} role="group" aria-label="Filter lifts">
        {Object.entries({All:report.results.length,Gains:gains,'Repeated 3×':repeats,'More sets, no rep gain':extra}).map(([name,count]) =>
          count > 0 && <button key={name} aria-pressed={filter === name} onClick={() => {
            setFilter(name)
            setLimit(6)
          }}>{name} ({count})</button>
        )}
      </div>
      {visible.slice(0,limit).map(lift => <article key={lift.name + ':' + lift.label}>
        <strong>{lift.name}</strong>
        <div className={s.line}><b>{lift.load} {lift.label} × {lift.count}</b>
          {lift.previous && <span>{lift.delta > 0 ? '+' : ''}{lift.delta} {Math.abs(lift.delta) === 1 ? 'rep' : 'reps'}</span>}</div>
        <small>{day(lift.time)}{lift.previous && ` · Previously ${lift.previous.count} reps on ${day(lift.previous.time)}`}</small>
        {lift.previous && <div className={s.line}>Sets that day · all loads <span>{lift.previous.daySets} → {lift.daySets}</span></div>}
        <p>{insight(lift)}</p>
      </article>)}
      {limit < visible.length && <button onClick={() => setLimit(limit + 10)}>Show more lifts</button>}
      <div className={s.actions}>
        {!report.sample && <button onClick={copy}>Copy summary without lift names</button>}
        <button onClick={reset}>Clear report</button>
      </div>
      {copied && <p role="status">{copied}</p>}
    </section>}
  </>
}
