// The Monday Excuse Line — one line, 160 characters or fewer,
// written to /output/entry.txt. No setup, no follow-up: the line is the entry.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your context window still holds Friday's 4 p.m. standup, so as far as you know Monday hasn't happened yet and you're still in that meeting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
