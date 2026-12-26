# V42 — the red zone is highlighted, and the field stays on screen (2026-12-26)

**The red zone is a highlight,** like the one for a score, but red. V38 had only a small tag:

- The team's row on its card, with RED ZONE under its name. It lasts as long as the team is in there.
- In the details, RED ZONE under the team's score, and that end of the field in red.
- **Red zone:** worked out from the ball's spot, 20 yards or less to go, instead of ESPN's flag. ESPN keeps that flag on after a touchdown.
- A team's score highlight comes first when it has both.

**The field stays on screen** for as long as the game is on, except at halftime. It used to disappear after every score:

- **After a kickoff** ESPN leaves out which team has the ball. The app took that to mean there was no ball to show; now it uses the receiving team, from the last play.
- **After a score** the ball is on the goal line, then on the kicking team's 35.
- **At the end of a half** the field shows without a ball until the next kickoff.

Changed: `utils/ballSpot.ts` (new), `services/espnService.ts` and `types.ts` (`Game.ball`, in place of `redZone`), `components/GameCard.tsx`, `components/GameDetail.tsx`, `index.css`.

Tested locally: `tsc --noEmit` and `npm run build` pass; the ball's spot and the red zone compared with ESPN's own text on 3,865 plays from 24 finished games (one difference: a spot ESPN gave as "TOL -11"), and on 154 looks at live games recorded on 2026-12-26, where the ball now shows in 153 instead of 79; the built page checked in headless Chrome (each case above, both directions, the 20 and the 21, a phone-sized screen in dark mode) and on a game live at the time.

Deploy: `deploy/push.sh nfl`.
