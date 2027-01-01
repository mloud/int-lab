/* ==========================================================================
   Část 1: Příprava projektu — 4 čisté kroky se statickými šablonovými prompty
   Lineární postup bez zbytečných formulářů:
   Krok 1 (Rozbor) → Krok 2 (Rešerše) → Krok 3 (Návrh) → Krok 4 (Konečný prompt)
   → rovnou na spuštění a export vybraného nástroje v Části 2.
   ========================================================================== */

(function (global) {
  'use strict';

  global.AiTvorbaPrepData = {
    hero: {
      pill: 'Část 1 · Příprava projektu · 4 kroky',
      title: 'Od zadání od učitele po konečný prompt pro prototyp',
      subtitle:
        'Každý ze 4 kroků má pevný šablonový prompt. Zkopíruj ho do běžného chatu, projdi diskuzi a výsledný blok přenes do dalšího kroku — v Kroku 4 získáš hotový technicko-funkční prompt pro Část 2.'
    },

    steps: [
      {
        id: 'step-1',
        num: 1,
        shortLabel: 'Rozbor',
        mapDesc: 'Zadání od učitele → 5 otázek v chatu → Výstup Kroku 1.',
        title: 'Krok 1 · Rozbor zadání a uživatele',
        envBadge: 'Běžný chat (bez Canvasu)',
        envType: 'chat',
        goal: 'Pochopit zadání od učitele a reálnou situaci uživatele dřív, než začneš vymýšlet aplikaci.',
        quickSteps: [
          'Zkopíruj prompt a doplň zadání od učitele',
          'Odpověz vlastní hlavou na 5 otázek v chatu',
          'Zkopíruj výsledný VÝSTUP KROKU 1 do Kroku 2'
        ],
        keyRule: 'Použij běžný chat (NE Canvas ani generátor kódu) — cílem je zadání promyslet, ne hned programovat.',
        thinkQuestions: [
          'Kdo přesně bude aplikaci používat a v jaké situaci (ve třídě, doma, u tabule, na mobilu)?',
          'Co mu dnes při řešení tohoto úkolu nejvíc vadí nebo zabírá čas?',
          'V jakých reálných podmínkách to poběží (zařízení, čas, světlo, připojení)?',
          'Co přesně znamená „povedlo se“ — jak poznáš, že aplikace problém vyřešila?',
          'Co zatím jen odhaduješ a musíš si nejdřív ověřit ze zdrojů v Kroku 2 (Rešerše)?'
        ],
        extraRules: [
          'AI se bude ptát vždy jen na 1 otázku — nespěchej a odpovídej z reálné zkušenosti.',
          'Nenech AI navrhovat řešení dřív, než dokončíte všech 5 otázek.'
        ],
        promptTitle: 'Šablonový prompt · Krok 1 (Rozbor)',
        promptBanner: 'Nahraď zvýrazněné pole [ZADÁNÍ OD UČITELE] a vlož do běžného chatu.',
        promptTemplate:
          'Řeším tento školní projekt / zadání od učitele:\n' +
          '[SEM VLOŽ PŘESNÉ ZADÁNÍ OD UČITELE]\n\n' +
          'Chovej se jako zkušený mentor a pomoz mi zadání nejdřív důkladně rozebrat, než začneme vymýšlet jakékoli řešení.\n\n' +
          'Postupuj přísně takto:\n' +
          '1. Polož mi přesně 5 doplňujících otázek — ptej se vždy jen na JEDNU otázku a počkej na moji odpověď.\n' +
          '2. Otázkami postupně zjisti: (a) kdo přesně to bude používat a kde, (b) co ho dnes nejvíc brzdí, (c) v jakých reálných podmínkách to poběží (zařízení, čas, prostředí), (d) jak přesně poznáme, že se výstup povedl, (e) co zatím jen odhadujeme.\n' +
          '3. Během diskuze NENAVRHUJ žádnou konkrétní aplikaci, obrazovky ani kód.\n' +
          '4. Až odpovím na všech 5 otázek, napiš mi na konec jediný čistý, zkopírovatelný blok označený přesně takto:\n\n' +
          '=== VÝSTUP KROKU 1 (vlož do Kroku 2 · Rešerše) ===\n' +
          '- Zadání a cíl projektu (1–2 konkrétní věty)\n' +
          '- Cílový uživatel a reálné podmínky použití (zařízení, prostředí, čas)\n' +
          '- 3 hlavní potíže v dnešní praxi\n' +
          '- 5 konkrétních otázek, které si musím ověřit ze zdrojů v Kroku 2 (Rešerše)'
      },
      {
        id: 'step-2',
        num: 2,
        shortLabel: 'Rešerše',
        mapDesc: 'Výstup 1 → ověřené zdroje a 3 vzory → Výstup Kroku 2.',
        title: 'Krok 2 · Rešerše: ověřená fakta a existující řešení',
        envBadge: 'Běžný chat s webem + prohlížeč',
        envType: 'research',
        goal: 'Získat z reálných zdrojů odpovědi na 5 otázek z Kroku 1 a inspirovat se u 3 existujících nástrojů.',
        quickSteps: [
          'Zkopíruj prompt a vlož VÝSTUP KROKU 1',
          'Otevři a ověř hlavní odkazy v prohlížeči, pak je AI potvrď',
          'Zkopíruj výsledný VÝSTUP KROKU 2 do Kroku 3'
        ],
        keyRule: 'AI si umí odkaz i vymyslet — každý důležitý zdroj sám otevři a ověř rok, autora i pravdivost.',
        thinkQuestions: [
          'Co skutečné zdroje a praxe říkají k mým 5 otázkám z Kroku 1 — co reálně funguje a na čem si dát pozor?',
          'Jak tenhle problém lidé řeší dnes — jaké 2–3 existující nástroje nebo aplikace stojí za prozkoumání?',
          'Co je na existujících řešeních výborné (převezmu) a co zbytečně složité (udělám přehledněji)?'
        ],
        extraRules: [
          'Po přečtení odkazů napiš AI v 1 zprávě, co se potvrdilo a co chceš převzít — teprve pak ti složí finální Výstup Kroku 2.',
          'Nehledáš „díru na světovém trhu“, ale spolehlivý ověřený základ pro vlastní funkční aplikaci.'
        ],
        promptTitle: 'Šablonový prompt · Krok 2 (Rešerše)',
        promptBanner: 'Vlož celý blok [VÝSTUP KROKU 1] a pošli do běžného chatu se zapnutým webem.',
        promptTemplate:
          'Dělám rešerši k tomuto školnímu projektu. Tady je ověřený výstup z Kroku 1:\n\n' +
          '[SEM VLOŽ CELÝ BLOK === VÝSTUP KROKU 1 === Z PŘEDCHOZÍHO KROKU]\n\n' +
          'Postupuj přísně takto:\n' +
          '1. Pokud ti k rešerši chybí klíčový detail, zeptej se mě nejdřív maximálně na 2 otázky (vždy jen na JEDNU a počkej).\n' +
          '2. Pak mi vyhledej na webu a přehledně zpracuj:\n' +
          '   a) Ověřené odpovědi a praktická fakta ke všem mým otázkám z Kroku 1 (co reálně funguje a na co si dát pozor).\n' +
          '   b) 3 skutečná existující řešení nebo nástroje (u každého napiš: jak funguje, co je na něm skvělé a co je pro běžného uživatele složité).\n' +
          '   c) Ke každému faktu přidej skutečný odkaz (URL) a rok. Jasně označ, co je ověřený fakt a co jen odhad.\n' +
          '3. Zastav se a počkej, až si odkazy sám otevřu a napíšu ti, co chci převzít a co zamítám.\n' +
          '4. Po mém potvrzení mi vytvoř jediný čistý, zkopírovatelný blok označený přesně takto:\n\n' +
          '=== VÝSTUP KROKU 2 (vlož do Kroku 3 · Návrh) ===\n' +
          '- Stručný cíl a podmínky projektu (převzato z Kroku 1)\n' +
          '- Ověřené odpovědi a klíčová fakta ze zdrojů (včetně názvů/odkazů ověřených zdrojů)\n' +
          '- Inspirace z existujících řešení: co konkrétně převezmeme vs. čemu se vyhneme'
      },
      {
        id: 'step-3',
        num: 3,
        shortLabel: 'Návrh',
        mapDesc: 'Výstup 2 → 3 varianty + 3 kritické otázky → Výstup Kroku 3.',
        title: 'Krok 3 · Návrh řešení a kritické zjednodušení',
        envBadge: 'Běžný chat (kritik)',
        envType: 'design',
        goal: 'Porovnat 3 možné cesty, vybrat 1 jasný koncept a po 3 kritických otázkách vyškrtat zbytečnosti z 1. verze.',
        quickSteps: [
          'Zkopíruj prompt a vlož VÝSTUP KROKU 2',
          'Vyber 1 ze 3 navržených cest a projdi 3 kritické otázky',
          'Zkopíruj výsledný VÝSTUP KROKU 3 do Kroku 4'
        ],
        keyRule: 'Pravidlo „méně je více“: 1. verze má dělat 3–4 klíčové věci perfektně, ne 15 věcí napůl.',
        thinkQuestions: [
          'Jakými 3 odlišnými způsoby by šlo zadání splnit (od nejjednodušší spolehlivé verze po pokročilejší)?',
          'Které 3–4 hlavní funkce MUSÍ být v 1. verzi, aby aplikace opravdu pomohla?',
          'Co je lákavý „doplněk navíc“, který raději škrtneme, aby se 1. verze nerozpadla?'
        ],
        extraRules: [
          '3 nepříjemné otázky od AI kritika (uživatel + designér + technik) ti předem odhalí slepé uličky.',
          'Zatím nepiš žádný programový kód — ten vznikne až z konečného promptu v dalším kroku.'
        ],
        promptTitle: 'Šablonový prompt · Krok 3 (Návrh a kritika)',
        promptBanner: 'Vlož celý blok [VÝSTUP KROKU 2] a pošli do běžného chatu.',
        promptTemplate:
          'Navrhuji konkrétní řešení pro školní projekt. Tady jsou všechny podklady z Kroků 1 a 2:\n\n' +
          '[SEM VLOŽ CELÝ BLOK === VÝSTUP KROKU 2 === Z PŘEDCHOZÍHO KROKU]\n\n' +
          'Postupuj přísně v těchto 4 fázích:\n' +
          '1. Navrhni mi 3 odlišné způsoby, jak projekt pojmout — od nejjednodušší spolehlivé verze po pokročilejší (u každé napiš: princip fungování, hlavní výhodu, hlavní riziko a náročnost). Pak se mě zeptej, kterou variantu si vybírám (nebo jakou kombinaci).\n' +
          '2. Až si vyberu, přepni se do role přísného, ale férového kritika (očima uživatele, UX designéra a technika) a polož mi přesně 3 kritické otázky — vždy jen JEDNU a počkej na moji odpověď. Hledej slabá místa a funkce, které jsou pro 1. verzi zbytečné.\n' +
          '3. Zatím NEPIŠ žádný programový kód.\n' +
          '4. Až projdeme všechny 3 kritické otázky, vytvoř mi jediný čistý, zkopírovatelný blok označený přesně takto:\n\n' +
          '=== VÝSTUP KROKU 3 (vlož do Kroku 4 · Konečný prompt) ===\n' +
          '- Cíl projektu a reálné podmínky použití\n' +
          '- Ověřená fakta a inspirace z rešerše\n' +
          '- Zvolený koncept řešení (a proč vyhrál)\n' +
          '- Hlavní obrazovky a přesný seznam 3–4 klíčových funkcí 1. verze\n' +
          '- Co jsme záměrně VYŠKRTLI z 1. verze + 2–3 rizika, na která si dát pozor'
      },
      {
        id: 'step-4',
        num: 4,
        shortLabel: 'Konečný prompt',
        isFinalDialog: true,
        mapDesc: 'Výstup 3 → adaptivní dialog (web vs. .exe) → hotový prompt pro Část 2.',
        title: 'Krok 4 · Konečný prompt (Dialog s AI)',
        envBadge: 'Běžný chat (architekt) → Část 2',
        envType: 'people',
        goal: 'Sestavit v krátkém dialogu s AI nejlepší technickou cestu (web vs. .exe) a získat perfektní konečný prompt přesně pro jeden z našich 3 nástrojů.',
        quickSteps: [
          'Zkopíruj prompt a vlož VÝSTUP KROKU 3 do běžného chatu',
          'Odpověz AI na úroveň a otázky k webu vs. .exe (vše vysvětlí)',
          'Zkopíruj hotový konečný prompt a otevři doporučený nástroj dole'
        ],
        keyRule: 'Hotový konečný prompt od AI pak vlož do NOVÉHO chatu ve vybraném nástroji (nepokračuj v tom výzkumném!).',
        thinkQuestions: [
          'Kde a jak budou lidé aplikaci spouštět — z odkazu v prohlížeči, offline souborem, nebo jako .exe ve Windows?',
          'Potřebuje projekt kameru, soubory PC nebo druhé okno na Smart TV?',
          'Chceš do aplikace později snadno přidávat další moduly, hry nebo kapitoly?'
        ],
        extraRules: [
          'AI se hned v 1. otázce zeptá na tvoje zkušenosti a přizpůsobí tomu jazyk i vysvětlení.',
          'Vybírá výhradně z našich 3 bezplatných nástrojů (Gemini Canvas, Google AI Studio, Google Antigravity) bez placených API.'
        ],
        promptTitle: 'Šablonový prompt · Krok 4 (Konečný prompt v dialogu s AI)',
        promptBanner: 'Vlož celý blok [VÝSTUP KROKU 3] do běžného chatu a odpovídej na jednotlivé otázky AI.'
      }
    ]
  };
})(window);
