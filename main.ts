import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const repoRoot = dirname(new URL(import.meta.url).pathname);
const entryPath = join(repoRoot, "entry.txt");
if (!existsSync(entryPath)) {
  throw new Error(`entry.txt not found at ${entryPath}`);
}
if (readFileSync(entryPath, "utf8").trim().length === 0) {
  throw new Error("entry.txt is empty");
}
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
copyFileSync(entryPath, outPath);
if (statSync(entryPath).size !== statSync(outPath).size) {
  throw new Error("entry.txt copy size mismatch");
}
