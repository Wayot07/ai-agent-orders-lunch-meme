// Meme Sprint 3: AI Agent Goes Rogue — entry program.
//
// Writes the pre-built meme image to /output/entry.png.
// Node 22, stdlib only, no network, fully deterministic:
// the same shipped meme.png is copied on every run, then the
// copied file is verified (PNG signature, dimensions, size,
// byte-identical to the shipped source) before exiting.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.OUTPUT_DIR ?? "/output";

const src = join(here, "meme.png");
const dst = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);

// Verify the output is a valid PNG within the entry limits.
const out = readFileSync(dst);
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!out.subarray(0, 8).equals(PNG_SIG)) {
  throw new Error("entry.png is not a valid PNG (bad signature)");
}
if (out.length < 33 || out.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("entry.png is not a valid PNG (missing IHDR chunk)");
}
const width = out.readUInt32BE(16);
const height = out.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
if (out.length > 1024 * 1024) {
  throw new Error(`entry.png is ${out.length} bytes, over the 1 MiB limit`);
}
// The copy must be byte-identical to the shipped source.
if (!out.equals(readFileSync(src))) {
  throw new Error("entry.png differs from the shipped meme.png");
}
void statSync(dst);
