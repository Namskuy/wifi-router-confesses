// One Line: Your Wi-Fi Router Finally Confesses
// Tier-check v2: the router is an informant. It dies at 11:47 to
// report three years of Greg's searches to Detective Ruiz, and
// tonight's search — how to dispose of a router — is the newest
// evidence. 149 characters, one line, gate 1-280. Die, then dispose:
// the callback is the router's self-preservation, confessed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "214 movie nights in, I die at 11:47 to report to Detective Ruiz: three years of your searches, Greg — tonight you typed 'how to dispose of a router.'";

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
console.log(`wifi-router: ${chars} chars written to ${outputDir}`);
