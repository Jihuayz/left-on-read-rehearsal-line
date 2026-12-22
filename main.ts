// The excuse you send after the silence has already said too much —
// and, crucially, still not the actual reply they were waiting for.
// Gate: one sentence, 1..240 characters, written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 240;

// The joke is the rehearsal: the message was never ignored, it was
// over-produced. Six drafts, all rejected, until the delay itself
// needed an apology — which is this sentence, still not the reply.
const LINE =
  "Sorry, I read it, drafted six replies, hated all six, and by the " +
  "time I picked one it needed its own apology.";

function checkLine(text: string): string {
  if (text.trim() !== text) throw new Error("line must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("line must stay on one line");
  if (/https?:|@\w/.test(text)) throw new Error("no links or handles allowed");
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) throw new Error("exactly one sentence");
  const count = Array.from(text).length;
  if (count === 0 || count > MAX_CHARS) {
    throw new Error(`line is ${count} characters, gate allows 1..${MAX_CHARS}`);
  }
  return text;
}

function main(): void {
  const line = checkLine(LINE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`left-on-read excuse written (${Array.from(line).length} chars)`);
}

main();
