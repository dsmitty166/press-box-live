# V12 — the field stays on screen, and the red zone is highlighted (2026-12-26)

**Fixed: the field kept disappearing.** V11 drew it only when ESPN said which team had the ball, which it often doesn't. Now a live game's details always show the field, except at halftime:

- **After a kickoff** ESPN leaves out which team has the ball. The app took that to mean there was no ball to show; now it uses the receiving team, from the last play.
- **After a score** the ball is on the goal line, then on the kicking team's 35.
- **In a timeout** ESPN's yard line for college games is wrong (it matched the play before in 28 of 117 timeouts), so the ball stays where it was before the timeout.
- **At the end of a half** the field shows without a ball until the next kickoff. The same if you open the page during a timeout, until the next play.

**The red zone is a highlight,** like the one for a score, but red:

- The team's row on its card, with RED ZONE under its name. It lasts as long as the team is in there.
- In the details, RED ZONE under the team's score, and that end of the field in red.
- **Red zone:** worked out from the ball's spot, 20 yards or less to go, instead of ESPN's flag. ESPN keeps that flag on after a touchdown.
- A team's score highlight comes first when it has both.

Changed: `utils/ballSpot.ts` (new), `services/espnService.ts` and `types.ts` (`Situation.ball`), `components/GameCard.tsx`, `components/GameDetail.tsx`, `index.css`.

Tested locally: `tsc --noEmit` and `npm run build` pass; the ball's spot and the red zone compared with ESPN's own text on 3,865 plays from 24 finished games (one difference: a spot ESPN gave as "TOL -11"), and on 154 looks at live games recorded on 2026-12-26, where the ball now shows in 153 instead of 79; the built page checked in headless Chrome (each case above, both directions, the 20 and the 21, a phone-sized screen in dark mode) and on two games live at the time.

Deploy: `deploy/push.sh ncaaf`.
