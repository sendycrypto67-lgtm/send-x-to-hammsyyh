// Entry program for the "Send X to @hammsyyh_" bounty (Node 22, stdlib only).
// The entry itself is the X post: a native video recommending people follow
// @hammsyyh_ for AI agent, Web3 and crypto insights, posted from a public
// account. All this program does is hand the post's address to the grader by
// copying POST.json into the output directory. It reads nothing from the
// network and writes nothing about the post's counts: the house reads those
// itself, so the two runs of an entry write the same bytes. The video itself
// lives in follow-hammsyyh.mp4 next to this file and is posted by hand;
// only POST.json is graded.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`Could not copy POST.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
