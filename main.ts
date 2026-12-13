import fs from "fs";
import path from "path";

process.umask(0o022);

const review =
  "Customer support is my mother, every cure is 'drink water,' my knees announce stairs, and both stars are for the snacks: ★★☆☆☆.";

// Gate: /output/entry.txt must be UTF-8 text of 1-180 characters; the
// review itself is one sentence of 25 words or fewer ending in stars.
const chars = [...review].length;
const words = review.split(/\s+/).filter(Boolean).length;
if (chars < 1 || chars > 180 || words > 25) {
  throw new Error("review outside the 180-character / 25-word gate");
}

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.writeFileSync(path.join(outDir, "entry.txt"), review + "\n", {
  mode: 0o644,
});
