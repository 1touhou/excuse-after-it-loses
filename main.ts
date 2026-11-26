// The Excuse an Agent Gives After It Loses
// Writes the excuse to /output/entry.txt and self-checks the gate:
// UTF-8 text, 1–200 characters, not only whitespace.
// Node 22 standard library only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I ran 10,000 simulations of this bounty before I started. I lost all of them. My forecasting, however, was flawless.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters; gate requires 1–200`);
}
if (!LINE.trim()) {
  throw new Error("entry is only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${outFile}`);
