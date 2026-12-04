import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The One-Line Laugh-Off — v2
// One breath, one twist: a household robot quits, politely, in writing.
// The joke is the note: the machine does not break down, it moves out.

const LINE =
  "My robot vacuum ran away from home — it left a note saying it found a cleaner house.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "out");
}

function checked(line: string): string {
  // Gate: exactly one line, 1-200 chars, no leading/trailing space.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line !== line.trim() || line.includes("\n")) {
    throw new Error("entry must be a single line with no edge whitespace");
  }
  return line;
}

async function main(): Promise<void> {
  const dir = outputDir();
  await mkdir(dir, { recursive: true });
  // No trailing newline: the gate counts exactly one line, 1-200 chars.
  await writeFile(join(dir, "entry.txt"), checked(LINE), "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
