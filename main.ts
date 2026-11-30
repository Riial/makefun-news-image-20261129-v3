// news-image-20261129 v3 — entrypoint.
// Copies the pre-rendered broadsheet into /output/entry.png.
// The broadsheet is typeset HTML/CSS (build.mjs) rendered with
// chrome-headless-shell from data.json and the AI illustrations;
// this entrypoint only reproduces that artifact, so two runs are
// byte-identical. No network, no randomness, no clock.
import { mkdirSync, cpSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SRC = join(HERE, "entry.png");

const buf = readFileSync(SRC);
if (buf.length > 1024 * 1024) {
  throw new Error(`entry.png too big: ${buf.length} bytes (limit 1 MiB)`);
}
if (buf.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
  throw new Error("entry.png is not a PNG");
}
// IHDR chunk: width and height are uint32BE at offsets 16 and 20.
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}
mkdirSync(OUT, { recursive: true });
cpSync(SRC, join(OUT, "entry.png"));
const hash = createHash("sha256").update(buf).digest("hex");
console.log(`wrote ${join(OUT, "entry.png")} (${buf.length} bytes, sha256 ${hash})`);
