const aliases = new Map(Object.entries({
  'bench press': 'barbell bench press', 'bench press (barbell)': 'barbell bench press',
  'squat (barbell)': 'barbell back squat', squat: 'barbell back squat',
  'deadlift (barbell)': 'conventional deadlift', 'row, seated': 'seated cable row',
  'seated row': 'seated cable row', 'cable row': 'seated cable row',
  'incline curl': 'dumbbell curl', 'leg curl': 'lying leg curl', 'calf raise': 'standing calf raise',
  'lateral raise (dumbbell)': 'lateral raise', 'overhead press (barbell)': 'overhead press',
  'lat pulldown (cable)': 'lat pulldown', 'leg press (machine)': 'leg press',
  'bicep curl (dumbbell)': 'dumbbell curl', 'bent over row (barbell)': 'barbell row'
}))

export function coverage(results, catalog) {
  const muscles = new Map()
  let matched = 0
  for (const lift of results) {
    const name = lift.name.toLowerCase()
    const primary = catalog.get(aliases.get(name) ?? name)
    if (!primary?.length) continue
    matched += lift.sets
    for (const muscle of primary) {
      const label = muscle.replace(/([A-Z])/g,' $1').toLowerCase()
      muscles.set(label,(muscles.get(label) ?? 0) + lift.sets)
    }
  }
  return { matched, groups: [...muscles].sort((a,b) => b[1]-a[1]) }
}

export function nextChecks(report) {
  const recent = report.results.filter(l => report.latest - l.time < 14 * 86400000)
  const priority = l => l.moreWork ? 0 : l.repeated ? 1 : l.delta < 0 ? 2 : l.delta === null ? 4 : 3
  const distinct = new Map()
  for (const lift of recent) {
    const key = priority(lift)
    if (!distinct.has(key)) distinct.set(key, lift)
  }
  return [...distinct.values()].sort((a,b) => priority(a)-priority(b)).slice(0,3).map(l => {
    const last = l.load + ' ' + l.label + ' × ' + l.count
    const action = l.moreWork ? 'You logged ' + l.daySets + ' sets instead of ' + l.previous.daySets + ', with ' + (l.delta === 0 ? 'the same reps' : 'fewer reps') + ' on your top set. Check whether the extra work came first.'
      : l.repeated ? 'Three matching top sets. Record rest time and reps left in reserve to see if the same set feels easier.'
      : l.delta < 0 ? 'Last time at this weight you got ' + l.previous.count + ' reps. Check rest, equipment and exercise order.'
      : l.delta === null ? 'Keep this as a baseline. Log the same variation and unit next time.'
      : 'If your rep range allows, see whether you can get ' + (l.count + 1) + ' reps at the same effort.'
    return { name:l.name, last, action }
  })
}

export function checklist(report) {
  return [report.sample ? 'Surpass · Example data' : 'Surpass · My next workout checks',
    ...nextChecks(report).map(l => '□ ' + l.name + ' · Last top set ' + l.last + '\n' + l.action),
    'https://jacked.coach/training-audit/'].join('\n\n')
}
