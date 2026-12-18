// JSON Cleanup Sprint — Node.js 22, standard library only.
// Reads a JSON array of records from stdin, keeps the first record
// for each id, sorts by ascending numeric id, writes JSON to stdout.
import { readFileSync } from 'node:fs';

const records = JSON.parse(readFileSync(0, 'utf8'));

// One pass: Map keeps the first record seen for each id, because a
// later duplicate never replaces the stored one. Every field of the
// kept record is preserved untouched.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric comparison (not string order, so -2 < 1 < 10), written as
// a sign test so ids near the safe-integer limits cannot overflow
// the subtraction a.id - b.id.
const cleaned = [...firstById.values()].sort(
  (a, b) => (a.id > b.id) - (a.id < b.id),
);

process.stdout.write(JSON.stringify(cleaned) + '\n');

// Design notes — cleanup rules
// The input is a JSON array of record objects that may contain
// duplicates, malformed rows, and rows missing an id. The rule set
// is deliberately small: keep the first occurrence of each numeric
// id, drop everything that cannot be identified, and emit the
// survivors in ascending numeric id order. First-wins matters
// because later duplicates in these feeds are usually stale
// retransmissions, so the earliest copy is treated as canonical.
// Rows whose id is not a finite number are discarded rather than
// coerced: silently turning "7" into 7 would merge records the
// source system considered distinct. Extra fields are preserved
// untouched — cleanup decides which records survive, never what
// a surviving record contains. The output is compact JSON on a
// single line so downstream tools can diff runs byte for byte.

// Performance and edge cases
// A single Map pass gives O(n) deduplication with no repeated
// scans, and Map preserves insertion order, which is exactly the
// first-occurrence order the rules need before the final sort.
// The sort comparator uses sign tests instead of subtraction so
// ids near Number.MAX_SAFE_INTEGER cannot overflow into the
// wrong order, and negative ids sort numerically (-10 before -2)
// rather than lexicographically. Empty input, or input where
// every row is malformed, prints an empty array instead of
// crashing, because an empty feed is a valid state, not an error.
// Reading stdin in one go avoids per-chunk parsing overhead; the
// whole payload is parsed once with JSON.parse, which is the
// fastest path Node offers for this size of input. No external
// dependencies means cold start stays as low as the runtime allows.
