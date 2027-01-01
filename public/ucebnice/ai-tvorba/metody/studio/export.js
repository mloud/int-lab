/* ==========================================================================
   Metoda 2: Google AI Studio (Build) — export na GitHub Pages a Firebase (0 Kč)
   Předpokládá bezplatný GitHub účet + přijatou pozvánku do školní organizace (0 Kč).
   ========================================================================== */

(function () {
  'use strict';

  var FINAL_PAGES_PROMPT = [
    'Připrav projekt pro bezchybné nasazení na GitHub Pages (v podsložce repozitáře):',
    '1. Ve vite.config.ts nastav base: "./".',
    '2. Zkontroluj index.html a celý projekt: odstraň neexistující odkazy (např. /index.css) a žádné cesty k souborům nesmí začínat kořenovým lomítkem "/".',
    '3. Do <head> v index.html přidej jednoduchou inline SVG ikonu (<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,..." />), aby prohlížeč nehledal /favicon.ico a nevypisoval 404.',
    '4. Ověř, že projekt nepoužívá Gemini API ani žádné API klíče.',
    '5. Vytvoř soubor .github/workflows/deploy.yml pro automatický build Vite na GitHub Pages (větve main i master, workflow_dispatch, permissions contents: read, pages: write, id-token: write, node-version: 22, npm install --legacy-peer-deps, npm run build, actions/configure-pages@v5, actions/upload-pages-artifact@v3 s path: "./dist" a actions/deploy-pages@v4).'
  ].join('\n');

  var FIREBASE_RULES_JSON = [
    '{',
    '  "rules": {',
    '    ".read": false,',
    '    ".write": false,',
    '    "apps": {',
    '      "boss-fight": {',
    '        "rooms": {',
    '          "$roomId": {',
    '            ".read": true,',
    '            ".write": "$roomId.matches(/^[0-9]{4}$/)",',
    '            "players": {',
    '              "$playerId": {',
    '                ".validate": "newData.hasChildren([\'name\']) && newData.child(\'name\').isString() && newData.child(\'name\').val().length <= 24"',
    '              }',
    '            }',
    '          }',
    '        },',
    '        "quizzes": {',
    '          ".read": true,',
    '          "$quizId": {',
    '            ".write": true,',
    '            ".validate": "newData.hasChildren([\'title\', \'questions\']) && newData.child(\'title\').isString() && newData.child(\'title\').val().length <= 80"',
    '          }',
    '        }',
    '      }',
    '    }',
    '  }',
    '}'
  ].join('\n');

  window.AiTvorbaRegistry.registerExport('studio', {
    title: 'Export a nasazení z Google AI Studia (0 Kč, bez karty)',
    subtitle: 'Stačí bezplatný GitHub účet a pozvánka od správce do školní organizace — vše ostatní připraví 1 závěrečný prompt.',
    alertType: 'tip',
    alertTitle: 'Bez Google Cloud Billingu a bez ručního psaní YAML souborů',
    alertText:
      'Tlačítko Publish (Cloud Run) na školních EDU účtech vyžaduje platební kartu — nepoužívejte ho. Po dokončení aplikace stačí v AI Studiu odeslat 1 závěrečný prompt a projekt uložit rovnou do vaší školní GitHub organizace.',
    methods: [
      {
        recommended: true,
        badge: 'Doporučeno · 0 Kč · Web',
        title: '1. GitHub (školní organizace) → GitHub Pages',
        meta: 'Veřejný odkaz zdarma pro žáky všech věků — snadno ho vložíte do Google Učebny i na školní Google Web.',
        steps: [
          'Mějte založený bezplatný GitHub účet a přijatou pozvánku od správce do vaší [[školní organizace]].',
          'Po dokončení aplikace odešlete v Google AI Studiu závěrečný prompt níže.',
          'V horní liště AI Studia klikněte na [[Save to GitHub]], přihlaste se ke svému účtu a založte nový veřejný ([[Public]]) repozitář rovnou ve vaší [[školní organizaci]].'
        ],
        snippets: [
          {
            title: '1) Závěrečný prompt v Google AI Studiu (odešlete před Save to GitHub):',
            code: FINAL_PAGES_PROMPT,
            copyable: true
          }
        ]
      },
      {
        recommended: false,
        onlyForApps: ['studio-u4'],
        badge: 'Pro Úroveň 4 · 0 Kč · DB',
        title: '2. Školní databáze Firebase (Spark)',
        meta: 'Jednorázové nastavení pro živé třídní hry (až 100 žáků současně, bez karty) — 1 databáze poslouží všem učitelům a aplikacím školy.',
        steps: [
          'Na console.firebase.google.com založte 1 projekt na bezplatném tarifu [[Spark]] (bez karty; na školních EDU účtech bývá blokováno, použijte běžný osobní Gmail).',
          'V levém menu otevřete [[Build]] → [[Realtime Database]] → [[Create Database]] a zvolte evropský server [[europe-west1]].',
          'V záložce [[Rules]] vložte bezpečnostní pravidla níže a klikněte na [[Publish]] (chrání zbytek databáze a hlídá velikost dat).',
          'V [[Project Settings ⚙]] → [[Your apps]] → [[Web (</>)]] zkopírujte 7řádkový firebaseConfig a vložte jej do části 2 promptu (pak publikujte přes kartu 1 na GitHub Pages).'
        ],
        snippets: [
          {
            title: 'Bezpečnostní pravidla pro Firebase Realtime Database (záložka Rules):',
            code: FIREBASE_RULES_JSON,
            copyable: true
          },
          {
            title: 'Jedna databáze pro celou školu (0 Kč):',
            code: 'Ostatní učitelé si Firebase nemusí zakládat — stačí stejný firebaseConfig v nasazené aplikaci. Každá třída dostane vlastní 4místný kód místnosti a další budoucí třídní aplikace přidáte jednoduše jako další větev pod „apps“.',
            copyable: false
          }
        ]
      }
    ]
  });
})();
