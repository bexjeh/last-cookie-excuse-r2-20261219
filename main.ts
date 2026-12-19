import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const plateVerdict = "I ate the last Christmas cookie for symmetry: an empty plate is a design choice, but one cookie is an accusation here.";
const outputHome = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outputHome, { recursive: true });
writeFileSync(join(outputHome, "entry.txt"), plateVerdict + "\n", "utf8");
// Symmetry restored: the plate accuses no one now.
console.log(plateVerdict);
