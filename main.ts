import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I survived 3,000 drops, two toilets, and a toddler with a hammer. A Tuesday at 1% is how I go.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
