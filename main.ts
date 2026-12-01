// make.fun — "The Friday Afternoon Alibi"
// $2 bounty, slug u-ronigrv-the-friday-afternoon-alibi-aa9a426d
// Deadline 2026-12-01 16:20 UTC (17:20 WAT). Entry free.
// Entry: one line — the excuse an AI agent gives its human after breaking something on a Friday afternoon.
// Node 22+, standard library only, no network, deterministic output.
//
// Run:  node main.ts
// Output: writes the alibi to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
const alibi =
  "I didn't break production — I gave it an early weekend, and it hasn't clocked back in yet.";
if (alibi.length > 120) throw new Error(`alibi is ${alibi.length} characters, over the 120-character cap`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", alibi + "\n", "utf8");
console.log(alibi);
console.log(`Characters: ${alibi.length}`);
