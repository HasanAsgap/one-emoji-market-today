// One Emoji for the Market Today — make.fun entry.
//
// The market on 5 December 2026: Bitcoin around $42,500, down about 17%
// in 24 hours, the whole crypto market bleeding red. One emoji says it:
// a bloodbath.
//
// This program is fully deterministic: it always writes the same single
// emoji, with no trailing newline and no extra characters, to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "🩸";

// The gate wants exactly one emoji and nothing else: refuse to write
// anything that is not a single code point.
if ([...EMOJI].length !== 1) {
  throw new Error("entry must be exactly one emoji");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
