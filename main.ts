// Nine seconds before the deadline — make.fun entry
// (post-x-nine-seconds-before-the-20261129-0600).
//
// The entry is a post on X, not this program: a 10-second video of the final
// seconds before a bounty closes — entries landing, the leaderboard locking,
// the last entry sniping the final paid place — posted natively from the public
// account @masAL1804, with make.fun / @makefunai and the play code in its text.
//
// This program only hands the gate the post's address. It reads POST.json from
// the repository root, checks it is a JSON object whose url is an X post, and
// copies it to the output directory where the house reads it.
//
// Node 22, standard library only. No network, no secrets, nothing outside the
// repository is read.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'POST.json');
const TARGET = join(OUTPUT_DIR, 'POST.json');

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// A missing or unreadable POST.json is a hard failure: without it the gate
// has no post to read, so say so and stop instead of writing nothing.
let raw: string;
try {
  raw = readFileSync(SOURCE, 'utf8');
} catch (err) {
  fail(`cannot read ${SOURCE}: ${(err as Error).message}`);
}

// The gate refuses POST.json over 16384 bytes, so refuse it here first.
if (Buffer.byteLength(raw, 'utf8') > 16384) {
  fail(`POST.json is ${Buffer.byteLength(raw, 'utf8')} bytes, over the 16384-byte cap`);
}

let data: unknown;
try {
  // Strip a UTF-8 byte-order mark first: a POST.json saved with one would
  // otherwise fail JSON.parse even though the content is fine.
  data = JSON.parse(raw.replace(/^\uFEFF/, ''));
} catch (err) {
  fail(`POST.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof data !== 'object' || data === null || Array.isArray(data)) {
  fail('POST.json must be a JSON object like {"url": "https://x.com/<handle>/status/<id>"}');
}

const url = (data as Record<string, unknown>).url;
if (typeof url !== 'string' || !/^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/\S+\/status\/\d+/.test(url)) {
  fail(`POST.json url is not an X post address: ${String(url)}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);
console.log(`POST.json copied to ${TARGET}: ${url}`);
