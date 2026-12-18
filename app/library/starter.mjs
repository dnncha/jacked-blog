import { exerciseById, exercisesForMuscle, muscleName, sharePayloadFor } from './libraryData.mjs'

const shoulder = ['overhead_press', 'lateral_raise', 'rear_delt_fly']
const routines = {
  chest: ['barbell_bench_press', 'incline_dumbbell_press', 'cable_fly'],
  back: ['lat_pulldown', 'cable_row', 'rear_delt_fly'],
  deltsFront: shoulder, deltsSide: shoulder, deltsRear: shoulder,
  traps: ['barbell_row', 'shrugs', 'face_pull'],
  biceps: ['lat_pulldown', 'barbell_curl', 'hammer_curl'],
  triceps: ['close_grip_bench', 'tricep_pushdown', 'skull_crusher'],
  forearms: ['cable_row', 'hammer_curl', 'wrist_curl'],
  abs: ['goblet_squat', 'cable_crunch', 'reverse_lunge'],
  quads: ['barbell_squat', 'walking_lunge', 'leg_extension'],
  hamstrings: ['romanian_deadlift', 'lying_leg_curl', 'hip_thrust'],
  glutes: ['hip_thrust', 'reverse_lunge', 'dumbbell_rdl'],
  adductors: ['goblet_squat', 'leg_press'],
  calves: ['leg_press', 'calf_raise_db', 'calf_raise_bw'],
}

export function starter(key, focus) {
  const base = routines[key].map(id => exerciseById[id])
  const anchor = focus || base.find(e => e.primary.includes(key)) || exercisesForMuscle(key).primary[0]
  const selected = [anchor, ...base.filter(e => e.id !== anchor.id)]
  if (selected.length > 3) {
    const replace = base.find(e => e.pattern === anchor.pattern) || base[1]
    selected.splice(selected.indexOf(replace, 1), 1)
  }
  selected.sort((a, b) => Number(b.isCompound) - Number(a.isCompound))
  const exercises = selected.map(e => ({
    exerciseId: e.id, label: e.name, sets: 2, repMin: e.repMin, repMax: e.repMax,
    rir: e.rir, rest: e.isCompound ? 120 : 75,
  }))
  return sharePayloadFor({
    id: 'starter_' + key + '_' + anchor.id,
    shareTitle: muscleName(key) + ' workout',
    days: [{ name: 'One session · leave room for ' + [...new Set(exercises.map(e => e.rir))].sort().join(' or ') + ' more reps', exercises }],
  })
}
