import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// Entry: one line, three ingredients, one elevating trick (browned butter).
const line =
  "Spaghetti, butter, parmesan: brown the butter till it smells of hazelnuts, toss off-heat with pasta water and cheese — glossy, nutty, tastes like a $28 plate.";

const outDirRaw = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outDir = isAbsolute(outDirRaw) ? outDirRaw : resolve(outDirRaw);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
