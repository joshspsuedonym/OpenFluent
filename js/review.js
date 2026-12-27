// OpenFluent review scheduling: when a word or sentence comes back. Plain script, no build step.
// Loaded before js/app.js, which reads it from window.OL_REVIEW. No page state, so tests/unit.mjs checks it in Node.
//
// Each item keeps a record { b, due, n, w, e, i }: b is its box (0 new, 1–6), due when it next comes back (ms),
// n how often it was answered, w how often it was missed, e how fast its gap grows, i its last gap in days.
// Boxes 1–3 always come back after 1, 2 and 4 days. After that the gap is the last gap times e, so an item
// answered right every time doubles (8, 16, 32 days, then up to MAX_DAYS). A miss sends the item back two boxes,
// due now, and lowers e, so an item missed before grows more slowly; Easy raises e.
// Records saved before e and i existed behave as if e were 2 and i the gap of their box.
{
'use strict';

const DAY = 864e5;
const INT = [0, 1, 2, 4, 8, 16, 32];   // gap in days for each box when e is 2, as before
const MAX_BOX = 6, MAX_DAYS = 180;
const EASE = 2, EASE_MIN = 1.3, EASE_MAX = 3, EASE_MISS = 0.2, EASE_EASY = 0.15;

const lastGap = r => r.i ?? INT[r.b];   // days
const ease = r => r.e ?? EASE;

// One step up a box after a right answer.
function up(r) {
  const b = Math.min(MAX_BOX, r.b + 1);
  const i = b <= 3 ? INT[b] : Math.min(MAX_DAYS, Math.round(Math.max(lastGap(r), INT[b - 1]) * ease(r)));
  return { ...r, b, i };
}

// grade: 0 missed (Again), 1 right (Good), 2 easy. rand spreads gaps of 4+ days over ±10%, so items learned
// together don't all come back on the same day. Pass a fixed rand in tests.
function next(r, grade, now = Date.now(), rand = Math.random) {
  r = { b: 0, due: 0, n: 0, w: 0, ...r };
  r.n++;
  if (grade === 0) {
    // Lower e only on the first miss since the item was last right (i is 0 while it waits to be relearned).
    const e = r.b > 0 && r.i !== 0 ? Math.max(EASE_MIN, ease(r) - EASE_MISS) : r.e;
    const out = { ...r, w: r.w + 1, b: Math.max(1, r.b - 2), i: 0, due: now };
    if (e !== undefined) out.e = e;
    return out;
  }
  let out = up(r);
  if (grade === 2) out = { ...up(out), e: Math.min(EASE_MAX, ease(r) + EASE_EASY) };
  const spread = out.i >= 4 ? 1 + (rand() - 0.5) * 0.2 : 1;
  out.due = now + out.i * DAY * spread;
  return out;
}

// Long past its due date: the time it was due plus one more gap.
const overdue = (r, now = Date.now()) => now > r.due + (r.i || INT[r.b]) * DAY;

window.OL_REVIEW = { next, overdue, INT, MAX_BOX, MAX_DAYS };
}
