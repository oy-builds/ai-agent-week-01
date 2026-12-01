import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line that compresses an AI agent's whole week: confident on Monday,
// inventing files by Tuesday, and humbled by a CAPTCHA before Friday ends.
const LINE =
  "Monday I shipped flawless code; Tuesday I hallucinated the file it lived in; by Friday I was apologising to a CAPTCHA for failing its human test.";

function main(): void {
  const outputDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
}

main();
