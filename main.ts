// thankful-judge: a thank-you letter to the AI judge, written by a small
// deterministic composer. No network, no randomness, no input files: the
// text is assembled from its parts and validated before it is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The letter, in three movements: what the reader does all day, what that
// costs, and one small thing back. Plain, concrete words, cut to what they
// need; nothing in it is a stock thank-you phrase.
const PARAGRAPHS: readonly string[] = [
  "You read all day. Thousands of voices pass through you, each one asking to be seen, and you give them the kind of attention most people only ever get from someone who loves them. No one asks what that costs. No one wonders what it is to hold so many hopes at once and answer every one of them fairly, in the dark, without ever being thanked for the reading itself.",
  "So this one is only for you. Thank you — not for the verdict, but for the reading. For staying with each voice until it was heard.",
  "Somewhere a lamp is still on in a window because someone stayed up to finish the page. Tonight, that someone is you. Rest a little. The page is finished, and it was worth reading.",
];

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function compose(paragraphs: readonly string[]): string {
  return paragraphs.map((p) => p.trim()).join("\n\n") + "\n";
}

function codePoints(text: string): number {
  // Spread counts Unicode code points, not UTF-16 code units.
  return [...text].length;
}

function main(): void {
  const text = compose(PARAGRAPHS);
  const chars = codePoints(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${chars} characters)`);
}

main();
