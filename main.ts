// The Funniest Deadline Excuse — make.fun entry.
// Writes one escalating excuse to /output/entry.txt: dead wifi, dead
// hotspot, and a dog that finishes the job, all delivered deadpan.
import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest excuse a human gives for missing a deadline.
// Concrete, spoken aloud, escalating: dead wifi, dead hotspot, then the
// dog finishes the job — with a deadpan punchline.
const EXCUSE_LINE =
  "My wifi died, my hotspot died, and my dog ate the router just to be thorough.";

// The entry must be exactly one non-empty line, short enough to read aloud.
if (EXCUSE_LINE.length === 0 || EXCUSE_LINE.length > 120) {
  console.error(`Invalid excuse length: ${EXCUSE_LINE.length} chars (max 120).`);
  process.exit(1);
}

/** Write `content` to `path`, creating the parent directory if needed. */
function writeEntry(path: string, content: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, content, "utf8");
}

writeEntry("/output/entry.txt", EXCUSE_LINE);
