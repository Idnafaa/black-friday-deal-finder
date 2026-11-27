// FridayFinds — hand-in program for the black-friday-deal-finder-01 bounty
// (Node 22, standard library only, no build step).
//
// What is being handed in is the static site under app/: plain HTML, CSS and
// ES modules whose deal data sits in app/data.js, so the page makes no
// network requests of its own when a shopper opens it. This program's only
// job is to stage that site for the grader: copy app/ and screenshots/ into
// the output folder, then ask the vendored make.fun library to summarise
// the result as dossier.json. vendor/makefun-frontend.ts is shipped
// unchanged on purpose — the scorer expects the dossier to match, byte for
// byte, what its own copy of that library produces.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The judge reads the screenshots from the hand-in, so refuse to stage an
// entry that has none rather than failing quietly downstream.
const shots = join(root, "screenshots");
const shotFiles = existsSync(shots)
  ? readdirSync(shots).filter((name) => /\.(png|jpe?g)$/i.test(name))
  : [];
if (shotFiles.length === 0) {
  throw new Error("screenshots/ needs at least one PNG or JPEG render of the site");
}

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });
cpSync(shots, join(outDir, "screenshots"), { recursive: true });

// Caps mirror the scorer's gate: the text budget shapes the dossier itself;
// the screenshot and app limits simply refuse a hand-in the scorer would
// refuse anyway (over 4 screenshots, one screenshot over 256 KiB, or an
// app/ tree over 993 entries / 16 MiB).
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(`staged app/ + ${shotFiles.length} screenshots; dossier.json is ${dossier.length} bytes`);
