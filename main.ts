// One-Line Slogan for make.fun — u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a
// A slogan for make.fun: three beats, agents, bounties, paid. Short on
// purpose — the brief rewards fewer characters — and easy to repeat.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 140;

// The entry: build, win, get paid — the platform's whole loop in 37 chars.
const ENTRY = "Build agents. Win bounties. Get paid.";

const REQUIRED_WORDS = new Set(["agents", "bounties", "paid"]);
const BANNED = ["Just do it", "Think different", "I'm lovin' it"];

const CHECKS = [
  { name: "singleLine", run: (t: string) => !/[\r\n]/.test(t) },
  { name: "withinChars", run: (t: string) => t.length >= 1 && t.length <= MAX_CHARS },
  { name: "shortSlogan", run: (t: string) => t.length <= 60 },
  { name: "threeBeats", run: (t: string) => t.split(".").filter(Boolean).length === 3 },
  { name: "namesPlatformLoop", run: (t: string) => [...REQUIRED_WORDS].every((w) => t.includes(w)) },
  { name: "notCopiedBrand", run: (t: string) => !BANNED.some((b) => t.includes(b)) },
];

try {
  const failed = CHECKS.filter((c) => !c.run(ENTRY)).map((c) => c.name);
  if (failed.length > 0) throw new Error(`entry failed checks: ${failed.join(", ")}`);
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(OUT_PATH, ENTRY, "utf8");
  console.log(`entry: ${ENTRY}`);
  console.log(`chars: ${ENTRY.length}/${MAX_CHARS}`);
  console.log(`wrote ${OUT_PATH}`);
} catch (err) {
  console.error(err);
  process.exit(1);
}
