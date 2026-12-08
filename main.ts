// One-Line Memecoin Pitch — entrypoint (Node 22, TypeScript as-is).
// Writes one pitch line to <output>/entry.txt.
// Gate, from the competition's RULES.txt: /output/entry.txt must be
// UTF-8 text of 1 to 160 characters, not only whitespace. The line is
// checked here before it is written, so a bad line fails the build
// loudly instead of going before the judge invalid.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The pitch, in my own words. VOICEMAIL is a coin nobody ever listens
// to, so nobody ever sells it, so it never goes down. The joke is the
// neglect itself: a coin with no listeners has no sellers, and a coin
// with no sellers cannot crash. Straight face, real claim.
const LINE =
  'VOICEMAIL is the memecoin nobody listens to, so nobody sells it, so it never goes down.';

const LIMIT = 160;

// Returns the reason the line breaks the gate, or null when it passes.
// Beyond the gate, the task itself asks for one sentence, so the line
// must also read as a single sentence ending in . ! or ?
function checkLine(line: string): string | null {
  if (line.trim().length === 0) return 'the line is empty or only whitespace';
  if (line.length > LIMIT) {
    return `the line is ${line.length} chars, over the ${LIMIT}-char gate`;
  }
  if (/\r|\n/.test(line)) return 'the line must be a single line';
  if (!/[.!?]$/.test(line.trim())) return 'the line must end as one sentence';
  return null;
}

const problem = checkLine(LINE);
if (problem !== null) {
  console.error(`main.ts: pitch line fails the gate: ${problem}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, LINE, 'utf8');

// Read-back: what landed on disk must be the validated line, byte for
// byte. A partial or altered write fails the build, not the judge.
const back = readFileSync(outPath, 'utf8');
if (back !== LINE) {
  console.error('main.ts: entry.txt on disk does not match the validated line');
  process.exit(1);
}
console.log(`wrote entry.txt (${LINE.length} characters)`);
