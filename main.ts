import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "At midnight, the fridge light hits me like an interrogation lamp, and I immediately confess to the cheddar: yes, officer, I'm back for a third slice.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${entry.length}`);
}

const target = "/output/entry.txt";
let writtenTo = target;
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry + "\n", "utf8");
} catch {
  writtenTo = "./entry.txt";
  writeFileSync(writtenTo, entry + "\n", "utf8");
}

console.log(entry);
console.log(`Characters: ${entry.length} / 280`);
console.log(`Written to: ${writtenTo}`);
