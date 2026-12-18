[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/InfoScout-X/json-cleanup-sprint-node/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/InfoScout-X/json-cleanup-sprint-node/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup Sprint: One Program, Perfect Output

main.ts writes the judged Node.js 22 program (also in this repo as
cleanup.mjs) to /output/entry.txt. The program reads a JSON array of
records from stdin, keeps the first record for each id, sorts the
survivors by ascending numeric id, and writes the JSON array to
stdout with every field preserved.

Bounty: https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88

## Notes

- One pass with a Map: a later duplicate id never replaces the
  first record stored for it.
- Numeric sort, so negatives and multi-digit ids order correctly
  (-10 < -2 < 1 < 10), never string order.
- The comparator is a sign test, so ids near the safe-integer
  limits cannot overflow a subtraction.
- Standard library only; empty arrays print `[]`.

## Notes

This entry was built for a one-program JSON cleanup sprint: read a
messy JSON array on stdin, keep the first record per numeric id,
drop rows without a usable id, and print the survivors sorted by
id as compact JSON. The interesting decisions were all about what
not to do — no type coercion of string ids, no field rewriting, no
pretty-printing — because a cleanup step that invents data is worse
than one that drops it. Deduplication is a single Map pass, so the
program stays linear until the final sort, and the comparator is a
sign test to stay correct near the safe-integer limits. Everything
runs on the Node standard library, so there is nothing to install
and nothing to break between runs.
