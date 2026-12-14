export function cardStats(report) {
  return {
    days: report.days,
    total: report.total,
    weeks: report.weeks,
    gains: report.results.filter(lift => lift.delta > 0).length,
    comparable: report.results.filter(lift => lift.delta !== null).length,
    sample: report.sample === true
  }
}

export function paintCard(ctx, stats) {
  const gold = '#ffcb47'
  const white = '#f6f7fa'
  const muted = '#b3bdcc'
  function rect(x,y,w,h,color) {
    ctx.fillStyle = color
    ctx.fillRect(x,y,w,h)
  }
  function text(value,x,y,size,color=white,width=930) {
    ctx.fillStyle = color
    ctx.font = 'bold ' + size + 'px Arial, sans-serif'
    ctx.fillText(value,x,y,width)
  }
  rect(0,0,1080,1350,'#0c0e12')
  for (let i=0;i<3;i++) {
    ctx.save()
    ctx.translate(73+i*25,72)
    ctx.transform(1,0,-0.36,1,0,0)
    rect(0,0,16,46,gold)
    ctx.restore()
  }
  text('SURPASS',165,111,42)
  text(stats.sample ? 'EXAMPLE DATA' : 'TRAINING LOG',715,110,34,gold)
  rect(72,166,936,2,'#363d46')
  text('12 weeks of lifting',72,284,94)
  text(stats.days,72,476,156,gold)
  text(stats.total,540,476,156,white,460)
  text('LIFTING DAYS',72,538,34,muted)
  text('WEIGHTED SETS',540,538,34,muted)
  text('Sets per week',72,659,46)
  const peak = Math.max(...stats.weeks,1)
  stats.weeks.forEach((sets,i) => {
    const x = 72+i*79
    const height = Math.round(220*sets/peak)
    rect(x,954-height,64,Math.max(3,height),sets ? gold : '#515967')
    if (sets) text(sets,x,937-height,30,white,64)
  })
  text('12 WEEKS AGO',72,1014,30,muted)
  text('LATEST',880,1014,30,muted)
  rect(72,1060,936,2,'#363d46')
  text(stats.comparable ? stats.gains + ' of ' + stats.comparable + ' comparable lifts gained reps' : 'First results at these weights',72,1145,48)
  text('Compare your lifts at jacked.coach/training-audit',72,1260,38,gold)
}
