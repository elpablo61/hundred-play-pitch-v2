import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const repoRoot = dirname(new URL(import.meta.url).pathname);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoRoot, "entry.txt"), join(outDir, "entry.txt"));
