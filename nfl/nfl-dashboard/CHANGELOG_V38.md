# V38 — red zone tag, and a highlight when a team scores (2026-12-26)

- **A team that scores** is highlighted in green for 2 minutes, on its card and in the game's details, with the kind of score in place of its record.
- **RED ZONE** shows at the bottom of a live card, before the last play, and beside the down and distance in the details, while ESPN says the ball is in the red zone. NCAAF Live already had this tag.
- **Which score it was** comes from the points added since the last refresh: 6–8 TOUCHDOWN, 3 FIELD GOAL, 1 EXTRA POINT, 2 SAFETY or 2-PT CONVERSION when ESPN's last play says so, otherwise SCORE. The kick or two-point try after a touchdown stays part of that touchdown's highlight and doesn't restart its 2 minutes.
- **No false alarms:** nothing is highlighted on the first load, or for points added while the page wasn't refreshing for more than 4 minutes (a laptop that slept). Points taken off the board end the highlight.
- **When it starts:** at the refresh that brings the new score, up to about 30 seconds after ESPN has it. It ends on time, not at the next refresh.
- **Kept across pages:** the highlights are in the tab's session storage (`press-box-live.football-scores`), shared by Press Box Live, Gridiron Live and NCAAF Live when they have the same address. So one survives a reload, and tapping a highlighted tile on the front page.
- The details view now takes the score from the board's refresh as well as its own, so the number changes with the highlight.

Changed: `utils/scores.ts` (new), `App.tsx`, `components/GameCard.tsx`, `components/GameDetail.tsx`, `services/espnService.ts` and `types.ts` (`redZone`), `index.css`.

Tested locally: `tsc --noEmit` and `npm run build` pass; the scoring rules checked on their own, on an NFL field goal recorded live from ESPN on 2026-12-26, and by replaying 26 finished NFL and college games (219 scores); the built page checked in headless Chrome with a simulated clock (red zone on and off, each kind of score, the 2 minutes, a reload, a phone-sized screen in dark mode).

Deploy: `deploy/push.sh nfl`.
