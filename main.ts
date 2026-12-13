// Lantern Banner — Bellwatch Tactics: the hand-in program.
//
// The game itself is the static page in game/ (one self-contained index.html,
// no network, no assets). This program copies game/ and screenshots/ beside
// it into /output — or $MAKEFUN_OUTPUT_DIR outside the grader — then builds
// /output/dossier.json with the vendored make.fun library, which is the
// summary the judge reads: the game's source outline plus its screenshots.
//
// After writing, it reads dossier.json back and rebuilds the dossier from the
// same output tree; the two must agree byte for byte, or the program exits 1
// rather than hand in something the gate would rebuild differently.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it:    node serve.ts   then open http://localhost:8080

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/* The scorer's caps, so a local run refuses exactly what the gate would. */
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

let dossier: Uint8Array;
try {
  dossier = buildDossier(outDir, caps);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier refused — ${err.message}`);
    process.exit(1);
  }
  throw err;
}

const dossierPath = join(outDir, 'dossier.json');
writeFileSync(dossierPath, dossier);

/* Byte-compare read-back: what landed on disk, and a fresh rebuild from the
   same tree, must both equal the bytes we meant to hand in. */
const onDisk = readFileSync(dossierPath);
const rebuilt = buildDossier(outDir, caps);
const same = (a: Uint8Array, b: Uint8Array) =>
  a.length === b.length && a.every((byte, i) => byte === b[i]);
if (!same(onDisk, dossier) || !same(rebuilt, dossier)) {
  console.error('main.ts: dossier.json read-back mismatch — refusing to hand in.');
  process.exit(1);
}

console.log(
  `Lantern Banner handed in: game/ + screenshots/ copied to ${outDir}, ` +
  `dossier.json ${dossier.length} bytes, read-back verified byte-identical.`,
);
