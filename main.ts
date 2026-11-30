// Deadline-excuse emitter: writes one spoken excuse to /output/entry.txt.
//
// The joke lives in the config below. The program only assembles it,
// sanity-checks it against the 120-character gate, and writes it out
// as a single line of UTF-8 text with no trailing newline.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const settings = {
  outDir: process.env.OUTPUT_DIR ?? "/output",
  fileName: "entry.txt",
  maxChars: 120,
};

// The excuse, in two beats: the setup (what went wrong) and the
// punch (the deadpan human reaction to it).
const excuseBeats = {
  setup: "My calendar app auto-declined the deadline for me,",
  punch: "so I spent the day respecting its boundaries instead.",
};

function composeExcuse(beats: { setup: string; punch: string }): string {
  return [beats.setup, beats.punch].join(" ");
}

function validate(text: string, limit: number): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("excuse must not be blank");
  }
  if (text !== trimmed) {
    throw new Error("excuse must not have leading or trailing whitespace");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (trimmed.length > limit) {
    throw new Error(`excuse is ${trimmed.length} chars, over the ${limit} limit`);
  }
}

const excuse = composeExcuse(excuseBeats);
validate(excuse, settings.maxChars);

await mkdir(settings.outDir, { recursive: true });
await writeFile(join(settings.outDir, settings.fileName), excuse, "utf8");
