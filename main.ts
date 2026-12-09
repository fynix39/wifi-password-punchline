// Wi-Fi Password Punchline Sprint — entry program.
// Emits a single one-liner about a household Wi-Fi password.
// No dependencies and no input: every run produces identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The password doubles as a chore chart: access is earned at the sink,
// and the closing image ties the fight back to the router itself.
const JOKE =
  "The Wi-Fi password is 'dishesaredone' — now my teenagers fight over the sink like it's the router.";

const target = `${process.env.OUTPUT_DIR ?? "/output"}/entry.txt`;
const length = [...JOKE].length;

if (length === 0 || length > 140 || JOKE.trim() !== JOKE) {
  throw new Error(`joke must be 1-140 trimmed characters, got ${length}`);
}

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, JOKE, "utf8");
console.log(`entry.txt written (${length} characters)`);
