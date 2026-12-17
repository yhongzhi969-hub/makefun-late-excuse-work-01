import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One excuse for being late to work, sayable out loud to a manager:
// the GPS turned a straight commute into a tour of his own neighborhood.
const line =
  "Sorry I'm late — my GPS rerouted me through my own neighborhood so many times I waved at myself twice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
