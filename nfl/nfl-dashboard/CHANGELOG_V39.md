# V39 — the field at midfield, and an easier ball to see (2026-12-26)

- **Fixed:** the field in a live game's details disappeared whenever the ball was at midfield. ESPN gives that spot as "50", without a team, and the bar needed one like "IND 37".
- **The ball** on the field is now a small football instead of a white line, which was easy to lose among the yard lines.
- The yard lines now run from goal line to goal line, so they line up with the ball. They were spread over the end zones too.

Changed: `components/GameDetail.tsx` (`fieldBar`), `index.css`.

Tested locally: `tsc --noEmit` and `npm run build` pass; the drawn position measured in headless Chrome (both directions, goal to go, midfield, a kickoff, a phone-sized screen in dark mode) and on a game live at the time.

Deploy: `deploy/push.sh nfl`.
