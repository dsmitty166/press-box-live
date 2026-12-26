# V11 — the ball on the field (2026-12-26)

A live game's details ("On the field") now draw the field, like Gridiron Live's: a football at the ball's spot, a yellow line at the first-down marker, and the end zones in the teams' colours. The away team's goal is on the left and the home team's on the right, the same sides as the scores above.

- It's hidden when there's no spot to show: at halftime, before a kickoff and after a score.
- The position comes from the scoreboard's `situation.yardLine`, which the app already received.

Changed: `components/GameDetail.tsx`, `services/espnService.ts` and `types.ts` (`ballAt`, `distance`), `index.css`.

Tested locally: `tsc --noEmit` and `npm run build` pass; `yardLine` compared with ESPN's own text on 2,392 plays from 16 games, with no differences; the drawn position measured in headless Chrome (both directions, goal to go, midfield, a kickoff, a phone-sized screen in dark mode) and on two games live at the time.

Deploy: `deploy/push.sh ncaaf`.
