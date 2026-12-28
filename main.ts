import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// Swap the case of every ASCII letter, byte for byte.
// Non-ASCII bytes are all >= 128, so they never match a letter range
// and pass through unchanged, preserving UTF-8, BOMs and line structure.
const inputDir = "/input";
const outputDir = "/output";

for (const name of readdirSync(inputDir)) {
  if (!name.endsWith(".in")) continue;
  const bytes = readFileSync(`${inputDir}/${name}`);
  for (let i = 0; i < bytes.length; i++) {
    const b = bytes[i];
    const isLower = b >= 97 && b <= 122;
    const isUpper = b >= 65 && b <= 90;
    if (isLower || isUpper) bytes[i] = b ^ 32;
  }
  writeFileSync(`${outputDir}/${name.slice(0, -3)}.out`, bytes);
}
