# Aktivní plánovací tabule: Informatika 9 (9. ročník ZŠ)

**Aktivní předmět:** Informatika pro 2. stupeň ZŠ – 9. ročník (`inf-9`)  
**Rámcový vzdělávací program:** RVP ZV (Revidovaný RVP Základní vzdělávání – Nová informatika)  
**Vzdělávací oblast:** Informatika  
**Klíčový tematický okruh:** Data, informace a modelování (reprezentace a vizualizace dat)  
**Aktivní kapitola:** **Grafy a vizualizace dat** (`/informatika/grafy`)  
**Kurikulární profil:** `doc/curriculum/INF_ZS.md` | **Školní kurikulum:** `registry/curriculum/schools/defaultSchool.ts`

---

## 🎯 Kontext a témata 9. ročníku (Informatika 9):
1. **Součásti počítače (`/informatika/hardware`):** Třídění komponent, Cesta dat, Konfigurátor sestavy, Virtuální stavba PC.
2. **Operační systémy (`/informatika/os`):** Bootování OS, Správa RAM, Přípony souborů, Klávesové zkratky, Přiřazování OS.
3. **Komprese (pokročilejší) (`/informatika/komprese/formaty`):** Porovnání velikostí, Krokování komprese, RLE kódování, Ztrátový JPEG simulátor.
4. **Technologie budoucnosti (`/informatika/budoucnost`):** Internet věcí (IoT), Průmysl 4.0 a robotizace, Virtuální realita (VR).
5. **Grafy a vizualizace dat (`/informatika/grafy`):**
   - **Podkapitola 1 (GR1):** Sloupcové grafy (`/informatika/grafy/sloupcove`)
   - **Podkapitola 2 (GR2):** Spojnicové grafy (`/informatika/grafy/spojnicove`)
   - **Podkapitola 3 (GR3):** Výsečové grafy (`/informatika/grafy/vysecove`)
   - **Podkapitola 4 (GR4):** Procvičování grafů (`/informatika/grafy/procvicovani`)
6. **Laboratoř AR (`/informatika/ar`):** Rozšířená realita a 3D virtuální modely na mobilu.

---

## 📋 Stav kapitoly: Grafy a vizualizace dat (`/informatika/grafy`)

### Rozcestník tématu (`app/informatika/grafy/page.tsx`):
- [x] Obalen v `CategoryLayout` s návratem na `/informatika/9`.
- [x] Renderuje `DynamicSubchapterHub` s kapitolou `grafy` (3 štíhlé vertikální karty podkapitol s tagy `GR1`, `GR2`, `GR3`).

### 1. Sloupcové grafy (`/informatika/grafy/sloupcove`):
- [x] `BarChartsChapter.tsx` obalený v `FsChapterShell` s akcentem `border-emerald-500`.
- [x] Záložka Teorie (`BarChartsTheoryTab.tsx`):
  - Porovnání hodnot mezi kategoriemi, výška sloupce.
  - Obyčejný vs. skládaný sloupcový graf (Stacked Bar Chart).
- [x] Záložka Simulátor (`BarChartsSimulatorTab.tsx`):
  - Živý interaktivní SVG generátor sloupcových a skládaných grafů s editací hodnot.
- [x] Záložka Pracovní list (`BarChartsWorksheetTab.tsx`):
  - Badatelský list s úlohami a exportem do formátu Word / tisk.

### 2. Spojnicové grafy (`/informatika/grafy/spojnicove`):
- [x] `LineChartsChapter.tsx` obalený v `FsChapterShell` s akcentem `border-blue-500`.
- [x] Záložka Teorie (`LineChartsTheoryTab.tsx`):
  - Časové řady, sledování vývoje v čase a identifikace trendů.
  - Pravidla použití (kdy spojnicový graf ano a kdy ne – diskrétní vs. spojitá data).
  - Detektor manipulace: záludnost ustřižené osy Y na reálném příkladu slevy herní konzole na e-shopu.
- [x] Záložka Simulátor (`LineChartsSimulatorTab.tsx`):
  - Dva interaktivní SVG simulátory: 1. Jedna řada se šablonami dat a přepínačem ořezu osy Y; 2. Porovnání dvou řad s legendou a detekcí bodu křížení.
- [x] Záložka Pracovní list (`LineChartsWorksheetTab.tsx`):
  - 4krokový badatelský úkol (Lovci časových dat ➔ Chronologická osa ➔ Analýza trendu ➔ Zhodnocení) s exportem.

### 3. Výsečové grafy (`/informatika/grafy/vysecove`):
- [x] `PieChartsChapter.tsx` obalený v `FsChapterShell` s akcentem `border-amber-500`.
- [x] Záložka Teorie (`PieChartsTheoryTab.tsx`):
  - Reprezentace částí celku (vždy přesně 100 %).
  - Koláčový vs. prstencový graf (Donut chart).
  - Optické zkreslení 3D koláčových grafů (efekt falešné dominance předních výsečí).
- [x] Záložka Simulátor (`PieChartsSimulatorTab.tsx`):
  - Interaktivní editor výsečí s přepínáním 2D/3D a dynamickým výpočtem úhlů a procent.
- [x] Záložka Pracovní list (`PieChartsWorksheetTab.tsx`):
  - Praktické úlohy na rozpad celku a kritické vyhodnocení zavádějících grafů.

### 4. Procvičování grafů – tisková sada A4 (`/informatika/grafy/procvicovani`):
- [x] Nová modulární komponenta `components/informatika/grafy/procvicovani/`:
  - `ChartsPracticeChapter.tsx` – **1 úloha = 1 záložka (`#1` až `#9`)** s barevným odlišením typu grafu a opakováním vybrané úlohy **`1× / 2× / 3×` na jednom listu A4** s přerušovanou čárou `✂ odstřihnout`, přepínačem řádku pro jméno, učitelským režimem pod PINem (`1234` / `OS2026`), přímým tiskem A4/PDF a exportem do Wordu (`.doc`).
  - `practiceData.ts` & `practiceTypes.ts` – 9 slovních úloh bez vzorců s volnějším zadáním a 2 otázkami na interpretaci grafu u každé úlohy.
  - `PracticeTaskSheetCard.tsx` – soběstačný černobíle úsporný tiskový lístek (`print-avoid-break`) s automatickým škálováním pro `1× / 2× / 3×` na A4.
  - `PracticeTeacherPreview.tsx` – vzorové tabulky, SVG náhledy všech typů grafů a správné odpovědi na interpretační otázky.
  - `ChartsPracticeWordExport.ts` – čistý export vybrané úlohy opakované `1× / 2× / 3×` na A4 do `.doc`.
- [x] Registrováno v `defaultSchool.ts` (`GR4`), `iconRegistry.ts` (`ClipboardList`, `LineChart`), `zs9Lessons.ts` a routě `app/informatika/grafy/procvicovani/page.tsx`.
