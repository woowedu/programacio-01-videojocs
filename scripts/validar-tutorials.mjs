#!/usr/bin/env node
// Valida l'estructura dels tutorials MakeCode del repositori.
// Sense dependències: només Node.js (>= 18).
// A GitHub Actions, els errors surten com a anotacions sobre el fitxer i la línia.

import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(process.argv[2] ?? ".");
const IN_CI = process.env.GITHUB_ACTIONS === "true";
const TUTORIAL_RE = /^sessio-\d{2}\.md$/;
const MAX_CAPTION = 600; // caràcters abans del primer bloc de codi (avís)

let errors = 0;
let warnings = 0;

function report(level, file, line, msg) {
  if (level === "error") errors++;
  else warnings++;
  if (IN_CI) {
    console.log(`::${level} file=${file}${line ? `,line=${line}` : ""}::${msg}`);
  } else {
    const tag = level === "error" ? "ERROR" : "AVÍS ";
    console.log(`${tag} ${file}${line ? `:${line}` : ""} · ${msg}`);
  }
}
const error = (f, l, m) => report("error", f, l, m);
const warn = (f, l, m) => report("warning", f, l, m);

// --- pxt.json ---------------------------------------------------------------
let pxt;
try {
  pxt = JSON.parse(readFileSync(join(ROOT, "pxt.json"), "utf8"));
} catch (e) {
  error("pxt.json", 0, `No es pot llegir pxt.json: ${e.message}`);
  finish();
}

const files = Array.isArray(pxt.files) ? pxt.files : [];
if (!pxt.dependencies?.device) {
  error("pxt.json", 0, "Falta la dependència \"device\" (necessària per a MakeCode Arcade).");
}
for (const f of files) {
  if (!existsSync(join(ROOT, f))) error("pxt.json", 0, `El fitxer «${f}» és a \"files\" però no existeix.`);
}

const onDisk = readdirSync(ROOT).filter((f) => TUTORIAL_RE.test(f)).sort();
const listed = files.filter((f) => TUTORIAL_RE.test(f)).sort();
for (const f of onDisk) {
  if (!listed.includes(f)) error("pxt.json", 0, `«${f}» existeix però no és a \"files\": MakeCode no el trobarà.`);
}
if (onDisk.length === 0) error(".", 0, "No hi ha cap tutorial (sessio-NN.md).");

// --- README ----------------------------------------------------------------
const readme = existsSync(join(ROOT, "README.md")) ? readFileSync(join(ROOT, "README.md"), "utf8") : "";
if (!readme) error("README.md", 0, "Falta el README.md.");

// --- Cada tutorial ----------------------------------------------------------
for (const file of onDisk) {
  const name = file.replace(/\.md$/, "");
  const lines = readFileSync(join(ROOT, file), "utf8").split(/\r?\n/);

  if (!/^# \S/.test(lines[0] ?? "")) error(file, 1, "La primera línia ha de ser el títol (# ...).");
  if (!lines.some((l) => /^### @explicitHints true\s*$/.test(l))) {
    warn(file, 1, "Recomanat: «### @explicitHints true» perquè les pistes no surtin soles.");
  }

  const steps = [];
  let inFence = false;
  let fenceLine = 0;
  let hintOpen = 0;
  let pendingTutorialHint = 0;

  lines.forEach((l, i) => {
    const n = i + 1;
    if (/^```/.test(l)) {
      if (!inFence) {
        inFence = true;
        fenceLine = n;
        if (steps.length) steps.at(-1).sawCode = true;
        if (pendingTutorialHint && !/^```blocks\s*$/.test(l)) {
          error(file, n, "Després de «#### ~ tutorialhint» hi ha d'anar un bloc ```blocks.");
        }
        pendingTutorialHint = 0;
      } else {
        inFence = false;
      }
      return;
    }
    if (inFence) return;

    if (/^## /.test(l)) steps.push({ title: l.slice(3).trim(), line: n, caption: 0, sawCode: false });
    else if (steps.length && !steps.at(-1).sawCode && l.trim() && !/^#### /.test(l)) {
      steps.at(-1).caption += l.trim().length;
    }
    if (/^#### ~ tutorialhint/.test(l)) {
      if (steps.length) steps.at(-1).sawCode = true;
      pendingTutorialHint = n;
    }
    if (/^~hint /.test(l)) {
      if (hintOpen) error(file, n, `Pista oberta a la línia ${hintOpen} sense tancar (hint~).`);
      hintOpen = n;
      if (steps.length) steps.at(-1).sawCode = true;
    }
    if (/^hint~\s*$/.test(l)) {
      if (!hintOpen) error(file, n, "«hint~» sense «~hint» d'obertura.");
      hintOpen = 0;
    }
    for (const m of l.matchAll(/!\[[^\]]*\]\((\/static\/[^)\s]+)\)/g)) {
      if (!existsSync(join(ROOT, "docs", m[1]))) error(file, n, `Imatge no trobada: docs${m[1]}`);
    }
  });

  if (inFence) error(file, fenceLine, "Bloc de codi sense tancar (```).");
  if (hintOpen) error(file, hintOpen, "Pista sense tancar (falta «hint~»).");
  if (pendingTutorialHint) error(file, pendingTutorialHint, "«#### ~ tutorialhint» sense bloc de codi.");

  if (steps.length < 3) error(file, 1, `Massa pocs passos (${steps.length}); calen almenys 3.`);
  if (steps.length && !/@showdialog/.test(steps[0].title)) {
    warn(file, steps[0].line, "El primer pas sol ser una presentació amb @showdialog.");
  }
  const seen = new Map();
  for (const s of steps) {
    if (seen.has(s.title)) error(file, s.line, `Títol de pas repetit (també a la línia ${seen.get(s.title)}).`);
    seen.set(s.title, s.line);
    if (s.caption > MAX_CAPTION) {
      warn(file, s.line, `Text llarg (${s.caption} caràcters): sortirà el botó «Més». Valora partir el pas.`);
    }
  }

  // Solució de referència compilable
  for (const f of ["pxt.json", "main.ts"]) {
    if (!existsSync(join(ROOT, "solucions", name, f))) {
      error(file, 1, `Falta la solució de referència: solucions/${name}/${f}`);
    }
  }

  // Enllaç al README
  const url = `#tutorial:https://github.com/woowedu/${pxt.name}/${name}`;
  if (readme && !readme.includes(url)) error("README.md", 0, `El README no enllaça el tutorial «${name}».`);

  console.log(`✔ ${file}: ${steps.length} passos`);
}

finish();

function finish() {
  console.log(`\n${errors} error(s), ${warnings} avís/avisos.`);
  process.exit(errors ? 1 : 0);
}
