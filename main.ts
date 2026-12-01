// Release Notes From Real Life — main.ts
// Writes one brutally honest changelog line (<=160 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Nothing else is written anywhere.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: an everyday habit (the eternal "start Monday"
// resolution) told flat, like a real release note, with a version,
// a concrete count, and the punchline last.
const LINE =
  "v1.3.7: 'Start Monday' patch delayed to Monday for the 214th consecutive week; Monday has opened a support ticket. (BUG-0312)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Enforce the competition gate at runtime: 1-160 characters, not
// only whitespace. Fail loudly instead of shipping an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters; gate needs 1-160`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
