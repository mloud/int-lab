# Standard pro tvorbu interaktivních webových učebnic v IntLabu

Tento dokument zachycuje závazný architektonický, didaktický, vizuální a bezpečnostní standard pro tvorbu **samostatných interaktivních učebnic** v portálu IntLab. Referenční implementací je učebnice **BBC micro:bit** (`public/ucebnice/microbit/`).

---

## 1. Filozofie a zařazení v portálu IntLab

1. **Nezávislost na ročnících:** Učebnice je použitelná napříč ročníky i typy škol (ZŠ, SŠ, kroužky). **Nikdy** se pevně neváže jen do jedné třídy — má vlastní vyhrazenou **Zónu 2 („Interaktivní učebnice“)** na hlavní stránce IntLabu.
2. **Čisté statické HTML + CSS + Vanilla JS (`public/ucebnice/<slug>/`):**
   - Učebnice běží bez build kroku a bez závislosti na Reactu/bundleru.
   - Zachovává **100% offline přenositelnost** (funguje online v IntLabu, ve školní LAN i po zkopírování složky na flash disk).
   - Umožňuje pixelově přesné **16:9 promítání (`1280×720`)** a spolehlivý **tisk do PDF (A4)** bez vedlejších efektů globálního layoutu Next.js.
3. **Žádné duplicitní styly v lekcích:** Všechny snímky i metodické listy sdílejí centrální CSS/JS v `assets/`. V jednotlivých lekcích se nepíší žádné lokální `<style>` bloky — změna jednoho centrálního CSS souboru okamžitě aktualizuje celou učebnici.

---

## 2. Referenční adresářová struktura

```text
public/ucebnice/<slug>/
├── index.html                    # Žákovský rozcestník učebnice
├── ucitel/
│   └── index.html                # Samostatný učitelský rozcestník (chráněný PINem)
├── assets/
│   ├── css/
│   │   ├── tokens.css            # Fonty, barvy, stíny, zaoblení (IntLab design systém)
│   │   ├── hub.css               # Styly žákovského i učitelského rozcestníku
│   │   ├── slides.css            # 16:9 prezentační engine (1280×720) + A4 landscape tisk
│   │   ├── teacher.css           # Metodické listy + A4 portrait tisk
│   │   └── <domena>.css          # Doménové vizuální prvky (např. makecode.css)
│   └── js/
│       ├── catalog.js            # Jediný zdroj pravdy: BLOCKS, TOPICS, AIDS
│       ├── hub.js                # Vykreslení filtru kapitol, karet témat a pomůcek
│       ├── slides.js             # Škálování 16:9, progress bar, klávesy, fullscreen, přehled G
│       ├── teacher.js            # Tisk a spodní navigace Předchozí ↔ Další metodika
│       ├── teacher-lock.js       # Synchronní SHA-256 PIN zámek pro učitelskou sekci
│       └── <vizualy>.js          # Offline generátor vektorových SVG schémat (např. microbit-svg.js)
├── temata/
│   ├── 01-<nazev>/
│   │   ├── index.html            # Žákovská 16:9 prezentace (6–10 snímků)
│   │   └── ucitel.html           # Metodický list a vzorová řešení (chráněný PINem)
│   └── ...
└── pomucky/                      # Tiskové A4 pomůcky (PDF nebo izolované 100% HTML šablony)
```

---

## 3. Integrace nové učebnice do IntLabu (3 povinné kroky)

1. **Registrace v `registry/textbooks.ts`:** Přidat záznam do pole `STANDALONE_TEXTBOOKS`:
   - Nastavit `href: '/ucebnice/<slug>/index.html'` a **`isStaticHtml: true`** (komponenta `HomepageTextbooksSection.tsx` automaticky použije pomocnou funkci `resolveStaticAssetHref`, která doplní Next.js `basePath`, např. `/int-lab` na GitHub Pages, a přejde přes `window.location.assign` mimo Next.js RSC).
   - Popis karty (`description`) i štítek (`badge`) držet **krátké a zaměřené výhradně na obsah učiva** (ne na technickou formu typu 16:9, PDF či PIN).
   - Komponenta `HomepageTextbooksSection.tsx` zobrazuje učebnice jako kompaktní sekundární dlaždice (vizuálně menší a lehčí než hlavní karty ročníků), automaticky zarovnané do 1–3 sloupců podle počtu položek.
2. **Čistá vstupní routa `app/ucebnice/<slug>/page.tsx`:** Krátký klientský redirect přes `resolveStaticAssetHref('/ucebnice/<slug>/index.html')`, aby respektoval `basePath` na GitHub Pages i na localhostu.
3. **Návrat do portálu (vždy relativně!):** V horní liště učebnice musí být vždy odkaz **`← IntLab`** s **relativní** cestou (`href="../../"` v `index.html` a `href="../../../"` v `ucitel/index.html`) — **nikdy** kořenové `href="/"`, které by na GitHub Pages (`/int-lab/`) vyhodilo 404.

---

## 4. Datový katalog (`assets/js/catalog.js`)

Katalog je jediný zdroj dat pro žákovský i učitelský rozcestník i spodní navigaci metodik:

- **`BLOCKS` (tematické kapitoly):** `id`, `num`, `shortTitle`, `title`, `desc`, `color`, `colorDark`, `softBg` (4–5 tematických bloků barevně odlišených napříč učebnicí: např. teal `#0d9488`, blue `#2563eb`, violet `#7c3aed`, amber `#d97706`).
- **`TOPICS` (jednotlivé lekce):** `id` (shodné s názvem podsložky v `temata/`), `num` (`'01'`, `'02'`…), `block`, `title`, `desc`, `slides` (počet snímků), `duration` (`'1 vyučovací hodina'`), `tags[]` (3 klíčové pojmy), tematický mini-náhled (u micro:bitu 5×5 `led` pole) a volitelný objekt `aid` (přímý proklik na tiskovou pomůcku přímo na kartě lekce).
- **`AIDS` (tiskové pomůcky):** `id`, `title`, `desc`, `path`, `topicRef`, `btnLabel`, `external`.

---

## 5. Vizuální a designový standard (IntLab × Učebnice)

### 5.1 Typografie (`tokens.css`)
- **UI, nadpisy a texty:** `'Quicksand', 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif` (100% vizuální shoda s portálem IntLab).
- **Vizuální bloky / barevné štítky (`--font-block`):** `'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif` — tučné bezpatkové písmo, které má výrazně lepší čitelnost v češtině (háčky, čárky) na barevném podkladu ze zadní lavice než monospace.
- **Kód, čísla, souřadnice (`--font-mono`):** `'JetBrains Mono', 'Cascadia Code', Consolas, monospace`.
- Google Fonty se načítají jedním `@import` v `tokens.css`; díky systémové záloze zůstává učebnice plně funkční i 100 % offline.

### 5.2 Rozcestník (`hub.css`, `hub.js`)
- **Pozadí:** Světlé IntLab pozadí `#f0f4f8` s jemnou `48×48px` mřížkou a lehkou horní barevnou aurou (hlavní akcent učebnice pro žáky, jantarová/amber pro učitelskou sekci).
- **Horní lišta (`.hub-topbar`):** Sticky světlá skleněná lišta (`rgba(255,255,255,0.84)`, `backdrop-filter: blur(14px)`), vlevo barevný čtvercový znak + název, vpravo čisté pilulkové odkazy (`← IntLab`, `Tiskové pomůcky`, `🔒 Pro učitele`). **Žádné těžké 3D spodní okraje** (`border-bottom: 4px–6px`).
- **Hero karta (`.hub-hero-inner`):** Kompaktní zaoblená karta (`border-radius: 28px`, `border: 3px solid rgba(255,255,255,0.9)`) uvnitř kontejneru `max-width: 1180px` s tmavým gradientem, jemnou 32px mřížkou, štítkem `.hub-eyebrow` a hlavním SVG vizuálem vpravo. Kompaktní výška zajišťuje, že první řada témat je vidět hned nad ohybem obrazovky.
- **Filtr kapitol (`.chapter-bar-inner`):** Štíhlá skleněná lišta se segmentovanými pilulkami (`Všechna témata` + bloky) s barevnou tečkou a počtem témat (`role="tablist"`, `aria-selected`).
- **Hlavička bloku (`.block-header`):** Svislá barevná pilulka (`10×28px`, `border-radius: 999px`) před tučným nadpisem sekce + popis bloku vpravo (shoda s Pravidlem 9 IntLabu).
- **Karty témat (`.topic-card`):** 3sloupcová mřížka (`repeat(3, minmax(0, 1fr))`), bílá zaoblená karta (`border-radius: 24px`, jemný 4px horní barevný akcentní proužek, měkký stín). Hlavička karty: vlevo jemné číslo lekce + pilulka metadat (`6 snímků` / časová dotace), vpravo ikonický mini-náhled lekce (např. 5×5 LED matice). Tělo: čitelný nadpis, popis (`13.5px`, `line-height: 1.58`), lehké tagy. Dole čisté moderní gradientní CTA (`Spustit slajdy →` / `Metodický list →`) + volitelné sekundární tlačítko.
- **Patička:** Klávesové zkratky přehledně ve stylovaných `<kbd>` čipech (`←`, `→`, `Mezerník`, `F`, `G`).

### 5.3 Prezentační slajdy 16:9 (`slides.css`, `slides.js`)
- **Přesné plátno `1280×720` (`stage-scaler`):** Dynamické škálování `Math.min(availW / 1280, availH / 720)` zaručuje, že žádný snímek nikdy nepřeteče okno ani projektor.
- **Minimalistický presenter toolbar (`.topbar`, výška `54px`):** Tmavá lišta s čistými plochými tlačítky (bez 3D hran): vlevo `← Rozcestník` + číslo a název tématu, uprostřed `←`, klikací čítač `1 / N`, `→`, vpravo volitelná pomůcka, `Přehled`, `PDF`, `Pro učitele`, `Celá obrazovka ⛶`.
- **Živý progress bar:** Tenká barevná linka průběhu lekce jak dole v horní liště, tak na spodní hraně každého snímku (`4px`) — žáci i učitel vidí postup lekce i v režimu celé obrazovky.
- **Patička na snímku:** Vlevo tlumený název tématu (`.slide-footer-meta`), vpravo čistý čítač v pilulce (`.slide-footer-num`).
- **Ovládání prezentace:**
  - Klávesy: `←`/`→`, `Mezerník`, `PageUp`/`PageDown`, `Home`/`End`, **`F`** (celá obrazovka), **`G`** (mřížkový přehled snímků), `Esc`.
  - Dotykové tabule a tablety: swipe gesto + poloprůhledné postranní šipky ve fullscreenu (`.fs-edge-btn`); najetím myši k hornímu okraji se ve fullscreenu vyjede lišta.
  - Deep-linking na konkrétní snímek přes URL hash `#s=3`.
  - **PDF tisk (`@media print`):** Automaticky `A4 landscape`, 1 snímek = 1 stránka se zachováním barev (`print-color-adjust: exact`).
- **Pravidla maximální čitelnosti na projektoru (ze zadní lavice):**
  - Střídat světlé snímky (`slide-light` `#ffffff`) a jemně tónované (`slide-alt` `#f8fafc`) s 5px horní akcentní linkou; úvodní a závěrečné snímky ladit do tmavé `slide-dark` s jemnou IntLab mřížkou a skleněnými `.hero-pill` štítky.
  - Krok lekce vždy v barevné pilulce `.eyebrow` (`eyebrow-blue`, `eyebrow-amber`, `eyebrow-violet`, `eyebrow-red`).
  - Hlavní instrukce `.lead-p` (`22.5px`), nadpis snímku `.slide-h2` (`38px`), poznámky/tipy `.hint-p` jako čitelný světlý callout s levým barevným pruhem (nikdy nevýrazný šedý text), inline pojmy a kód v kontrastních `.code-chip` pilulkách.
  - Střídat kompozici textu a vizuálu (`col-text` vlevo / `col-vis` vpravo a opačně) pro udržení pozornosti.
  - Všechny vizuální prvky/schémata (např. bloky MakeCode, SVG desky, schémata obvodů) tvořit **vektorově (CSS/SVG)** s vysokým kontrastem a bezpatkovým písmem — při zvětšení na projektoru zůstanou 100 % ostré.

---

## 6. Didaktický model jednoho tématu

### 6.1 Žákovská prezentace (`temata/<NN-slug>/index.html`, 6–10 snímků)
1. **Snímek 1 – Úvodní tmavý slajd (`slide-dark`):** Číslo a téma, stručná motivace/cíl, 3–4 přehledové pilulky (`hero-pills`) a velký úvodní vizuál vpravo.
2. **Volitelný snímek 2 – Přehled fází projektu (`grid-4`):** U větších projektů/her ukáže 4 srozumitelné milníky, aby žák věděl, kam směřuje.
3. **Gradované pracovní kroky (`Krok 1 .. Krok N`):**
   - Každý snímek řeší **jeden jasný přírůstek funkcionality** (žádné zahlcení textem).
   - **Rozlišení úvodu a samostatné práce (Stupňovaná podpora / Scaffolding):**
     - **Úvodní krok nového konceptu či senzoru** (první setkání s MakeCode, novým senzorem či kategorií — např. `01` Krok 1, `02` Krok 1, `03` Krok 1 a 3, `07` Krok 1, `08` Krok 1, `10` Kroky 1–3, `11` Krok 1): potřebné stavební bloky zůstávají viditelné (vždy však rozložené, nikoli poskládané).
     - **Samostatné a aplikační kroky:** nadpis i zadání popisují čistě požadované chování bez spoilerů (bez prozrazení proměnných, cyklů či podmínek). Textová nápověda (**`💡 Zobrazit nápovědu`**) i rozložené bloky (**`🧩 Zobrazit použité bloky`**) jsou ve výchozím stavu skryté pod tlačítky (`.reveal-stack`, `data-reveal-target` v `slides.css` / `slides.js`). U čistého přenosu (např. tlačítko B po A v `03`, `04` a `09`) se ukazuje jen volitelná textová nápověda bez bloků.
   - Každý krok má názorný vizuál očekávaného chování (`col-vis` + `.caption-p`).
4. **Snímek „Pro rychlíky“ (`eyebrow-red`, `grid-3`):** 3 kreativní rozšiřující výzvy s odlišnými barevnými odznaky (`.step-num`) pro rychlejší žáky.
5. **Volitelný závěrečný tmavý slajd:** Shrnutí, testování ve dvojicích nebo třídní turnaj.

### 6.2 Metodický list pro učitele (`temata/<NN-slug>/ucitel.html`)
- **Světlý IntLab vzhled + čistý A4 portrait tisk (`teacher.css`):** Skleněný horní panel (`← Učitelský rozcestník`, `Metodický list NN`, `Otevřít slajdy pro žáky`, `Vytisknout / PDF (A4)`, automatické `Zamknout`).
- **Hlavička (`teach-hero`):** Shrnutí lekce + 4 metadata v mřížce:
  1. *Časová dotace* (např. `1 vyučovací hodina (45 min)`)
  2. *Časový rozvrh* (rozpad po krocích v minutách)
  3. *Vybavení* (HW, SW, jazykové nastavení)
  4. *Klíčové koncepty*
- **Přehled (`teach-overview-grid`):** 2 karty vedle sebe — *Cíle lekce* a *Technická příprava*.
- **Metodické karty ke snímkům (`teach-slide-card`, `break-inside: avoid`):**
  - Označení snímků (`slide-num-pill`), název kroku a štítek fáze.
  - **Kompletní vzorové řešení** (`.teach-solution-box`, v kompaktní verzi `.mc-sm`, případně včetně alternativního řešení).
  - Barevně odlišené metodické sloupce (`.teach-notes-grid`):
    - **Návodné otázky** (teal levý okraj)
    - **Časté chyby žáků** (`.mistakes`, růžovo-červený levý okraj)
    - **Diferenciace / Navazující lekce** (`.diff`, fialový levý okraj)
- **Spodní navigace (`teacher.js`):** Automatické odkazy na předchozí a další metodický list.

---

## 7. Zabezpečení učitelské sekce (PIN zámek)

Všechny učitelské soubory (`ucitel/index.html` i každé `temata/*/ucitel.html`) **musí** v `<head>` načítat synchronní skript `teacher-lock.js`:

1. **Nulový problik řešení:** Skript synchronně přidá třídu `html.mb-locked` dříve, než se vykreslí `<body>`, a skryje všechen obsah kromě PIN modálu.
2. **Ochrana tisku:** Pravidlo `@media print { html.mb-locked * { display: none !important; } }` znemožní žákům obejít zámek přes `Ctrl+P`.
3. **Ověřování SHA-256 hashem (výchozí učitelský PIN `OS2026`, case-insensitive):** PIN není v kódu v čitelné podobě; skript **vždy obsahuje čistě JS SHA-256 fallback** pro případy, kdy IntLab běží na lokální školní síti přes nešifrované `http://` (kde prohlížeč vypíná `window.crypto.subtle`).
4. **Komfort pro učitele:** Odemčení se ukládá do `sessionStorage` na dobu relace prohlížeče a v horní liště automaticky přibude tlačítko **`Zamknout`**.
5. **Skrytí před vyhledávači (SEO ochrana řešení):** Všechny učitelské soubory (`ucitel/index.html` i každé `temata/*/ucitel.html`) **musí** v `<head>` obsahovat `<meta name="robots" content="noindex, nofollow">`, aby Google/Seznam nikdy nezaindexovaly vzorová řešení a metodiky. Kontrolu automaticky hlídá `scripts/verify-integrity.mjs`.

---

## 8. Tiskové pomůcky (`pomucky/`)

- Mohou to být hotová tisková **PDF** (např. `smerova-ruzice.pdf`) nebo **zcela izolované HTML šablony** s vlastním inline CSS pro přesné fyzické rozměry v mm/cm (např. `pravitko.html` pro tisk v měřítku 100 %).
- Každá pomůcka je registrována v `catalog.js` v poli `AIDS` (vykreslí se dole na rozcestníku) a u konkrétního tématu v `aid` (tlačítko přímo na kartě lekce i v horní liště příslušné prezentace).

---

## 9. Kontrolní checklist při tvorbě nové učebnice

- [ ] Adresář založen v `public/ucebnice/<slug>/` se sdílenými styly (`tokens.css`, `hub.css`, `slides.css`, `teacher.css`) bez lokálních `<style>` v lekcích.
- [ ] Katalog `assets/js/catalog.js` obsahuje všechny `BLOCKS`, `TOPICS` a případné `AIDS`.
- [ ] Žákovský i učitelský rozcestník mají v horní liště relativní návratový odkaz `← IntLab` (`href="../../"` v `index.html`, `href="../../../"` v `ucitel/index.html` — nikdy kořenové `/`).
- [ ] `teacher-lock.js` je připojen v `<head>` na `ucitel/index.html` i na **všech** `temata/*/ucitel.html` a PIN `OS2026` funguje včetně offline/HTTP fallbacku.
- [ ] Každý snímek každé lekce se bez přetečení vejde do `1280×720` a tiskne se čistě na A4 na šířku; metodické listy se tisknou čistě na A4 na výšku.
- [ ] Učebnice je zaregistrována v `registry/textbooks.ts` (`isStaticHtml: true`) a má čistý redirect v `app/ucebnice/<slug>/page.tsx`.
- [ ] Přidán záznam o nové učebnici do `doc/history.md` a ověřena typová kontrola `npx tsc --noEmit`.
