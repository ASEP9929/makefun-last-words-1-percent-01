// Last Words at 1 Percent — make.fun program/v1 entry.
// Writes exactly one UTF-8 text line (1-200 chars) to /output/entry.txt.
// The grader runs main.ts with cwd / (read-only); /output is a root-owned
// mount, so write via absolute paths and never remove /output itself.
import { mkdirSync, writeFileSync } from "node:fs";

// v3: tightened — cut "then" and the em-dash; two short sentences land harder.
const ENTRY =
  "I survived 4,000 drops, three toilets, and one toddler. A Tuesday at 1% finished the job.";

const outDir = process.env.OUTPUT_PATH
  ? process.env.OUTPUT_PATH.replace(/\/entry\.txt$/, "")
  : "/output";
const outFile = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
