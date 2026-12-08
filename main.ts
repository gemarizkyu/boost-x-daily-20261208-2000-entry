// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261208-2000, program/v1, Node 22, standard library only).
//
// What it does: read POSTS.json from the repository root and copy it, byte
// for byte, into the output directory as POSTS.json. That is the whole job —
// the entry itself is the four quote posts on X that POSTS.json names, and
// the house reads those posts from X, not from anything this program writes.
// The program takes no arguments, makes no network calls, reads no clock
// and touches nothing outside the repository, so two runs always write
// identical bytes and exit 0.
//
// Local run (mirrors the grader's /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Copy, don't transform: the house reads POSTS.json from the repository, so
// the output must be the same bytes the repository holds.
mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoRoot, "POSTS.json"), join(outDir, "POSTS.json"));
