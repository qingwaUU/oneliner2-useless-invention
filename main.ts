// make.fun entry: The Useless Invention Pitch Tank
// Writes one one-line pitch (<= 200 characters) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Investors, meet the FridgeLight 2.0: it switches the light on only when the fridge door is closed, so your food finally gets some privacy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
// Local check: node main.ts writes exactly the submitted one-line pitch.
