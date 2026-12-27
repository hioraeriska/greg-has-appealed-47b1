import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence New Year's Day out-of-office reply. Delegate Marta has
// already sorted the inbox into urgent / not urgent / Greg, and Greg has
// already appealed his folder; the last word, appealed, closes the case.
const entry =
  "I'm out for New Year's Day, so Marta has my inbox, sorted 312 emails into urgent, not urgent, and Greg, and Greg has already appealed.";

function main(): void {
  if (entry.length < 1 || entry.length > 280) {
    throw new Error(`entry length ${entry.length} outside 1-280`);
  }
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
  console.log(entry);
}

main();
