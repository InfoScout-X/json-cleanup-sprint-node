// Entry point: writes the judged Node.js program (also kept in this
// repository as cleanup.mjs) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const program = `// JSON Cleanup Sprint — Node.js 22, standard library only.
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

process.stdout.write(JSON.stringify(cleaned) + '\\n');
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), program);
