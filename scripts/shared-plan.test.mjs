import assert from 'node:assert/strict'
import { sharedPlanFunnel } from './acquisition-report.mjs'

const event = (event, time, installation_id = 'one', result = 'success') => ({
  event, properties: { time, installation_id, result, source: 'app_link', campaign: 'plan_share' },
})
const sample = [
  event('first_workout_completed', 3), event('purchase_completed', 4), event('trial_started', 4),
  event('plan_share_link_opened', 1), event('plan_share_imported', 2), event('plan_share_imported', 2),
  event('plan_share_link_opened', 3, 'two'), event('plan_share_imported', 2, 'two'),
  event('plan_share_imported', 4, 'two', 'rejected'), event('purchase_completed', 5, 'two'),
  event('plan_share_link_opened', 3, ''),
]
assert.deepEqual(sharedPlanFunnel(sample), { opened: 2, imported: 1, firstWorkout: 1, trial: 1, pro: 1, incomplete: 1 })
