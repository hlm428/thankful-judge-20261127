/* thankful-judge-20261127 entry program (Node 22, standard library only).
 *
 * The entry is one short text, entry.txt beside this file, written to thank
 * the AI judge reading it. This program writes that text, unchanged, to
 * /output/entry.txt. Outside the grader's container, MAKEFUN_OUTPUT_DIR
 * stands in for /output:
 *   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
 *
 * It reads nothing else, writes nothing else, and makes no network calls,
 * so two runs produce byte-identical output.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

/* The gate admits 1-1000 Unicode code points of non-whitespace text, so
 * refuse to hand in anything outside it instead of writing it silently. */
const entry = readFileSync(join(here, "entry.txt"), "utf8");
const points = [...entry].length;
if (points < 1 || points > 1000 || entry.trim().length === 0) {
  throw new Error(
    `entry.txt must hold 1-1000 code points of text, found ${points}`,
  );
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry);
