# Feedback net

Run `node scripts/recovery.test.mjs` for the parser and calculator checks. The full `npm test` gate includes both.

## Signals by tier

| Tier | Signal | Command | Runs | Time | Status |
|---|---|---|---|---|---|
| inner | CSV and lift checks | `node scripts/recovery.test.mjs` | inner, gate | <1 s | honest |
| gate | Citation label and identifier pairs | `node scripts/check-citations.mjs` | gate | <1 s | honest |

## Escape log

| Date | Symptom | Root cause | Class | Caught by | Fixed (+siblings) | Class guard | Rung | Time to red | Proved |
|---|---|---|---|---|---|---|---|---|---|
| 2026-12-18 | Hevy preview counted two workouts as one | Separate header parser missed start_time and truncated timestamps | CSV session identity | Paired export fixtures | Shared header and session parser for Hevy, Strong and general CSV checks | scripts/recovery.test.mjs checks both exports and multiple sessions on one date | 2 deleted path | <1 s | red on original and truncated-date mutant, green on shared parser |
