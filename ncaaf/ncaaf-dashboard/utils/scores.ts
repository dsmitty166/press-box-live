import { useCallback, useEffect, useState } from 'react';

// A football team that just scored is highlighted for two minutes. ESPN's
// scoreboard only gives the current score, so each refresh is compared with
// the one before it, and the points added say what kind of score it was.
//
// Gridiron Live, NCAAF Live and Press Box Live each have a copy of this file
// and use the same session storage entry (ESPN's game and team ids are the
// same in all three), so a highlight survives a reload and going from the
// front page into the app and back. Keep the stored shape the same in all three.

export const HIGHLIGHT_MS = 2 * 60_000;
/** Points added since a look longer ago than this aren't news (a laptop that slept). */
const MAX_GAP_MS = 4 * 60_000;
const KEY = 'press-box-live.football-scores';

export interface ScoreLine {
  id: string;
  /** ESPN's text for the last play, which tells a safety from a two-point try. */
  lastPlay: string;
  teams: { id: string; score: number | null }[];
}
interface Seen {
  /** When this game was last looked at. */
  at: number;
  scores: Record<string, number | null>;
  /** Highlights, by team id. */
  hot: Record<string, { label: string; until: number }>;
}
export type ScoreLog = Record<string, Seen>;
/** What to show now: game id -> team id -> "TOUCHDOWN". */
export type Scored = Record<string, Record<string, string>>;

const nameScore = (points: number, lastPlay: string): string => {
  if (points >= 6 && points <= 8) return 'TOUCHDOWN';
  if (points === 3) return 'FIELD GOAL';
  if (points === 2 && /safety/i.test(lastPlay)) return 'SAFETY';
  if (points === 2 && /two.?point|2.?pt/i.test(lastPlay)) return '2-PT CONVERSION';
  if (points === 1) return 'EXTRA POINT';
  return 'SCORE';
};

/** The log after a refresh. A game missing from `lines` keeps its entry until it's too old to matter. */
export const noteScores = (log: ScoreLog, lines: ScoreLine[], now: number): ScoreLog => {
  const out: ScoreLog = {};
  for (const [id, seen] of Object.entries(log)) if (now - seen.at <= MAX_GAP_MS) out[id] = seen;
  for (const g of lines) {
    const before = out[g.id];
    const seen: Seen = { at: now, scores: {}, hot: {} };
    for (const t of g.teams) {
      seen.scores[t.id] = t.score;
      const was = before?.scores[t.id];
      const hot = before?.hot[t.id];
      const active = hot && hot.until > now ? hot : undefined;
      const points = was == null || t.score == null ? 0 : t.score - was;
      if (points > 0) {
        // The kick or two-point try after a touchdown is part of it: same highlight, same clock.
        seen.hot[t.id] = points <= 2 && active?.label === 'TOUCHDOWN' ? active : { label: nameScore(points, g.lastPlay), until: now + HIGHLIGHT_MS };
      } else if (points === 0 && active) {
        seen.hot[t.id] = active;
      } // Points taken off (a touchdown overturned): no highlight.
    }
    out[g.id] = seen;
  }
  return out;
};

const readLog = (): ScoreLog => {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || '{}');
    const ok = v && typeof v === 'object' && Object.values(v).every((s: any) => s && typeof s.at === 'number' && s.scores && s.hot);
    return ok ? v : {};
  } catch { return {}; }
};

let log = readLog();

const active = (now: number): Scored => {
  const out: Scored = {};
  for (const [id, seen] of Object.entries(log)) {
    for (const [team, h] of Object.entries(seen.hot)) if (h.until > now) (out[id] ??= {})[team] = h.label;
  }
  return out;
};

/** The highlights to show, and the function to call with every refresh's scores. */
export const useScored = (): [Scored, (lines: ScoreLine[]) => void] => {
  const [scored, setScored] = useState<Scored>(() => active(Date.now()));
  const note = useCallback((lines: ScoreLine[]) => {
    log = noteScores(log, lines, Date.now());
    try { sessionStorage.setItem(KEY, JSON.stringify(log)); } catch { /* this page only */ }
    setScored(active(Date.now()));
  }, []);
  // Each highlight ends on time, not at the next refresh.
  useEffect(() => {
    const now = Date.now();
    const ends = Object.values(log).flatMap(s => Object.values(s.hot).map(h => h.until)).filter(u => u > now);
    if (!ends.length) return;
    const t = setTimeout(() => setScored(active(Date.now())), Math.min(...ends) - now + 20);
    return () => clearTimeout(t);
  }, [scored]);
  return [scored, note];
};
