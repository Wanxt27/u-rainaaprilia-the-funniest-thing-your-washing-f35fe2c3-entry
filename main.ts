// The Funniest Thing Your Washing Machine Would Say
// Node 22, stdlib only. Writes one first-person line from the washing
// machine — smug about the sock count — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I counted the socks going in — eleven. I counted them coming out — ten. I am not saying where the missing one went, but I am saying I know.";

// Sealed gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only whitespace. Refuse to write anything else.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(
    `entry line fails the gate: ${LINE.length} characters, must be 1-280 and non-blank`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} characters)`);
