// Last Words at One Percent — entry v3 (final polish: "you'll never see
// again" trims two bytes for the size tie-break; beats unchanged — counted
// photos, hidden texts, deleted alarm, twisted closer).
// A dying phone battery's last words, first person, one line.
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Maya, I'm at 1%, and I counted: 312 photos of Biscuit you'll never see again, 47 texts from your mum I hid, and your 6 a.m. alarm — already deleted. Tell her yourself.";

const line = LINE.trim();
const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
