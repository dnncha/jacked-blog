import { parseCsvRows } from '../tools/calculators.mjs'

const months = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ')

function sessionDate(value) {
  const iso = /^(\d{4})-(\d{2})-(\d{2})(?:[ T]|$)/.exec(value)
  const named = /^(\d{1,2}) ([a-z]{3}) (\d{4})(?:,| |$)/i.exec(value)
  if (!iso && !named) return null
  const [year, month, day] = iso ? iso.slice(1).map(Number) :
    [+named[3], months.indexOf(named[2].toLowerCase()) + 1, +named[1]]
  const time = Date.UTC(year, month - 1, day)
  const date = new Date(time)
  if (year < 1970 || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day || time > Date.now() + 86400000) return null
  return time
}

export function audit(text, defaultUnit = '') {
  const firstLine = text.split(/[\r\n]/, 1)[0]
  const delimiter = firstLine.includes(';') ? ';' : firstLine.includes('\t') ? '\t' : ','
  const [header = [], ...rows] = parseCsvRows(text, delimiter, true)
  const keys = header.map(k => k.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/_$/, ''))
  const find = (...names) => keys.findIndex(k => names.includes(k))
  const date = find('start_time','date')
  const exercise = find('exercise_title','exercise_name')
  const weight = find('weight_kg','weight_lbs','weight_lb','weight')
  const reps = find('reps')
  const type = find('set_type','set_order')
  const unit = find('weight_unit')
  if ([date, exercise, weight, reps].includes(-1)) throw new Error('Choose a Hevy or Strong workout CSV with dates, exercises, weights and reps.')
  const loadUnit = keys[weight].split('_')[1]
  const sets = []
  let latest = -Infinity
  let needsUnit = false
  for (const row of rows) {
    if (row.length !== header.length || /^(w|warm[- ]?up|d|drop(?:set)?)$/i.test(row[type]?.trim())) continue
    const time = sessionDate(row[date].trim())
    const name = row[exercise].trim()
    const load = Number(row[weight].replace(',', '.'))
    const count = Number(row[reps])
    if (time === null || !name || !Number.isFinite(load) || load <= 0 || !Number.isSafeInteger(count) || count < 1) continue
    const raw = loadUnit || row[unit]?.trim().toLowerCase() || defaultUnit
    if (!raw) { needsUnit = true; continue }
    if (!/^(kgs?|lbs?)$/.test(raw)) continue
    const label = raw.startsWith('kg') ? 'kg' : 'lb'
    sets.push({time, name, load, count, label})
    latest = Math.max(latest, time)
  }
  if (needsUnit) return { needsUnit }
  if (!sets.length) throw new Error('No dated sets with a positive weight and rep count found. Try a full workout export in kg or lb.')
  const days = new Set()
  const lifts = new Map()
  const weeks = Array(12).fill(0)
  let total = 0
  for (const set of sets) {
    if (latest - set.time >= 84 * 86400000) continue
    weeks[11 - Math.floor((latest - set.time) / (7 * 86400000))]++
    days.add(set.time)
    total++
    const key = JSON.stringify([set.name, set.label])
    if (!lifts.has(key)) lifts.set(key, new Map())
    const byDay = lifts.get(key)
    set.daySets = (byDay.get(set.time)?.daySets ?? 0) + 1
    const previous = byDay.get(set.time)
    if (!previous || previous.load < set.load || (previous.load === set.load && previous.count < set.count)) byDay.set(set.time, set)
    else previous.daySets = set.daySets
  }
  const results = Array.from(lifts.values(), history => {
    const ordered = [...history.values()].sort((a,b) => b.time - a.time)
    const current = ordered[0]
    const matches = ordered.filter(set => set.load === current.load)
    const delta = matches.length > 1 ? current.count - matches[1].count : null
    const repeated = matches.length >= 3 && matches.slice(0,3).every(set => set.count === current.count)
    const sets = ordered.reduce((sum, day) => sum + day.daySets, 0)
    const moreWork = delta !== null && delta <= 0 && current.daySets > matches[1].daySets
    return { ...current, sets, moreWork, delta, repeated, previous: matches[1], days: ordered.length }
  }).sort((a,b) => b.time - a.time || b.days - a.days || a.name.localeCompare(b.name))
  return { days: days.size, total, latest, weeks, results, excluded: rows.length - total }
}

export const example = ['Date,Exercise Name,Weight,Weight Unit,Reps',
  '2026-01-05,Bench press,80,kg,8','2026-01-12,Bench press,80,kg,8','2026-01-19,Bench press,80,kg,8',
  '2026-01-12,Seated row,55,kg,9','2026-01-19,Seated row,55,kg,11','2026-01-19,Incline curl,12,kg,10'].join('\n')

export function demoLog() {
  const rows = ['Date,Exercise Name,Weight,Weight Unit,Reps']
  const lifts = [
    [['Bench press',80],['Seated row',55],['Incline curl',12]],
    [['Squat',100],['Leg curl',45],['Calf raise',60]],
    [['Overhead press',40],['Cable row',50],['Lateral raise',8]]
  ]
  for (let week=0; week<12; week++) {
    for (const [day, exercises] of lifts.entries()) {
      if (week === 5 && day === 2) continue
      const date = new Date(Date.UTC(2026,0,5 + week*7 + day*2)).toISOString().slice(0,10)
      for (const [index,[name,weight]] of exercises.entries()) {
        const reps = index === 0 ? Math.min(8,5+Math.floor(week/2)) : 8 + (week+index)%4
        const sets = week === 5 ? 2 : 3 + Number(week%3 === 2 && index === 0)
        for (let set=0; set<sets; set++) rows.push([date,name,weight,'kg',reps-set].join(','))
      }
    }
  }
  return rows.join('\n')
}
