/**
 * Where the ball is, who has it, and whether they're in the red zone.
 * The same file is in Gridiron Live, NCAAF Live and Press Box Live.
 *
 * What ESPN sends with the last play (24 finished games and 3 live ones, 2026-12-26):
 * - A down and a spot ("ILL 43"): the ball is there. Right after a kickoff the
 *   scoreboard leaves out who has it; the last play's team is the one receiving.
 * - Down -1, after a score: the goal line, then the kicking team's 35. Nobody has it.
 * - Down 0, a college timeout: the yard line is wrong (it matched the play before in
 *   28 of 117), so the spot from before the timeout stays.
 * - A down with no spot, at the end of a half: not where the ball is.
 */
export interface LastPlay {
  down: number;
  /** Yards from the home team's goal line, 0–100. */
  yardLine: unknown;
  /** ESPN's text for the spot: "ILL 43", or "50" at midfield. */
  spot: string;
  distance: number;
  /** The team with the ball, or '' when ESPN doesn't say. */
  teamId: string;
}

export interface BallSpot {
  /** Yards from the away team's goal line, 0–100; null when ESPN has no usable spot. */
  at: number | null;
  /** The team with the ball, or ''. */
  teamId: string;
  /** The first-down line, in the same yards as `at`. */
  firstDown: number | null;
  redZone: boolean;
}

export const NO_SPOT: BallSpot = { at: null, teamId: '', firstDown: null, redZone: false };

const clamp = (yards: number) => Math.max(0, Math.min(100, yards));

// The last spot in each game, for college timeouts.
const last = new Map<string, BallSpot>();

export const ballSpot = (gameId: string, homeId: string, play: LastPlay | null): BallSpot => {
  if (play?.down === 0) return last.get(gameId) || NO_SPOT;
  let spot = NO_SPOT;
  if (play && typeof play.yardLine === 'number') {
    const at = clamp(100 - play.yardLine);
    if (play.down < 0) spot = { ...NO_SPOT, at };
    else if (play.spot) {
      // The away team goes toward 100, the home team toward 0.
      const toward = !play.teamId ? 0 : play.teamId === homeId ? -1 : 1;
      const toGo = toward === 1 ? 100 - at : at;
      spot = {
        at,
        teamId: play.teamId,
        firstDown: toward && play.distance > 0 ? clamp(at + toward * play.distance) : null,
        redZone: toward !== 0 && toGo <= 20,
      };
    }
  }
  last.set(gameId, spot);
  return spot;
};
