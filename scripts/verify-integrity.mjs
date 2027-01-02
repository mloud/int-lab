/**
 * Rychlá produkční kontrola integrity portálu IntLab (spouští se v CI před deployem):
 *  1. Ověří, že každá aktivní routa v kurikulu všech škol má existující app/.../page.tsx (žádné 404).
 *  2. Ověří, že statické HTML učebnice v public/ucebnice/ nepoužívají kořenové href="/" / src="/".
 *  3. Ověří, že všechny učitelské soubory v public/ucebnice/ obsahují teacher-lock.js (PIN zámek).
 *  4. Ověří platnost app/manifest.json, existenci jeho ikon v public/ a absenci triviálních PINů ('1234').
 *  5. Ověří, že React komponenty (.tsx) nepoužívají pevné kořenové src="/..." (rozbíjí GitHub Pages basePath).
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

// Dočasný TS loader pro načtení školních registrů bez externího bundleru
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

// 1. Kontrola všech aktivních rout ve všech školách (defaultSchool.ts + zsSchool.ts)
console.log('1) Kontrola aktivních rout v kurikulu (statické + dynamické [...slug])...');
const { DEFAULT_SCHOOL } = require(path.resolve('registry/curriculum/schools/defaultSchool.ts'));
const { ZS_SCHOOL } = require(path.resolve('registry/curriculum/schools/zsSchool.ts'));
const { getDynamicSpecializovanaRouteMap } = require(path.resolve('registry/curriculum/dynamicSpecializovanaRoutes.ts'));
const dynamicRoutes = getDynamicSpecializovanaRouteMap();
const schools = [DEFAULT_SCHOOL, ZS_SCHOOL];
const seenRoutes = new Set();
let checkedRoutes = 0;

function checkRoute(route, label) {
  const clean = route.split('?')[0].replace(/^\//, '');
  const routePath = `/${clean}`;
  const pageFile = path.join('app', clean, 'page.tsx');
  checkedRoutes++;
  if (seenRoutes.has(clean)) return;
  seenRoutes.add(clean);
  const hasStatic = fs.existsSync(pageFile);
  const hasDynamic = dynamicRoutes.has(routePath);
  if (!hasStatic && !hasDynamic) {
    fail(`Chybí page.tsx i dynamická routa pro ${route} (${label})`);
  } else if (hasStatic && hasDynamic) {
    fail(`Kolize routy ${route}: existuje jak statický ${pageFile}, tak dynamický záznam v dynamicSpecializovanaRoutes.ts`);
  }
}

for (const school of schools) {
  for (const div of school.divisions) {
    checkRoute(div.route, `${school.id} / divize ${div.id}`);
    for (const grade of div.grades) {
      for (const subj of grade.subjects) {
        checkRoute(subj.route, `${school.id} / předmět ${subj.id}`);
        for (const ch of subj.chapters) {
          if (ch.hidden || ch.unavailable) continue;
          checkRoute(ch.route, `${school.id} / kapitola ${subj.id}/${ch.id}`);
          for (const sub of ch.subchapters || []) {
            if (sub.hidden || sub.unavailable) continue;
            checkRoute(sub.route, `${school.id} / podkapitola ${ch.id}/${sub.id}`);
          }
        }
      }
    }
  }
}

for (const routePath of dynamicRoutes.keys()) {
  const clean = routePath.replace(/^\//, '');
  const pageFile = path.join('app', clean, 'page.tsx');
  if (fs.existsSync(pageFile)) {
    fail(`Kolize dynamické routy ${routePath} se statickým souborem ${pageFile}`);
  }
  if (!seenRoutes.has(clean)) {
    fail(`Osiřelá dynamická routa ${routePath} v dynamicSpecializovanaRoutes.ts (není v aktivním kurikulu)`);
  }
}
console.log(`   Zkontrolováno ${checkedRoutes} aktivních rout (${seenRoutes.size} unikátních ve ${schools.length} školách, z toho ${dynamicRoutes.size} dynamických [...slug]).`);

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
    if (!/<meta\s+name=["']robots["'][^>]*noindex/i.test(content)) {
      fail(`Chybí <meta name="robots" content="noindex, nofollow"> v učitelském souboru ${f}`);
    }
  }
}
console.log(`   Zkontrolováno ${textbookFiles.length} souborů učebnic (${teacherFilesChecked} učitelských s PIN zámkem a noindex).`);

// 4. Kontrola manifest.json, ikon a zabezpečení učitelských PINů
console.log('3) Kontrola manifest.json, ikon a učitelských PINů...');
const manifestPath = path.resolve('app/manifest.json');
if (!fs.existsSync(manifestPath)) {
  fail('Chybí app/manifest.json');
} else {
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    for (const icon of manifest.icons || []) {
      const iconRel = String(icon.src || '').replace(/^\//, '');
      if (!iconRel || !fs.existsSync(path.resolve('public', iconRel))) {
        fail(`Ikona "${icon.src}" z app/manifest.json neexistuje v public/`);
      }
    }
  } catch (err) {
    fail(`Neplatný JSON v app/manifest.json: ${err.message}`);
  }
}

if (!fs.existsSync(path.resolve('public/og-banner.png'))) {
  fail('Chybí sdílecí banner public/og-banner.png (OpenGraph / Twitter Card)');
}

const pinGuardFiles = [
  'components/ui/TaskKit.tsx',
  'components/specializovana/programovani/scratch/ScratchShared.tsx',
  'components/specializovana/programovani/microbit/MicrobitShared.tsx',
  'components/informatika/grafy/procvicovani/ChartsPracticeChapter.tsx',
  'components/informatika/informacni-systemy/test/isTestData.ts',
];
for (const rel of pinGuardFiles) {
  const content = fs.readFileSync(path.resolve(rel), 'utf8');
  if (/['"]1234['"]/.test(content) || /teacherPin:\s*['"][^'"]+['"]/.test(content)) {
    fail(`Nalezen nebezpečný plaintext PIN v ${rel} – použij verifyPinHash() / DEFAULT_TEACHER_PIN_HASH!`);
  }
}
console.log(`   Manifest a ${pinGuardFiles.length} modulů učitelských PINů v pořádku.`);

// 5. Kontrola kořenových src="/..." v React souborech (ochrana GitHub Pages basePath)
console.log('4) Kontrola kořenových cest src="/..." v React komponentách...');
const reactFiles = [...walk('app'), ...walk('components')].filter((f) => f.endsWith('.tsx'));
const rootSrcRegex = /\bsrc=["']\/(?!\/|int-lab\/)/;
for (const f of reactFiles) {
  const lines = fs.readFileSync(f, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*')) return;
    if (rootSrcRegex.test(line)) {
      fail(`Kořenová cesta src="/..." v ${f}:${idx + 1} – použij resolveStaticAssetHref() kvůli basePath!`);
    }
  });
}
console.log(`   Zkontrolováno ${reactFiles.length} React (.tsx) souborů bez rozbitých kořenových src="/...".`);

if (errors > 0) {
  console.error(`\nKontrola integrity selhala (${errors} chyb).`);
  process.exit(1);
}
console.log('\nOK: Všechny kontroly integrity prošly bez chyby.');
