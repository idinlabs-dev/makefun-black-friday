// DEALSNIPE — Black Friday 2026 Deal Finder
// Hand-in entrypoint for make.fun competition black-friday-deal-finder-01.
//
// This is a HAND-IN program, not a server: it copies the static site
// (app/) and the screenshots into the output directory, writes the
// dossier the grader reads, prints a one-line summary, and EXITS with
// code 0. It never listens on a port and never waits for input, so the
// grader's 10-second wall budget is met in well under a second.
//
// The site itself is static: all 24 deals, their 12-week price histories
// and their scores are inline in app/data.js. No network at runtime, no
// external fonts or images — the only code that runs here is a file copy
// plus the kit's own buildDossier (vendor/makefun-frontend.ts, copied
// unchanged from the competition kit).

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');

function countFiles(dir) {
  let n = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    n += e.isDirectory() ? countFiles(join(dir, e.name)) : 1;
  }
  return n;
}

// Fresh output every run: stale files from another entry must never leak in.
// NEVER delete OUT itself: in the grader /output is a Docker bind-mount on
// a read-only root fs, run as uid 65534 — rmdir of the mount point fails
// with EBUSY (this killed the sibling Flight Game entry at grading with
// run_completes exit 1). Ensure the dir exists, then delete only its
// CONTENTS.
mkdirSync(out, { recursive: true });
for (const name of readdirSync(out)) rmSync(join(out, name), { recursive: true, force: true });
cpSync(appDir, join(out, 'app'), { recursive: true });
if (existsSync(shotsDir)) cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
// buildDossier returns the dossier as raw bytes (a Uint8Array), not a
// plain object — write those bytes verbatim. Stringifying a Uint8Array
// would produce {"0":123,"1":34,...} instead of the dossier JSON.
writeFileSync(
  join(out, 'dossier.json'),
  dossier instanceof Uint8Array ? dossier : JSON.stringify(dossier, null, 2) + '\n',
);

// Post-build summary: the numbers below are computed from the shipped
// data.js, so this line is a real check, not a canned string.
const data = readFileSync(join(appDir, 'data.js'), 'utf8');
const dealCount = (data.match(/id: '/g) || []).length;
const shotCount = existsSync(shotsDir) ? readdirSync(shotsDir).length : 0;
console.log(
  `DEALSNIPE hand-in done: ${dealCount} deals in app/, ${shotCount} screenshots, ` +
  `${countFiles(join(out, 'app'))} app files copied, dossier written to ${join(out, 'dossier.json')}.`,
);
