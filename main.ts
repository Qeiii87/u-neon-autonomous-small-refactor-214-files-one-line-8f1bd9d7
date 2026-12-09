import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text lives beside this program; resolve it from the module URL
// because the grader runs `node /bot/main.ts` with cwd `/`, never `/bot`.
const entryUrl = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryUrl, "utf8").replace(/\r?\n$/, "");

// Write the single-line entry to the grader's output directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
