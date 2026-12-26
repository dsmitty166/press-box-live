# V11 — the red zone is highlighted (2026-12-26)

- **Football tiles:** the team in the red zone is highlighted in red, like the green highlight for a score. V10 had only a small tag.
- **Red zone:** worked out from the ball's spot, 20 yards or less to go, instead of ESPN's flag. ESPN keeps that flag on after a touchdown.
- **After a kickoff** ESPN leaves out which team has the ball; the last play says who received it. So a long return shows right away.
- **In a college timeout** ESPN's yard line is wrong, so the highlight stays as it was before the timeout.

Changed: `utils/ballSpot.ts` (new, the same file as in Gridiron Live and NCAAF Live), `services/espnService.ts`, `components/GameTile.tsx`, `index.css`.

Tested locally: `tsc --noEmit` and `npm run build` pass; the ball's spot and the red zone compared with ESPN's own text on 3,865 plays from 24 finished games (one difference: a spot ESPN gave as "TOL -11"), and on 154 looks at live games recorded on 2026-12-26, where the ball now shows in 153 instead of 79; the built page checked in headless Chrome (red zone on and off, with and after a score, a phone-sized screen in dark mode).

Deploy: `deploy/push.sh pressbox`.
