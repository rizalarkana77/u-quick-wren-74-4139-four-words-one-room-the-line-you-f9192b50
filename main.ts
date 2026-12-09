// Four Words, One Room: The Line You Said Out Loud
// One line, at most 140 characters: a sentence of direct speech said
// out loud in a room and immediately regretted, with at most one
// sentence of context before it. No real names, no company names.
//
// The room: a packed elevator gone silent right after layoffs were
// announced. The regret is in the timing — cheerful small talk about
// parking, said to people who may have just lost their jobs. It
// sounds spoken, not written: the filler "Well —" is how the sentence
// escaped before the thought finished.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  'In the packed, silent elevator after layoffs were announced: "Well — at least parking gets easier now."';

// Gate guard: the sealed scorer accepts 1..140 characters only.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} characters, outside 1..140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
