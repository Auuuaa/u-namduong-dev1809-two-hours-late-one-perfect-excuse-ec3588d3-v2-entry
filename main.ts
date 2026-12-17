import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const excuse =
  "Sorry boss, I'm two hours late — I dreamed our standup ran long; apparently I stayed to take notes. Leaving now, coffee's on me.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

// Keep the panic-text promise: under 25 words and within the 180-char gate.
const wordCount = excuse.trim().split(/\s+/).length;
if (wordCount >= 25 || excuse.length > 180) {
  throw new Error(`Excuse out of bounds: ${wordCount} words, ${excuse.length} chars`);
}

const candidates: string[] = [];
if (process.env.MAKEFUN_OUTPUT_DIR) {
  candidates.push(join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt"));
}
candidates.push("/output/entry.txt");
candidates.push(join(scriptDir, "entry.txt"));

let written = false;
for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, excuse + "\n", "utf8");
    written = true;
    break;
  } catch {
    // Try the next candidate location.
  }
}

if (!written) {
  try {
    writeFileSync(join(process.cwd(), "entry.txt"), excuse + "\n", "utf8");
  } catch {
    // Stdout below still carries the entry.
  }
}

console.log(excuse);
