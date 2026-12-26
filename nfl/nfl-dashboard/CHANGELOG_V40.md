# V40 — injury report before kickoff, and games between quarters (2026-12-26)

- **Injury report:** the details of a game that hasn't started now list each team's injured players, away team first, like Hardwood Live's: name, position, injury and status (Out, Doubtful, Questionable, Injured Reserve). Out and Injured Reserve are in red.
- **Up to 5 players a team:** that's all ESPN sends with a game, the 5 it updated most recently, so a team with more injuries has some missing. A line under the report says so.
- **Healthy players who aren't dressing** are in ESPN's list too, as "Out", from about 90 minutes before kickoff. They show as Inactive with "Coach's Decision", after the injured players and not in red.
- **Only before kickoff:** ESPN's list is always today's. On a game from November it had injuries from the week of Christmas.
- No extra request to ESPN: the report comes with the betting line's. If ESPN has no line yet, the report still shows.
- **Fixed:** a game in the break after a quarter would have gone back to looking like it hadn't started, with its kickoff time in place of the clock, if ESPN calls that break "end of period". The app didn't know that status; now it counts as live, as in NCAAF Live.

Changed: `services/espnService.ts` (`fetchGameOdds` is now `fetchPregame`, which returns the odds and the injuries), `types.ts` (`Injury`), `components/GameDetail.tsx`, `index.css`.

Tested locally: `tsc --noEmit` and `npm run build` pass; the built page checked in headless Chrome on Washington at Minnesota before kickoff (light and dark, 1100, 390 and 320 pixels wide), and on a live and a finished game, which don't show the report. Also with ESPN's answer changed: healthy inactives in the list, one team or both without injuries, no betting line, and a failed request. The break between quarters was simulated the same way; ESPN hasn't been seen sending that status for an NFL game yet.

Deploy: `deploy/push.sh nfl`.
