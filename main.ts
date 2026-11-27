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

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(out, "entry.txt"));
