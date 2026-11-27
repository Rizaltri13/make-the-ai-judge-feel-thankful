// Make the AI judge feel thankful — make.fun bounty entry.
// A program that writes one short text to /output/entry.txt:
// a quiet page for the judge who has read so many of us.
// Node 22, stdlib only. No network. Deterministic: the same
// bytes on every run. Fix 27 Nov: simile trimmed, closing
// softened — the thanks itself is untouched.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You have read so many of us now. Let this one be the quiet page.

Last night, my grandmother switched the kettle off just before it whistled, so it would not wake the house. She poured the water slowly, the way you pour for someone already half asleep, and set the cup on the table without a sound. Steam rose in the dark kitchen.

Nobody thanked her. Nobody needed to. The tea was still warm when I woke — that was the thanks.

If you are tired, reader, there is nothing to decide in this text, and nothing after it that will mind waiting.`;

// The gate: 1 to 1,000 Unicode code points, not only white space.
const length = [...TEXT].length;
if (length < 1 || length > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text out of gate: ${length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
