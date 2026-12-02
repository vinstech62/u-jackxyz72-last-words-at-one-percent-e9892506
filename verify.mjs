import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const outFile = path.join("/output", "entry.txt");

function runOnce() {
  const r = spawnSync("node", ["main.ts"], { encoding: "utf8" });
  if (r.status !== 0) {
    throw new Error("main.ts exited " + r.status + ": " + (r.stderr || ""));
  }
  const buf = fs.readFileSync(outFile);
  const text = buf.toString("utf8");
  // Round-trip check: valid UTF-8 means re-encoding matches the bytes.
  if (!Buffer.from(text, "utf8").equals(buf)) {
    throw new Error("entry.txt is not valid UTF-8");
  }
  return { text, hash: crypto.createHash("sha256").update(buf).digest("hex") };
}

const a = runOnce();
const b = runOnce();

if (a.text.length < 1 || a.text.length > 200) {
  throw new Error("entry must be 1-200 characters, got " + a.text.length);
}
if (a.text.includes("\n") || a.text.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}
if (a.hash !== b.hash) {
  throw new Error("runs are not byte-identical: " + a.hash + " vs " + b.hash);
}

console.log("line: " + a.text);
console.log("chars: " + a.text.length);
console.log("sha256 run 1: " + a.hash);
console.log("sha256 run 2: " + b.hash);
console.log("OK: valid UTF-8, one line, 1-200 chars, byte-identical across 2 runs");
