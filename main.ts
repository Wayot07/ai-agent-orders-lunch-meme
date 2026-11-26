// Meme Sprint 3: AI Agent Goes Rogue — entry program.
//
// Writes the pre-built meme image to /output/entry.png.
// Node 22, stdlib only, no network, fully deterministic:
// the same shipped meme.png is copied on every run.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "meme.png"), join(outDir, "entry.png"));
