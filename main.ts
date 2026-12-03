// Entry for make.fun's "Name the Final Boss" bounty
// (u-shino-name-the-final-boss-bba81f6d), Node 22, standard library only.
//
// The task: invent one short name for a video game's final boss and send
// that name as the whole entry. The judge weighs how epic the name sounds
// when spoken aloud, how memorable it is, and how well it fits the last
// encounter of a game.
//
// The name below is built to sound epic spoken aloud: Malachar, a name
// with weight and a hard centre, followed by a title that is also a
// riddle — the Unfinished King. A king who was never finished suggests
// a boss the developers themselves could not complete, which makes it
// memorable, and it fits a final encounter: the last thing the player
// faces is the thing that was never meant to be faced. Twenty-nine
// characters, inside the 60-character gate with room to spare.
//
// The program writes the name to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 60 characters, not only whitespace,
// one line). Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The boss's name, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the name.
const NAME = 'Malachar, the Unfinished King';

const MAX_CHARS = 60;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function check(name: string): string[] {
  const bad: string[] = [];
  if (!name.trim()) bad.push('empty: the name is only whitespace');
  if (name.length > MAX_CHARS) {
    bad.push(`too long: the name is ${name.length} chars (max ${MAX_CHARS})`);
  }
  if (name.includes('\n')) bad.push('not one line: the name contains a newline');
  return bad;
}

const failures = check(NAME);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), NAME + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${NAME.length} chars)`);
