# V41 — every injured player in the injury report (2026-12-26)

- **The whole list:** the injury report before kickoff now has everyone on each team's roster with an injury status, practice squad included. V40 had only the 5 players a team that ESPN sends with a game; Detroit had 25 on the day this was written.
- **Most serious first:** Out, Doubtful, Questionable, then healthy players who aren't dressing (Inactive). Within each, the latest update is first.
- **Injured Reserve** is folded under each team with its count; tap it to see the players. It's usually more than half the list.
- **What the injury is** still shows only for each team's 5 latest updates. ESPN's rosters give the status, not the injury; a line under the report says so.
- **On game day** about one healthy player a team can show as Out instead of Inactive: ESPN gives the reason only for those 5.
- **Requests:** two more to ESPN when a game that hasn't started is opened, one roster a team, about 55 to 80 KB together. The betting line doesn't wait for them. If a roster doesn't load, that team shows the 5 from V40 and the report says players may be missing.

Changed: `services/espnService.ts` (`fetchInjuryReport`), `types.ts` (`InjuryReport`), `components/GameDetail.tsx`, `index.css`.

Tested locally: `tsc --noEmit` and `npm run build` pass; the rosters of all 32 teams compared with the players ESPN sends with this week's games (all there, with the same status); the built page checked in headless Chrome on two games before kickoff (light and dark, 1100, 390 and 320 pixels wide, Injured Reserve open and closed), and on a live and a finished game, which don't ask for rosters. Also with ESPN's answer changed: game-day inactives, one or both rosters failing, a slow roster, the game's own request failing, and nobody injured.

Deploy: `deploy/push.sh nfl`.
