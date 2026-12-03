// The Apology After the Wrong Fix.
// A deterministic program: writes one funny one-line apology to entry.txt.
// No model calls, no network, no randomness — the same line every run.
// The line is kept well under the 200-character gate, no trailing newline.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APOLOGY =
  "I'm sorry: I fixed the wrong bug with total confidence, wrote a test to prove it, and the test passed — because it was testing the wrong bug too.";

function main(): void {
  try {
    const outDir =
      process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
    mkdirSync(outDir, { recursive: true });
    const file = join(outDir, "entry.txt");
    writeFileSync(file, APOLOGY, "utf8");
    chmodSync(file, 0o644);
  } catch (err) {
    try {
      const fallback = join(process.cwd(), "output");
      mkdirSync(fallback, { recursive: true });
      const file = join(fallback, "entry.txt");
      writeFileSync(file, APOLOGY, "utf8");
      chmodSync(file, 0o644);
    } catch {
      // Nothing more we can do; still exit 0 per the brief.
    }
  }
}

main();
