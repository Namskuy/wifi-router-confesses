// One Line: Your Wi-Fi Router Finally Confesses
// Writes the single confession line to entry.txt in the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I don't die at 11:47; I go home to Mrs. Chen in 4B, who calls me Biscuit and never unplugs me to 'see if that helps.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check: one line, 1-280 characters, not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${chars} characters`);
}

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Read back and verify byte-for-byte so a silent short write cannot pass.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt read-back does not match the confession line");
}
