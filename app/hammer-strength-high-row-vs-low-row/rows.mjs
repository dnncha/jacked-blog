import { exerciseById, libraryAppStoreUrl, sharePayloadFor } from '../library/libraryData.mjs'

export const comparisonPath = '/hammer-strength-high-row-vs-low-row/'
export const machines = [
  {
    id: 'hs_high_row', name: 'High row', model: 'high-row', start: 14,
    path: 'Reach up and forward. Pull down and back toward your upper ribs.',
    choice: 'Choose this if you already do a straight row and want a pull from higher up. Keep your torso steady as the handles rise again.',
  },
  {
    id: 'hs_low_row', name: 'Low row', model: 'low-row', start: 84,
    path: 'Reach low in front. Draw your elbows back close to your sides.',
    choice: 'Choose this if you already do pulldowns and want a row that starts below your ribs. Keep your chest against the pad as you finish.',
  },
  {
    id: 'hs_iso_lateral_row', name: 'Iso-Lateral Row', model: 'row', start: 49,
    path: 'Reach straight forward. Pull back toward your lower chest.',
    choice: 'Choose this for a more level pull. Set the seat so you can reach forward without lifting your chest from the support.',
  },
]

const options = [
  ...machines.map(({ id, name }) => ({ id, name, setup: 'Row machine and dumbbells' })),
  { id: 'cable_row', name: 'Cable station', setup: 'Low and high pulleys, a rope and a row handle' },
  { id: 'dumbbell_row', name: 'Dumbbells + bench', setup: 'Dumbbells and a bench · row both sides each set' },
]

export const workouts = options.map(({ id, name, setup }) => {
  const extras = id === 'cable_row' ? ['face_pull', 'cable_curl'] : ['rear_delt_fly', 'hammer_curl']
  const exercises = [id, ...extras].map((key, index) => {
    const lift = exerciseById[key]
    return {
      exerciseId: key, label: lift.name, sets: 2, repMin: lift.repMin, repMax: lift.repMax,
      rir: 2, rest: index === 0 ? 120 : 75,
    }
  })
  const plan = sharePayloadFor({
    id: 'row_session_' + id,
    shareTitle: exerciseById[id].name + ' workout',
    days: [{ name: setup, exercises }],
  })
  const campaign = 'ex_row_' + id
  return { id, name, plan, campaign, store: libraryAppStoreUrl(campaign) }
})
