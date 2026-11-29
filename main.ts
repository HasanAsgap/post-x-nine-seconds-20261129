// post-x-nine-seconds-20261129 — entry for the make.fun bounty
// "Nine seconds before the deadline" (post-x-nine-seconds-before-the-20261129-0600).
//
// The entry itself is a post on X: a 10-second video about the final seconds
// before a contest closes — entries landing, the leaderboard locking, the last
// entry sniping the final paid place — posted natively from the public account
// @masAL1804, with the bounty link, @makefunai and the play code in its text.
// This program does the one thing the gate needs: it copies POST.json, which
// holds that post's address, from the repository into the output directory,
// where the house reads it and then reads the post's counts from X.
//
// Node 22, standard library only. No network, no secrets, nothing outside
// this repository is read or run.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//   cat out/POST.json

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'POST.json');
const TARGET = join(OUTPUT_DIR, 'POST.json');

// Read first so a malformed POST.json fails loudly instead of silently
// copying a file the gate would refuse. The gate caps POST.json at 16384
// bytes, so enforce that here too.
const raw = readFileSync(SOURCE, 'utf8');
if (Buffer.byteLength(raw, 'utf8') > 16384) {
  throw new Error(`POST.json is over the 16384-byte cap: ${Buffer.byteLength(raw, 'utf8')} bytes`);
}
const parsed: unknown = JSON.parse(raw);
if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  throw new Error('POST.json must be a JSON object like {"url": "https://x.com/<handle>/status/<id>"}');
}
const url = (parsed as Record<string, unknown>).url;
if (typeof url !== 'string' || !/^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/\S+\/status\/\d+/.test(url)) {
  throw new Error(`POST.json url is not an X post address: ${String(url)}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);
console.log(`POST.json copied to ${TARGET}: ${url}`);
