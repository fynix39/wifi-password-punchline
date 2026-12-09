// Wi-Fi Password Punchline Sprint — entry program.
// Emits a single one-liner about a household Wi-Fi password.
// No dependencies and no input: every run produces identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The password doubles as a chore chart: access is earned at the sink,
// and the closing image ties the fight back to the router itself.
// Assembled from its setup and payoff so each half can be checked on its
// own before the joined line is written out.
const SETUP = "The Wi-Fi password is 'dishesaredone'";
const PAYOFF =
  "now my teenagers fight over the sink like it's the router.";
const JOKE = `${SETUP} — ${PAYOFF}`;

const GATE_MIN = 1;
const GATE_MAX = 140;

function assertGate(text: string): number {
  const length = [...text].length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(
      `joke must be ${GATE_MIN}-${GATE_MAX} characters, got ${length}`,
    );
  }
  if (text.trim() !== text || /[\r\n]/.test(text)) {
    throw new Error("joke must be a single trimmed line");
  }
  if (!text.includes("'dishesaredone'")) {
    throw new Error("joke must keep the password punchline intact");
  }
  return length;
}

const target = `${process.env.OUTPUT_DIR ?? "/output"}/entry.txt`;
const length = assertGate(JOKE);

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, JOKE, "utf8");
console.log(`entry.txt written (${length} characters)`);
