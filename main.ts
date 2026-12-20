// FEVER AND A KAZOO — one sick-day excuse, one working nostril, zero dignity.
// Mock-judge winner F of 5 original candidates (drafts-mockjudge-20261220a.md).
// 125 of 160 gate characters. Writes to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry, I can't come in: fever 101, one working nostril, and a voice " +
  "like a haunted kazoo—HR called that a workplace haunting.";

if (excuse.length > 160 || excuse.includes("\n")) throw new Error("excuse breaks the 160-char one-line gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(`wrote ${excuse.length} chars to entry.txt`);
