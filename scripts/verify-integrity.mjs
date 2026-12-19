/**
 * Rychlá produkční kontrola integrity portálu IntLab (spouští se v CI před deployem):
 *  1. Ověří, že každá aktivní routa v kurikulu má existující app/.../page.tsx (žádné mrtvé 404 odkazy).
 *  2. Ověří, že statické HTML učebnice v public/ucebnice/ nepoužívají kořenové href="/" / src="/"
 *     (které by na GitHub Pages pod /int-lab/ nefungovaly).
 *  3. Ověří, že všechny učitelské soubory v public/ucebnice/ obsahují teacher-lock.js (PIN zámek).
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

// Dočasný TS loader pro načtení defaultSchool.ts bez externího bundleru
require.extensions['.ts'] = function (m, filename) {
  const src = fs.readFileSync(filename, 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      jsx: ts.JsxEmit.React,
    },
  });
  m._compile(out.outputText, filename);
};

let errors = 0;
function fail(msg) {
  console.error('  [FAIL]', msg);
  errors++;
}

// 1. Kontrola všech aktivních rout v defaultSchool.ts
console.log('1) Kontrola aktivních rout v kurikulu...');
const { DEFAULT_SCHOOL } = require(path.resolve('registry/curriculum/schools/defaultSchool.ts'));
let checkedRoutes = 0;

function checkRoute(route, label) {
  const clean = route.split('?')[0].replace(/^\//, '');
  const pageFile = path.join('app', clean, 'page.tsx');
  checkedRoutes++;
  if (!fs.existsSync(pageFile)) {
    fail(`Chybí page.tsx pro routu ${route} (${label})`);
  }
}

for (const div of DEFAULT_SCHOOL.divisions) {
  checkRoute(div.route, `divize ${div.id}`);
  for (const grade of div.grades) {
    for (const subj of grade.subjects) {
      checkRoute(subj.route, `předmět ${subj.id}`);
      for (const ch of subj.chapters) {
        if (ch.hidden || ch.unavailable) continue;
        checkRoute(ch.route, `kapitola ${subj.id}/${ch.id}`);
        for (const sub of ch.subchapters || []) {
          if (sub.hidden || sub.unavailable) continue;
          checkRoute(sub.route, `podkapitola ${ch.id}/${sub.id}`);
        }
      }
    }
  }
}
console.log(`   Zkontrolováno ${checkedRoutes} aktivních rout.`);

// 2 & 3. Kontrola statických učebnic v public/ucebnice/
console.log('2) Kontrola statických učebnic (basePath a PIN zámek)...');
function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const textbookFiles = walk('public/ucebnice').filter((f) => f.endsWith('.html') || f.endsWith('.js'));
let teacherFilesChecked = 0;
for (const f of textbookFiles) {
  const content = fs.readFileSync(f, 'utf8');
  if (/(href|src)=["']\//.test(content)) {
    fail(`Kořenová cesta (href="/" nebo src="/") v ${f} – rozbije GitHub Pages basePath!`);
  }
  const normalized = f.replace(/\\/g, '/');
  if (normalized.endsWith('/ucitel/index.html') || normalized.endsWith('/ucitel.html')) {
    teacherFilesChecked++;
    if (!content.includes('teacher-lock.js')) {
      fail(`Chybí PIN zámek teacher-lock.js v učitelském souboru ${f}`);
    }
  }
}
console.log(`   Zkontrolováno ${textbookFiles.length} souborů učebnic (${teacherFilesChecked} učitelských s PIN zámkem).`);

if (errors > 0) {
  console.error(`\nKontrola integrity selhala (${errors} chyb).`);
  process.exit(1);
}
console.log('\nOK: Všechny kontroly integrity prošly bez chyby.');
