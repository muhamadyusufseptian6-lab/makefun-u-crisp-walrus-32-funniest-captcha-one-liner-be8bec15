// Funniest CAPTCHA One-Liner — make.fun entry.
// Writes one line, spoken by the CAPTCHA itself to the human proving
// they are not a robot, to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Stdlib only, deterministic, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Too confident. Real humans click like they are apologizing to the mouse. Again. Nervously.";

// Gate self-check: the sealed scorer only accepts UTF-8 text of 1-200
// characters, not only whitespace, on a single line. Fail loudly here
// instead of shipping an invalid entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${chars.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim().length === 0) {
  throw new Error("entry line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
