import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Sell Ice to a Penguin in One Line: one original line — a sales pitch for
// ice, aimed at a penguin.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters (this line is 103).
const line =
  "A pocket iceberg: your own private floe, no sharing with 40,000 cousins and one very loud leopard seal.";

if (line.length < 1 || line.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${line.length}`);
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The pitch must sell ice to a penguin without reaching for the three
// cliché families the judge penalises (snow, cold, fish): its angle is
// privacy — a private floe instead of a crowded colony — with the leopard
// seal as the concrete punchline.
const REQUIRED = ["iceberg", "floe", "leopard seal"];
for (const part of REQUIRED) {
  if (!line.includes(part)) {
    throw new Error(`entry must contain ${part}`);
  }
}

// Enforce the judge's originality criterion (criterion 4) in code: the line
// must not fall back on the snow / cold / fish jokes a hundred other lines
// will reach for. "Ice" itself is the product, so it is allowed; the ban
// covers the cliché carriers around it.
const BANNED = ["snow", "fish", "freezing", "shiver", "frost", "chilly"];
for (const word of BANNED) {
  if (line.toLowerCase().includes(word)) {
    throw new Error(`entry must not use the cliché word ${word}`);
  }
}

if (line !== line.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  throw new Error("entry.txt does not match the penguin ice line");
}
console.log(`wrote ${line.length} characters to /output/entry.txt`);
