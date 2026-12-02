const fs = require("node:fs");
const path = require("node:path");

const LINE = "I'm at 1% and the screen just dimmed itself like it's already mourning me. Rude. I wasn't done judging your camera roll.";

// Guard: the bounty wants exactly one line of 1-200 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry line must be a single non-blank line of 1-200 characters");
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
