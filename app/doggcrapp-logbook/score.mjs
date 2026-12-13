export function score(parts, last) {
  const valid = value => /^[1-9]\d?$/.test(value)
  if (parts.length !== 3 || parts.some(value => value && !valid(value)) || (last && !/^[1-9]\d{0,2}$/.test(last))) return null
  const total = parts.reduce((sum, value) => sum + Number(value), 0)
  const complete = parts.every(valid)
  const delta = last ? total - Number(last) : null
  let message = complete ? 'First result' : 'Reps so far'
  if (last) {
    if (delta > 0) message = '+' + delta + ' vs last time'
    else if (!complete) message = (1 - delta) + ' to beat last time'
    else message = delta === 0 ? 'Matched last time' : Math.abs(delta) + ' fewer than last time'
  }
  return { total, complete, message }
}
