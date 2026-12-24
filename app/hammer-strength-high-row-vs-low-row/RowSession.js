'use client'

import { useState } from 'react'
import WorkoutHandoff from '../plan/WorkoutHandoff'
import styles from './rows.module.css'

export default function RowSession({ workouts }) {
  const [selected, setSelected] = useState(workouts[0].id)
  const { plan, campaign, store } = workouts.find(({ id }) => id === selected)
  return (
    <section className={styles.session}>
      <h2>Build a pull workout</h2>
      <p>Pick the equipment you have. Leave about two reps in reserve on each set. Rest two minutes after rows and 75 seconds after the other lifts.</p>
      <fieldset className={styles.options}>
        <legend>What can you use today?</legend>
        {workouts.map(({ id, name }) => (
          <label key={id}>
            <input type="radio" name="row" value={id} checked={selected === id} onChange={() => setSelected(id)} />
            {name}
          </label>
        ))}
      </fieldset>
      <div aria-live="polite">
        <WorkoutHandoff plan={plan} campaign={campaign} label="Preview this workout on iPhone" />
      </div>
      <p>Keep this session in your log and compare your next set with the last one. <a href={store} data-global-cta={campaign} data-app-store-placement="row_comparison">Get Surpass for iPhone</a></p>
    </section>
  )
}
