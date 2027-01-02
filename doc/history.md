# Pedagogická a technická historie odborných předmětů (OSS & Programování)

Tento dokument slouží jako **trvalá paměť a přehled probraného učiva**, didaktické struktury a technického stavu kapitol v odborných předmětech portálu IntLab:
- **Operační systémy 1 (OSS 1)** – 1. ročník SŠ
- **Operační systémy 2 (OSS 2)** – 2. ročník SŠ
- **Programování a hry 1 (PRG 1)** – 1. ročník SŠ (Scratch & Herní engine)
- **Programování a hry 2 (PRG 2)** – 2. ročník SŠ (Python & Grafika Tkinter)

> **Pravidlo pro asistenta (AI):**  
> Vždy než začneš tvořit novou lekci, simulátor nebo test, **prostuduj tento soubor**, abys věděl, jaké pojmy a principy již žáci znají, jaké komponenty existují a jak nová témata logicky navazují na předchozí výuku.

---

## 1. Přehled odborných předmětů a routování

| Kód | Předmět | Ročník | Výchozí routa v aplikaci | Registr v kurikulu |
|---|---|---|---|---|
| **OSS 1** | Operační systémy 1 | 1. Ročník SŠ | `/specializovana/operacni-systemy-1` | `id: 'ops1'` |
| **OSS 2** | Operační systémy 2 | 2. Ročník SŠ | `/specializovana/operacni-systemy-1-2` | `id: 'ops2'` |
| **PRG 1** | Programování a hry 1 | 1. Ročník SŠ | `/specializovana/programovani` | `id: 'prg1'` |
| **PRG 2** | Programování a hry 2 | 2. Ročník SŠ | `/specializovana/programovani-2` | `id: 'prg2'` |
| **ROB 3** | Robotika 1 | 3. Ročník SŠ | `/specializovana/robotika-3` | `id: 'rob3'` |
| **ROB 4** | Robotika 2 | 4. Ročník SŠ | `/specializovana/robotika-4` | `id: 'rob4'` |

---

## 2. Detailní stav kapitol – OSS 1 (1. Ročník)

### Blok 1: Úvod do počítače a OS
1. **Instalace OS** (`/specializovana/operacni-systemy-1/instalace`)
   - **Formát:** Interaktivní simulátor instalace Windows 11 (`Win11InstallSimulator.tsx`).
   - **Didaktika:** Žáci si projdou UEFI volby, rozdělení disku při instalaci, licence a prvotní nastavení.
2. **Základy hardwaru pro OS** (`/specializovana/operacni-systemy-1/hardware`) – *Podkapitoly:*
   - **2.1 Von Neumannova architektura** (`/hardware/von-neumann`):
     - **Komponenty:** `VonNeumannGame.tsx` + `VonNeumannTheory.tsx`
     - **Obsah:** Přehledový centrální diagram architektury (CPU, ALU, Řadič, RAM, Vstup, Výstup), sběrnice (zjednodušené na datovou a adresní), zřetelné kontrastní popisky spojů, rozbalovací blok Fetch-Decode-Execute cyklu pro pokročilé žáky, interaktivní simulátor krokování instrukce.
   - **2.2 Operační paměť RAM** (`/hardware/ram`):
     - **Komponenta:** `RamSimulatorChapter.tsx`
     - **Obsah:** Adresace paměťových buněk, uložení instrukcí a proměnných v paměti.
   - *Poznámka k návaznosti:* Von Neumann je řazen jako první (teoretický základ), RAM následuje jako detailnější pohled na paměťový subsystém.
3. **Úvod do OS** (`/specializovana/operacni-systemy-1/uvod`)
   - **Komponenta:** `OsIntroChapter.tsx`
   - **Obsah:** Vrstvený model počítače (společný rámec Operační systém obalující User Space s aplikacemi i Kernel Space s jádrem a ovladači, pod nimi Hardware), základní funkce a role operačního systému.
4. **Architektura OS** (`/specializovana/operacni-systemy-1/architektura`)
   - **Komponenta:** `OsArchitectureChapter.tsx`
   - **Obsah:** Architektura OS jako stavební plán, spojovací schéma navazující na model z Úvodu (User Space vs. Kernel Space), architektonická otázka umístění modulů, monolitické jádro, mikrojádro, hybridní OS, ovladače zařízení (drivers), hardwarové kruhy (Protection Rings 0-3).

### Příprava a hodnocení 1. bloku:
5. **Procvičování na test 1** (`/specializovana/operacni-systemy-1/test01-rozbor`)
   - **Komponenty & Architektura:** Modulární struktura v `components/specializovana/operacni-systemy-1/test01-rozbor/` (`TestReviewQuiz.tsx` a `testReviewData.ts`).
   - **Obsah a didaktika:** 11 interaktivních reflexních otázek typu ABCD pokrývajících 1:1 témata z písemné práce (Hardware, UEFI, zjednodušený Von Neumann s CPU a sdílenou RAM, části programu v RAM, definice OS, 3 patra počítače, typologie OS, OEM licence, Monolit vs. Mikrojádro, Ring 0 vs. Ring 3, volba jádra letadlo vs. TV).
   - **Funkce:** Okamžité vyhodnocení volby, barevná zpětná vazba (zelená/červená), vysvětlující didaktické karty u každé otázky, rychlá skoková lišta 1..11, přepínání mezi krokováním po jedné otázce a zobrazením všech otázek najednou, ukládání stavu do `localStorage`.
6. **Hodnocená práce 01** (`/specializovana/operacni-systemy-1/test01`)
   - **Komponenta:** `OsSummaryWorksheet.tsx` (obaleno v `TestWorksheetShell`).
   - **Přístupové PINy:** Studentský PIN **`ZAK2026`**, Učitelský PIN **`OS2026`**.
   - **Prověřovaná témata:** Hardware & Von Neumann (CPU, RAM, disk; rozdělení RAM na instrukce a data/proměnné), role kernelu, licence se zvláštním důrazem na vlastnosti OEM licence.

### Blok 2: Evoluce a běh systému
7. **Evoluce OS** (`/specializovana/operacni-systemy-1/vyvoj`) – `OsEvolutionChapter.tsx`: Historie OS, Unix rodina, DOS, Windows NT, Linux.
8. **Virtualizace** (`/specializovana/operacni-systemy-1/virtualizace`) – `VirtualizationChapter.tsx`: Typ 1 a 2 Hypervisory, virtuální stroje vs. kontejnery.

### Blok 3: Souborové systémy a disky
9. **Souborový systém a disky** (`/specializovana/operacni-systemy-1/souborove-systemy`) – *Podkapitoly:*
   - **FS1 Úvod a architektura** (`/souborove-systemy/uvod`): Role FS, sjednocený vrstvený model OS (User Space -> Syscall -> Kernel Space s FS a ovladačem -> Hardware s mřížkou sektorů), abstrakce souborů a složek.
   - **FS2 Paměťová média** (`/souborove-systemy/media`): Plotnový HDD (stopy, sektory, cylindry) vs. SSD (NAND buňky).
   - **FS3 Dělení disku** (`/souborove-systemy/deleni-disku`): Oddíly, MBR vs. GPT, boot oddíl, svazky.
   - **FS4 Systém souborů (FAT)** (`/souborove-systemy/alokace-fat`): FAT tabulka, klastry, řetězení clusterů, vnitřní fragmentace, zjednodušená fyzická mřížka (#0 FAT tabulka, #1 Záloha FAT bez rušivých detailů). Interaktivní simulátor `FATGame.tsx` rozdělen do 7 gradovaných úrovní (3x vyhledávání souborů s plným adresářem, 3x zápis a propojování řetězců clusterů, 1x BAD clustery). Součástí je praktický list s novým **Úkolem 4**: instalace `winfr` z Microsoft Store, obnova souboru `hora.jpg` po trvalém smazání `Shift + Delete` (`/regular`) a následně i po Rychlém formátování svazku (`/extensive`), včetně exportu protokolu do Wordu.
   - **FS-FMT Formátování disku** (`/souborove-systemy/formatovani`): Interaktivní trenažér `FormattingGame.tsx` srovnávající Rychlé formátování (pouze okamžitý výmaz FAT tabulky) a Úplné/Pomalé formátování (postupný fyzický přepis všech sektorů/clusterů nulami – Zero-fill) se zpomalenou vizualizací zápisu nul.
   - **FS5 Architektura v praxi** (`/souborove-systemy/cteni-souboru`): Simulace toku dat při čtení (Aplikace -> OS -> FAT -> Čtení klastrů z disku).
   - **FS-ADV Pokročilá témata a údržba disku** (`/souborove-systemy/pokrocile`): Sloučená kapitola obsahující teorii fragmentace a defragmentace (HDD vs. SSD a TRIM), mazání a mýtus o prázdném disku, alokační strategie (First Fit, Best Fit, Worst Fit) a 4 simulátory/hry: Defragmentace disku, Oprava chyb (CHKDSK), Alokační strategie a Velikost clusteru.
   - **FS6 Start systému (Boot)** (`/souborove-systemy/boot`): `OsBootChapter.tsx` – BIOS/UEFI, POST test, MBR/GPT bootloader a předání řízení kernelu (přesunuto z původní samostatné kapitoly na konec bloku disků a oddílů v souladu s tematickým plánem).

### Blok 4: Procesy a správa paměti
10. **Procesy a paměť** (`/specializovana/operacni-systemy-1/procesy`) – *Podkapitoly:*
    - **PR1 Úvod a vznik procesu** (`/procesy/uvod`): Modulární struktura (`ProcessIntroChapter.tsx`, `intro/ProcessIntroTheoryTab.tsx`, `intro/ProcessIntroWorksheetTab.tsx`). Program vs. proces v RAM, identifikace PID a PPID (rodič/potomek), sjednocené schéma paměti RAM z Von Neumannovy architektury, PCB, izolace paměti a ochrana. Integrován interaktivní praktický list s Task Managerem, CLI `tasklist` a Process Explorerem z Sysinternals s exportem do Wordu. V teoretickém bloku paměti procesu sjednocen program (1: VÝSLEDEK = 5 + 7, 2: ULOŽ VÝSLEDEK, 3: PRINT VÝSLEDEK a v datech VÝSLEDEK = 12) v zelených blocích, s explicitním vysvětlením přenosu výsledku z procesoru do RAM.
      - *Didaktická revize listu:* Zadání všech úloh zkrácena a zacílena na středoškolské studenty (vynecháno zbytečné vodění za ruku, odstraněn zbytný rozbalovací blok o architektuře Edge, zkráceny kroky a metodický přehled). Úkoly 1–4 i rozšiřující úkoly 5*–7* formulovány přímočaře (stručný cíl, 2–3 přímé kroky, kompaktní tip). Formulace sjednoceny v UI i v HTML šabloně pro export do Wordu.
    - **PR2 Střídání procesů (Multitasking)** (`/procesy/stridani`): Modulární struktura (`ProcessSwitchingChapter.tsx`, `stridani/`). Time-sharing, časová kvanta (10–30 ms), registr PC (čítač instrukcí), uložení stavu registrů do PCB a přepnutí kontextu (Context Switch). Interaktivní kompaktní SVG krokovací trenažér střídání Wordu a Kalkulačky na CPU (`CpuSwitchingSimulator.tsx`). Praktický laboratorní list se zjištěním parametrů CPU ve Správci úloh, výpočtem počtu systémových vláken na jádro a reálným měřením přepnutí kontextu v `perfmon.exe` (Context Switches/sec, měřítko 0,001) v klidu i při hardwarovém přerušení z myši, včetně automatického ukládání do `localStorage` a exportu do Wordu.
    - **PR3 Životní cyklus a stavy** (`/procesy/stavy`): Modulární struktura (`ProcessStatesChapter.tsx`, `stavy/ProcessStatesTheoryTab.tsx`, `stavy/ProcessStatesSimulatorTab.tsx`, `stavy/ProcessStatesQuestionsTab.tsx`, `stavy/ProcessStatesLabTab.tsx`, `stavy/processStatesQuestionsData.ts`, podsložka `worksheet/`). Kompletní 5stavový diagram (New ➔ Ready ➔ Running ➔ Blocked ➔ Terminated/Exit). Rychlostní propast CPU (nanosekundy) vs. disk (milisekundy). Detailní výklad stavu NEW (alokace PID, PCB a paměťových stránek). Interaktivní simulátor životního cyklu a I/O (`ProcessStatesInteractiveSimulator.tsx` s časovou osou 0–75 ms, detailním 2D stavovým diagramem a plynulým krokováním). 9 opakovacích otázek dle šablony `TopicReviewQuiz` s dvoutaktním vyhodnocením, Fisher-Yates mícháním a didaktickým vysvětlením. Přehled úrovní priorit ve Windows a Priority Boost pro I/O procesy. Plnohodnotný praktický laboratorní protokol (5 úkolů: korektní EXIT s dialogem v Notepadu, tvrdý EXIT přes `taskkill /F`, umělé zmrazení do BLOCKED přes Process Explorer Suspend/Resume, důkaz I/O-bound klidového stavu 0.0 % CPU, souboj o jedno jádro CPU – vysvětlení afinity/spřažení, strop jednoho jádra ~8 % a rozdělení času plánovačem při prioritě Vysoká vs. Nízká) s automatickým ukládáním do `localStorage` a exportem do Microsoft Wordu (`.doc`).
    - **PR4 Vlákna (Threads)** (`/procesy/vlakna`): Modulární struktura (`ProcessThreadsChapter.tsx`, podsložka `vlakna/` s `ProcessThreadsTheoryTab.tsx`, `ProcessThreadsDemoTab.tsx`, `ProcessThreadsLabTab.tsx`, `ProcessThreadsWordExport.ts`, `ProcessThreadsTypes.ts` a podsložka `simulators/` s `ThreadsLiveSplitSimulator.tsx` a `ThreadsStepperSimulator.tsx`). Teoretický rozbor (těžký proces vs. lehká vlákna, sdílená paměť haldy a globálních proměnných vs. vlastní zásobník, vícevláknový běh her, vícejádrová CPU, SMT/Hyper-Threading, kritická sekce, race condition a zámky). Dva interaktivní simulátory v záložce ukázek: (1) živá 60 FPS ukázka `1 vlákno` vs. `2 vlákna (UI + načítání)` s rotující kostkou a plynoucí časovou osou střídání vláken navazující na PR2 (`Pauza`), (2) krokovací pohled do RAM (`PC₁`, `PC₂`, sdílený kód a data). Přehledný 4úkolový laboratorní protokol s testovací aplikací počítající sumu `sin(x)*cos(x)` pro `1 .. 500 000 000` (automatický průměr ze 3 měření): (1) zjištění logických jader CPU, (2) sjednocená srovnávací tabulka pro `1`, `6` a $N$ vláken, (3) graf délky výpočtu v Excelu/Calcu pro `1` až $N+5$ vláken, (4) analýza naměřené tabulky a screenshotu CPU ze Správce úloh pomocí AI (připravený prompt s tlačítkem kopírování), včetně ukládání do `localStorage` a exportu do Microsoft Wordu (`.doc`).
    - **PR5 Virtuální paměť a stránkování** (`/procesy/virtualni-pamet`): Modulární struktura (`VirtualMemoryChapter.tsx`, podsložka `pamet/` s `VirtualMemoryTheoryTab.tsx`, `VirtualMemoryLabTab.tsx`, `VirtualMemoryWordExport.ts`, `VirtualMemoryTypes.ts`, `VirtualMemorySimulatorTab.tsx`). Proč proces nesmí přímo do fyzické RAM, řešení kapacity a fragmentace rozřezáním na 4kB stránky (barevné schéma s horizontální lištou RAM a diskem se swap souborem). 3stupňové postupné odkrývání architektury zarovnané vlevo od 1. kroku: Virtuální prostor 3D hry (kód, data, city, forest) ➔ Překladová tabulka stránek v MMU s Present bitem (1 pro RAM, 0 pro disk) ➔ Křemíková RAM a swap offsety na disku. Zjednodušený 3krokový Page Fault a thrashing. Přehledný 4úkolový laboratorní protokol navázaný na vylepšenou C# aplikaci s výpisem `GlobalMemoryStatusEx` (RAM vs. celkový závazek `RAM + swap`): (1) mapa paměti PC (RAM, závazek, velikost `pagefile.sys`, aktuálně volná RAM), (2) srovnávací tabulka kontrolované alokace 3 GB za 10 s čistě pro RAM (Před ➔ Po alokaci ➔ Po uvolnění), (3) překročení volné fyzické RAM (`volná RAM + 2 GB` za 12 s – pozorování swapování a záchrany procesu), (4) extrémní test alokace celé fyzické RAM počítače, včetně ukládání do `localStorage` a exportu do Microsoft Wordu (`.doc`).
    - **PR6 Opakování: Procesy a paměť** (`/procesy/opakovani`): Souhrnná opakovací kapitola (`ProcessReviewChapter.tsx` + `opakovani/processReviewQuestionsData.ts`) využívající standardizovanou šablonu `TopicReviewQuiz` (krokování po jedné otázce, Fisher-Yates míchání možností, dvoutaktní vyhodnocení s detailním vysvětlením a závěrečným rozborem chyb). Obsahuje 17 otázek pokrývajících rovnoměrně kapitoly PR1–PR5 bez pokročilých témat.
    - **PR-ADV Pokročilá témata** (`/procesy/pokrocile`): `AdvancedProcessTopicsChapter.tsx` (Plánování CPU: Round Robin, FIFO/FCFS, prioritní plánování, alokátory paměti).

### Blok 5: Grafické rozhraní Windows 11 (GUI a Průzkumník)
11. **Grafické rozhraní Windows 11** (`/specializovana/operacni-systemy-1/gui`) – *Podkapitoly:*
    - **GUI1 Anatomie GUI a proces Explorer** (`/gui/anatomie`): Správce oken DWM, kompozice plochy přes GPU, proces `explorer.exe` (plocha, taskbar, okna, správa souborů), praktický restart zamrzlého Průzkumníka v Task Manageru.
    - **GUI2 Průzkumník a hierarchie disku C:** (`/gui/hierarchie`): Stromový model od kořene `C:\`, systémové složky (`Windows`, `System32`, `Program Files`, `ProgramData`, `Users`), uživatelský profil `%USERPROFILE%`, rozdíl mezi virtuální knihovnou a fyzickou diskovou složkou.
    - **GUI3 Práce se soubory, přípony a atributy** (`/gui/soubory-atributy`): Registr přípon a nebezpečí skrytých přípon (např. malware `faktura.pdf.exe`), základní atributy souborů (`R`, `H`, `A`, `S`), zástupce `.lnk` vs. fyzický soubor, asociace aplikací ve Windows.
    - **GUI4 Konfigurace: Nastavení vs. Ovládací panely** (`/gui/konfigurace`): Dvě tváře administrace Win 11 (moderní UWP rozhraní vs. klasické Win32 applety), menu rychlých odkazů `Win+X`, přímé spouštění přes URI (`ms-settings:`) a `.cpl` applety (`sysdm.cpl`, `appwiz.cpl`).
    - **GUI5 Ergonomie a efektivní práce** (`/gui/ergonomie`): Profesionální ovládání přes klávesové zkratky (`Win+E`, `Win+V`, `Alt+Tab`, `Win+L`, `Ctrl+Shift+Esc`), rozložení oken Snap Layouts a Snap Assist, virtuální plochy pro oddělení kontextu, integrace cloudového a lokálního úložiště.

### Blok 6: Příkazová řádka a dávkové soubory (CLI a Automatizace)
12. **Příkazová řádka a dávkové soubory** (`/specializovana/operacni-systemy-1/prikazova-radka`) – *Podkapitoly:*
    - **CLI1 Orientace v systému a navigace** (`/prikazova-radka/navigace`): Spuštění CMD (práva Správce vs. běžný uživatel), přepínání disků (C:, D:), příkazy `cd` a `dir` (přepínače `/w`, `/p`, `/o:n`), absolutní vs. relativní cesta, význam `.` a `..`, doplňování přes klávesu `Tab`.
    - **CLI2 Správa souborů a složek** (`/prikazova-radka/soubory`): Manipulace se složkami (`mkdir`, `rmdir /s /q`), práce se soubory (`ren`, `del /p /f /q`, `copy`, `move`, `xcopy`), zástupné znaky `*` a `?`, riziko nevratného smazání bez Koše.
    - **CLI3 Roury, filtry a informace o systému** (`/prikazova-radka/proudy-a-filtry`): Výpis stromu `tree /f`, operátory přesměrování `>` a `>>`, roura (pipe `|`), textový filtr `findstr /i`, diagnostika systému `systeminfo` a systémové proměnné (`%USERNAME%`, `%USERPROFILE%`).
    - **BAT1 Dávkové soubory a automatizace** (`/prikazova-radka/davky-zaklad`): Stavba skriptu `.bat`, potlačení echa `@echo off`, komentáře `REM`, zastavení běhu `pause`, interaktivní uživatelský vstup `set /p`, parametry skriptu `%1` až `%*`.
    - **BAT2 Podmínky, skoky a cykly** (`/prikazova-radka/davky-logika`): Podmíněné větvení `if` a `if exist`, návěstí a skoky `goto`, tvorba interaktivního textového menu v CMD, proměnná `%ERRORLEVEL%`, cyklus `for` (číselná řada `for /L` i zpracování souborů).

### Blok 7: Správa uživatelů a oprávnění (Účty, Skupiny a NTFS)
13. **Správa uživatelů a oprávnění** (`/specializovana/operacni-systemy-1/uzivatele`) – *Podkapitoly:*
    - **USR1 Uživatelské účty a autentizace** (`/uzivatele/ucty-autentizace`): Rozdíl mezi autentizací a autorizací, Místní (lokální) účet vs. Účet Microsoft, Standardní uživatel vs. Správce (Administrator) a princip nejmenších práv (PoLP), vestavěné účty (`Administrator`, `Guest`, `SYSTEM`), správa přes `lusrmgr.msc` a příkaz `net user`.
    - **USR2 Zabezpečení účtů a přihlašování** (`/uzivatele/zabezpeceni-hesla`): Politika hesel (délka, expirace, historie), moderní autentizace přes Windows Hello (vazba PINu na hardwarový TPM 2.0 čip vs. heslo), okamžitý zámek stanice `Win+L`, mechanismus UAC (Secure Desktop), dialog `netplwiz`.
    - **USR3 Uživatelské skupiny a role** (`/uzivatele/skupiny-a-role`): Princip hromadné správy (práva se nepřidělují jednotlivcům, ale skupinám), vestavěné skupiny (`Administrators`, `Users`, `Backup Operators`), tvorba vlastních skupin v `lusrmgr.msc` a CLI `net localgroup` (`/add`, zařazení členů).
    - **USR4 Práva k souborům a složkám (NTFS)** (`/uzivatele/prava-soubory`): Proč NTFS podporuje ACL a FAT ne, základní NTFS oprávnění (Úplné řízení, Změnit, Číst a spouštět, Číst, Zápis), karta Zabezpečení v Průzkumníku, dědičnost (Inheritance), přednost explicitního zákazu (`Deny`), CLI nástroj `icacls`, finální automatizační skript v `.bat` pro hromadné vytvoření třídy a složky.

### Blok 8: Správa aplikačního software
14. **Správa aplikačního software** (`/specializovana/operacni-systemy-1/software`) – *Podkapitoly:*
    - **SW1 Životní cyklus software a instalátory (EXE vs. MSI)** (`/software/instalatory`): Fáze životního cyklu aplikace (vývoj, instalace, běh, aktualizace, odinstalace), EXE instalátory vs. Windows Installer MSI balíčky, tichá instalace (`/qn`, `/silent`), registrace v systému (Registry, Odinstalovat program).
    - **SW2 Moderní správa software přes balíčkovač Winget** (`/software/winget`): Princip package manageru ve Windows, vyhledávání `winget search`, instalace `winget install`, aktualizace aplikací `winget upgrade --all`, export a import seznamu SW pro rychlé znovunainstalování stanice (`winget export / import`).

### Blok 9: Správa zařízení a ovladače (Drivers)
15. **Správa zařízení a ovladače (Drivers)** (`/specializovana/operacni-systemy-1/zarizeni`)
    - **Formát:** Přímá lekce (Direct Lesson bez podkapitol, `hasSubchapters: false`).
    - **Obsah:** Komunikace OS s hardwarem přes ovladače (Kernel Ring 0 vs. User Ring 3), Správce zařízení (`devmgmt.msc`), stavy zařízení (žlutý vykřičník, zakázáno, funkční), instalace a aktualizace ovladačů (Windows Update vs. inf soubory), digitální podpis ovladačů (WHQL).

### Blok 10: Plánovač úloh a automatický provoz
16. **Plánovač úloh a automatický provoz** (`/specializovana/operacni-systemy-1/planovac`)
    - **Formát:** Přímá lekce (Direct Lesson bez podkapitol, `hasSubchapters: false`).
    - **Obsah:** Automatizace údržby a periodických úloh, Správa úloh přes `taskschd.msc`, spouštěče (Triggers – časové, při startu, při přihlášení), akce (Actions – spuštění `.bat` skriptu nebo aplikace), bezpečnostní kontext (běh pod přihlášeným uživatelem vs. pod účtem `SYSTEM` bez nutnosti přihlášení).

### Blok 11: Síťová konfigurace a lokální sítě (LAN)
17. **Síťová konfigurace a lokální sítě (LAN)** (`/specializovana/operacni-systemy-1/site`) – *Podkapitoly:*
    - **NET1 Síťové adaptéry, MAC vs. IP a ipconfig** (`/site/adaptery-a-ip`): Správce zařízení (`devmgmt.msc`), síťová připojení `ncpa.cpl`, fyzická MAC adresa (48bit unikátní otisk) vs. logická IPv4 adresa, maska podsítě (oddělení ID sítě a ID stanice), dynamické DHCP vs. statická IP adresa, inspekce adaptérů v CLI (`ipconfig`, `ipconfig /all`, `/release`, `/renew`).
    - **NET2 Diagnostika spojení a cesta paketu (Ping & Tracert)** (`/site/diagnostika-a-ping`): Vrstvený diagnostický žebříček pingu (1. loopback `127.0.0.1` -> 2. vlastní IP -> 3. výchozí brána routeru -> 4. veřejná IP `8.8.8.8` -> 5. DNS doména `seznam.cz`), interpretace doby odezvy (RTT v ms), ztráty paketů a TTL, mapování směrovačů na trase pomocí `tracert`, identifikace výpadků kabelu, brány, DNS a firewallu.
    - **NET3 Profily sítě Windows, Wi-Fi a sdílení v LAN** (`/site/profily-sdileni-wifi`): Rozdíl mezi profilem Veřejná síť (Public - blokování pingů a zjišťování firewallem) a Privátní síť (Private - důvěryhodná LAN), sdílení složek a mapování disků, připojení síťové tiskárny přes SMB a IP, Wi-Fi standardy a pásma 2.4/5 GHz, SSID a šifrování WPA2-Personal vs. WPA3-SAE, inspekce přes `netsh wlan show interfaces / networks`.
    - **NET4 Praktická laboratoř: Konfigurace Wi-Fi routeru** (`/site/router-laborator`): SOHO Wi-Fi router (4 v 1: router, switch, AP, firewall/NAT), fyzické zapojení a hard reset do továrního nastavení, vyhledání IP brány a přihlášení do webového managementu, změna hesla správce, nastavení rozsahu DHCP a statických rezervací, zabezpečení Wi-Fi (WPA2-PSK AES / WPA3), izolovaná síť pro hosty (Guest Network) a limitace MAC filteringu.

---

## 3. Detailní stav kapitol – OSS 2 (2. Ročník)

### Blok 1: Správa dat a zálohování
1. **Zálohování dat** (`/specializovana/operacni-systemy-1-2/zalohovani`) – *Podkapitoly:*
   - **B1 Úvod do zálohování** (`/zalohovani/uvod`): Význam záloh, pravidlo 3-2-1 (3 kopie, 2 média, 1 offsite).
   - **B2 Manuální záloha** (`/zalohovani/manualni`): Struktura složek, archivace ZIP/TAR, lidský faktor.
   - **B3 Systémové nástroje** (`/zalohovani/system`): Historie souborů Windows, body obnovení (VSS), bitová kopie.
   - **B4 Cloudové zálohy** (`/zalohovani/cloud`): Synchronizace vs. skutečná záloha, riziko zašifrování ransomwarem.
   - **B5 Automatizované zálohování – Cobian Reflector** (`/zalohovani/cobian`):
     - **Komponenta:** `BackupCobianChapter.tsx` (Teorie, Interaktivní simulátor zálohovacích cyklů, Pracovní list s exportem do Wordu).
     - **Pracovní list (7 úkolů):** Úkol 0 (Instalace jako Windows Služba pod systémovým účtem), Úkol 1 (Plná záloha), Úkol 2 (Inkrementální záloha), Úkol 3 (Diferenciální záloha), Úkol 4 (Šifrování AES-256 a komprese ZIP/7z), **Úkol 5 (Podniková síťová záloha na Z:\Zalohy_Projektu\Jmeno_Studenta s plánovačem, denním zápisem schůzek Po/Út/St, středečním exportem videa a simulací havárie s kompletní obnovou projektu)**, Úkol 6 (Reflexe a otázky z praxe), **Úkol 7 (Archivní bit ve Windows)**: Hands-on experiment v GUI Průzkumníka (`Vlastnosti -> Upřesnit -> Soubor je připraven k archivaci`), automatické zapnutí bitu systémem při modifikaci, rozbalovací CMD alternativa (`attrib +/-a`) a návaznost na princip inkrementální zálohy.
### Blok 2: Bezpečnost 1 (Ochrana Windows 11)
2. **Bezpečnost 1** (`/specializovana/operacni-systemy-1-2/bezpecnost`) – *Podkapitoly:*
   - **BZ1 Úvod do malwaru a principy nákazy** (`/bezpecnost/malware`):
     - **Komponenta & Architektura:** `MalwareDetectionChapter.tsx` (štíhlý orchestrátor ~40 řádků obalený v `FsChapterShell`, 3 záložky: Teorie, Simulátory, Kvíz).
     - **Modulární struktura (`malware/`):**
       - `malwareTypes.ts`: Sdílené typy a metadata pro 6 simulačních modulů.
       - `MalwareTheoryTab.tsx`: Samostatná záložka teorie (Von Neumann, CPU slepé vykonávání instrukcí, Security tokeny, katalog 6 hrozeb).
       - `MalwareSimulatorsTab.tsx`: Centrální přepínač simulačních karet renderující specializované podkomponenty v `malware/simulators/`:
         - `VirusSimulator.tsx`: Krokování instrukcí (Kalkulačka + FORMAT C: /Q).
         - `WormSimulator.tsx`: Simulace síťového červa a autonomního šíření v LAN.
         - `TrojanSimulator.tsx`: Trojský kůň (fasáda vs. dropper & backdoor).
         - `RansomwareSimulator.tsx`: Ransomware a šifrování souborů.
         - `SpywareSimulator.tsx`: Spyware & Keylogger s odposlechem hesel.
         - `HashSimulator.tsx`: Živá laboratoř SHA-256 hashů a VirusTotal.
       - `MalwareQuizTab.tsx`: 5 kontrolních otázek na typologii malwaru a chování CPU.
   - **BZ2 Správa procesů a digitální certifikáty** (`/bezpecnost/procesy-a-certifikaty`):
     - **Komponenta & Architektura:** `ProcessCertificatesChapter.tsx` (štíhlý orchestrátor ~230 řádků obalený v `FsChapterShell`, 4 záložky: Teorie, Simulátory, Praktická laboratoř, Kvíz).
     - **Modulární struktura (`procesy/`):**
       - `processTypes.ts`: Sdílená data pro strom procesů (`PROCESS_TREE_DATA`), původní kód pro Authenticode a typ protokolu.
       - `ProcessTheoryTab.tsx`: Samostatná záložka teorie (prověrky OS při spuštění souboru .exe, anatomie .exe s PE formátem a bezpečnostním blokem Authenticode/certifikátem, 4 indicie forenzní rychlokontroly, seznam procesů a zrádnost jména programu, forenzní arzenál nástrojů).
       - `ProcessSimulatorsTab.tsx`: Interaktivní Sysinternals Process Explorer strom procesů a živý inspektor integrity digitálního podpisu Authenticode s reálným SHA-256.
       - `ProcessLabTab.tsx`: Praktický forenzní protokol ve `WorksheetLayout` s 8 reálnými úlohami (`tasklist`, `resmon.exe`, Excel analýza, Sysinternals, `certutil`, Smart App Control) a exportem do Wordu.
       - `ProcessQuizTab.tsx`: 5 ověřovacích otázek na procesy a certifikáty.
    - **Hodnocená práce: Malware a správa procesů (Písemný test)** (/bezpecnost/test):
      - **Komponenta & Architektura:** MalwareProcessTestWorksheet.tsx na bázi TestWorksheetShell.
      - **Zabezpečení:** Odemčení zadání PINem studenta (ZAK2026), odemčení vzorového řešení a didaktického hodnocení PINem učitele (OS2026).
      - **Struktura (6 úloh, celkem 22 bodů):**
        1. *Typologie a chování malwaru (5 b)* – Virus vs. Síťový červ vs. Trojský kůň (hostitel, šíření, sociální inženýrství).
        2. *Třífázový filtr spuštění ve Windows (4 b)* – Kontrola integrity/podpisu (offline) ➔ Cloudová reputace (SmartScreen) ➔ Antivirový štít a zavedení do RAM (PID).
        3. *Forenzní znaky malwaru v OS (4 b)* – Typosquatting, podezřelá složka (%TEMP%, AppData), vysoká zátěž CPU/RAM, chybějící Verified Signer.
        4. *Certifikát spustitelného souboru (3 b)* – Co je certifikát, co obsahuje (autor, autorita, platnost, klíč/podpis) a význam jeho neexistence.
        5. *Kryptografický hash (otisk) souboru (3 b)* – Definice jednosměrného matematického otisku pevné délky, lavinový efekt a příklady praktického využití (integrita, VirusTotal, digitální podpisy).
        6. *Ověření změny obsahu při přenosu souboru po síti (3 b)* – Reálná situace bez nápovědy/spoileru v zadání; student samostatně popisuje ověření pomocí referenčního a lokálně spočteného hashe (SHA-256, CertUtil) a lavinový efekt.

### Blok 3: Pokročilá konfigurace Windows a PowerShell
3. **Pokročilá konfigurace Windows a PowerShell** (`/specializovana/operacni-systemy-2/pokrocila-konfigurace`) – *Podkapitoly:*
   - **PK1 Konzole správce (MMC) a Služby Windows** (`/pokrocila-konfigurace/mmc`): Sjednocené rozhraní snap-inů, správa služeb Windows pod účtem SYSTEM, typy spouštění, závislosti a zotavení po chybě (`sc`, `net start/stop`).
   - **PK2 PowerShell: Základy, objekty a roury** (`/pokrocila-konfigurace/powershell`): Objektový model .NET vs. text CMD, syntaxe Sloveso-PodstatnéJméno, cmdlety `Get-Command`, `Get-Help`, `Get-Member`, objektová roura (`|`), filtrace `Where-Object` a `Select-Object`.
   - **PK3 Automatizace správy v PowerShellu** (`/pokrocila-konfigurace/powershell-sprava`): Hromadná správa služeb a procesů, práce se soubory, psaní a spouštění skriptů `.ps1`, bezpečnostní politika `ExecutionPolicy`, export do CSV a HTML.
   - **PK4 Systémový registr a řešení chyb** (`/pokrocila-konfigurace/registry`): Účel registru, hives v `System32\config`, větve HKLM a HKCU, typy hodnot REG_SZ a REG_DWORD, zálohování do `.reg` a obnova po havárii.
   - **PK5 Prohlížeč událostí a audit (Event Viewer)** (`/pokrocila-konfigurace/udalosti`): Protokoly System, Application a Security, úrovně událostí, klíčová Event ID (4624 login, 4625 neúspěšné přihlášení, 6006 vypnutí), tvorba vlastních zobrazení a filtrů.

### Blok 4: Síťové serverové služby a infrastruktura
4. **Síťové serverové služby a infrastruktura** (`/specializovana/operacni-systemy-2/sluzby`) – *Podkapitoly:*
   - **SL1 DHCP server: Automatická konfigurace sítě** (`/sluzby/dhcp`): Proces DORA, instalace role DHCP Server na Windows Serveru, konfigurace rozsahu (Scope), doba zapůjčení (Lease time) a statické rezervace pro tiskárny podle MAC adresy.
   - **SL2 DNS server: Překlad jmen a páteř sítě** (`/sluzby/dns`): Hierarchie DNS, dopředné zóny, klíčové záznamy A, CNAME, PTR, předávání dotazů (Forwarders), diagnostika `nslookup` a `ipconfig /flushdns`, role DNS pro Active Directory.
   - **SL3 Souborový server a síťové disky (SMB)** (`/sluzby/smb`): Protokol SMB, UNC cesty `\\Server\Slozka`, kombinace oprávnění sdílení a NTFS, mapování disku `net use Z:`, skrytá administrativní sdílení (`C$`, `ADMIN$`).
   - **SL4 Vzdálená správa: RDP a OpenSSH** (`/sluzby/vzdalena-sprava`): Protokol RDP na portu 3389, zabezpečení NLA, nástroj `mstsc.exe`, OpenSSH server na Windows, konfigurace Windows Firewallu.
   - **SL5 Webový server (IIS)** (`/sluzby/iis`): Instalace role Web Server IIS, výchozí kořen `C:\inetpub\wwwroot`, vazby portů 80 (HTTP) a 443 (HTTPS), self-signed certifikáty a pravidla firewallu.
   - **SL6 Databázový server (MS SQL Server)** (`/sluzby/sql`): Instalace instance SQL Server Express, role služby MSSQLSERVER a účty služeb, konfigurace sítě přes SQL Server Configuration Manager (TCP/IP port 1433), pravidla firewallu, Windows Authentication a tvorba zálohy do `.bak`.

### Blok 5: Active Directory a centrální správa
5. **Active Directory a centrální správa** (`/specializovana/operacni-systemy-2/active-directory`) – *Podkapitoly:*
   - **AD1 Windows Server a co je doména** (`/active-directory/server-a-domena`): Limity pracovní skupiny, princip centrální domény a AD DS, role řadiče domény (DC), seznámení se Správcem serveru.
   - **AD2 Povýšení na řadič domény (DC)** (`/active-directory/dns-a-radic`): Průvodce povýšením, vytvoření lesa a domény (FQDN), heslo DSRM, vazba na DNS a automatická tvorba SRV záznamů ve složce `_msdcs`.
   - **AD3 Organizační jednotky (OU) a doménové účty** (`/active-directory/uzivatele-skupiny`): Konzole `dsa.msc`, logická struktura firmy do OU, tvorba doménových uživatelů, politika hesel a uzamčení účtu (Account Lockout).
   - **AD4 Skupiny a přístupová práva (Prakticky)** (`/active-directory/sdileni-a-prava`): Praktický model *Uživatel ➔ Bezpečnostní skupina oddělení ➔ Oprávnění na sdílenou složku*, kombinace SMB a NTFS bez zbytečné teorie.
   - **AD5 Připojení klientského PC do domény** (`/active-directory/klient-v-domene`): Konfigurace DNS klienta na DC, dialog připojení stanice do domény, vznik účtu počítače v AD, přihlášení doménovým účtem, doménový uživatelský profil.
   - **AD6 Skupinové politiky (Group Policy – GPO)** (`/active-directory/gpo`): Konzole `gpmc.msc`, rozsah Computer vs. User Configuration, propojení s OU, klíčové politiky (zákaz USB, jednotná tapeta, mapování síťového disku), vynucení `gpupdate /force` a výpis `gpresult /r`.
   - **AD7 Závěrečný integrující projekt: Podniková síť** (`/active-directory/zaloha-a-projekt`): Samostatné zprovoznění malé firmy (Server s DHCP + DNS + AD DS ➔ připojený klient Win 11 ➔ 2 oddělení ➔ zabezpečené síťové složky ➔ funkční GPO restrikce) přesně podle modelu SŠ Horažďovice.

---

## 4. Detailní stav kapitol – Programování 1 (PRG 1 – 1. Ročník)

### Blok 1: Vizuální blokové programování ve Scratchi
- **Routa:** `/specializovana/programovani/scratch`
- **Konstrukce lekcí:** Všechny kapitoly jsou obaleny v `FsChapterShell` s akcentem `accentColor="border-amber-500"`, metodickým přepínačem s PINem a úkoly `TaskCard` v kontejneru `<div className="flex flex-col gap-8">`.
- **Kapitoly:**
  1. **Sekvence a pohyb postav (Lekce 1):** Základní příkazy, souřadnice X/Y, krokování a směrování.
     - *Komponenta:* `ScratchSequenceChapter.tsx`
  2. **Proměnné (Lekce 2):** Vytvoření proměnné, ukládání skóre, inkrementace, textové zprávy.
     - *Komponenta:* `ScratchVariablesChapter.tsx`
  3. **Cykly a proměnné (Lekce 3):** Opakuj N-krát, opakuj stále, řízení proměnnou cyklu.
     - *Komponenta:* `ScratchVariablesLoopsChapter.tsx`
  4. **Vlastní bloky / Podprogramy (Lekce 4):** Tvorba znovupoužitelných bloků, rozklad problému na podúlohy, procedurální dekompozice.
     - *Komponenta:* `ScratchSubprogramsChapter.tsx`
  5. **Podmínky a větvení (Lekce 5):** Neúplná a úplná podmínka (`když` a `když - jinak`), vnořené větvení, logické spojky (`a`, `nebo`, `ne`), operátor modulo (zbytek po dělení), cyklus `opakuj dokud nenastane`. Všech 14 úloh vybaveno kompletními vizuálními vzorovými blokovými skripty v učitelském režimu (`teacherNote`). V závěrečném projektu Bankomat (ATM) je zadání rozfázováno do 3 kroků + 1 bonusu: bezpečné přihlášení s odpočtem pokusů (zbyvajici_pokusy = 3, test odpověď = PIN za cyklem), 2 diagnostická pravidla výběru (zůstatek a limit 3 000 Kč) a volitelné opakování transakcí.
     - *Komponenta:* `ScratchConditionsChapter.tsx`
  6. **Seznamy a pole (Lekce 6):** Práce se seznamy (vkládání, mazání položek, indexace, délka, vyhledávání, analýza a filtrace, vlastní bloky s formálními parametry, deduplikace unikátních čísel). Sada 10 úloh s kompletními vizuálními blokovými řešeními pro učitele chráněnými PINem `1234`.
     - *Komponenta:* `ScratchListsChapter.tsx`

### Blok 2: Herní retro engine
- **3D Raycaster hra** (`/specializovana/programovani/projekty/raycaster`)
  - **Komponenta:** `ScratchRaycasterProject.tsx`
  - **Obsah:** Herní engine ve stylu Wolfenstein 3D, princip vrhání paprsků (raycasting), DDA algoritmus, výpočet vzdálenosti stěn a vykreslování pseudo-3D sloupců na 2D plátně.

---

## 5. Detailní stav kapitol – Programování 2 (PRG 2 – 2. Ročník)

### Blok: Výuka jazyka Python & Grafika v Tkinteru
- **Výchozí routa:** `/specializovana/programovani-2`
- **Koncept výuky:** Přechod od blokového jazyka k textovému kódu v Pythonu s okamžitou grafickou vizualizací v plátně Tkinter Canvas:
  1. **Základy syntaxe a výpisy:** Funkce `print()`, formátování, oddělovače.
     - *Komponenty:* `PythonOutputsChapter.tsx`, `PythonBasicsChapter.tsx`, `PythonProgramChapter.tsx`
  2. **Výrazy a proměnné:** Matematické operace, celočíselné dělení `//` a modulo `%`, přiřazení proměnných.
     - *Komponenty:* `PythonExpressionsChapter.tsx`, `PythonVariablesChapter.tsx`
  3. **Grafické plátno a kreslení tvarů:** Souřadnicový systém Canvas (levý horní roh [0,0]), kreslení obdélníků, čar a práce s barvami.
     - *Komponenty:* `PythonDrawingChapter.tsx`, `PythonColorsChapter.tsx`, `PythonVariablesDrawingChapter.tsx`
  4. **Kruhy, ovály a elipsy:** Metoda `create_oval()`, vazba parametrů na střed a poloměr.
     - *Komponenty:* `PythonEllipsesChapter.tsx`, `PythonOvalsChapter.tsx`
  5. **Texty a interaktivita myší:** Vykreslování textových popisků a události kliknutí myši.
     - *Komponenty:* `PythonTextChapter.tsx`, `PythonTextDrawingChapter.tsx`, `PythonMouseDrawingChapter.tsx`
  6. **Cykly `for` a generování ornamentů:** Použití `range()`, proměnná cyklu jako souřadnice či velikost, opakované kreslení řad tvarů a soustředných kruhů.
     - *Komponenty:* `PythonLoopsChapter.tsx`, `PythonLoopVarChapter.tsx`, `PythonLoopVariableChapter.tsx`, `PythonCirclesLoopsChapter.tsx`
  7. **Podmínky a větvení:** Konstrukce `if`, `elif`, `else`, porovnávací a logické operátory (`and`, `or`, `not`), vnořené větvení pro tvorbu šachovnicových a střídavých vzorů.
     - *Komponenty:* `PythonConditionsChapter.tsx`, `PythonBranchingChapter.tsx`, `PythonNestedBranchingChapter.tsx`
  8. **Náhoda (`random`):** Generování náhodných souřadnic, barev a velikostí objektů (`random.randint()`, `random.choice()`).
     - *Komponenta:* `PythonRandomChapter.tsx`
  9. **Vlastní funkce (Podprogramy):** Klíčové slovo `def`, parametry funkcí, návratové hodnoty, znovupoužitelný kód pro kreslení složitějších objektů (např. domeček, auto).
     - *Komponenty:* `PythonSubroutinesChapter.tsx`, `PythonFunctionsArgsChapter.tsx`

---

## 6. Didaktické konvence pro odborné předměty

1. **Návaznost mezi ročníky (1. ➔ 2. ročník):**
   - **Programování:** Od blokového programování (Scratch v PRG 1) k reálnému textovému kódu (Python v PRG 2). Principy (proměnná, cyklus, podmínka, podprogram) žáci znají ze Scratche a v Pythonu se soustředí na zápis a syntaxi.
   - **Operační systémy:** V 1. ročníku (OSS 1) žáci poznají základy (Hardware, Kernel, Boot, Disky, Procesy). Ve 2. ročníku (OSS 2) přecházejí do role správce Windows (Zálohování → Bezpečnost → Správa Windows → AD → Serverové služby). Ve 3. ročníku Linux a Kyberbezpečnost (zastřešení).
2. **Konzistence UI a layoutu:**
   - Každá lekce musí mít jednotné barevné akcenty podle předmětu:
     - OSS 1: Fialovo-indigová (`from-purple-600 to-indigo-600`)
     - OSS 2: Modro-azurová (`from-blue-600 to-cyan-600`)
     - PRG 1: Smaragdovo-zelená / Jantarová pro Scratch (`from-emerald-600 to-teal-600` / `border-amber-500`)
     - PRG 2: Jantarovo-oranžová pro Python (`from-amber-500 to-orange-600`)
   - Všechny úkoly obalovat do kontejneru `<div className="flex flex-col gap-8">`.

---

## 7. Záznam rozhodnutí a změn (chronologicky)

- **2026-10-12 – OSS 1:** Test 01 upraven (A1, A3, A4 sjednoceno na instrukce & data, B4 zvýrazněna OEM licence). Von Neumann přesunut před RAM, přidána záložka Teorie (`VonNeumannTheory.tsx`).
- **2026-10-12 – Struktura OSS 2 a 3. ročníku (rozhodnutí učitele):**
  - 2. ročník: Zálohování → **Bezpečnost Windows 11 (lokální PC, hned po zálohách)** → Rozšířená správa Windows → AD → Serverové služby. V pozdějších blocích „bezpečnostní okénka“.
  - 3. ročník: Linux + Kyberbezpečnost jako zastřešení (spirála, bez duplicit – viz tabulka v `plan.md`).
  - Bezpečnost vychází z učitelova 8blokového sylabu, zredukováno na BZ1–BZ7; OSINT, právo do hloubky, CVSS a NIST přesunuty do 3. ročníku. NTFS ACL přidány do BZ6.
  - Prostředí: Windows 11 Pro, žáci jsou správci, VirtualBox / izolovaná síť. Zatím bez hodnoceného testu.
  - ~~UAC/NTFS vyřazeno z roadmapy OSS 1~~ → **opraveno učitelem:** OSS 1 dostane kapitolu **Uživatelské účty a skupiny** (lokální účty, skupiny, základní NTFS práva, sdílení složek v síti a mapování síťových disků). OSS 2 (BZ6, AD4, SL2) na ni navazuje pokročilými tématy a základy neopakuje.
  - **Oficiální sylabus OSS 1 (1. ročník):** Portál má plně hotovou 1. polovinu (Instalace → Hardware → Úvod/Architektura → Test 01 → Vývoj → Boot/VirtualBox → **Struktura disku**). 2. polovina postupuje: Správa souborů/složek GUI → Příkazová řádka (CMD 1–3) → Dávkové soubory (.bat) → Procesy & virtuální paměť (na portálu předpřipraveno) → Uživatelské účty & skupiny (icacls) → Správa SW (winget) → Zařízení & ovladače → Plánovač úloh → Síť & Wi-Fi router.
  - **Finální struktura kapitoly Bezpečnost OS (OSS 2 – 8 bloků):** Přijat kompletní 8blokový model: BZ1 (Škodlivý kód & Process Explorer/SHA-256) ➔ BZ2 (Sandbox & Autoruns) ➔ BZ3 (Defender GUI/CLI & EICAR) ➔ BZ4 (Firewall & netstat) ➔ BZ5 (BitLocker, TPM & CFA proti ransomwaru) ➔ BZ6 (UAC, pokročilá práva & winget) ➔ BZ7 (Phishing, hesla & CyberChef) ➔ BZ8 (Mini-CTF Incident Response). Vše s webovými simulátory a laboratorními listy pro VirtualBox. Organizace/Linux/NIS2/CVE posunuty do 3. ročníku.
- **2026-10-12 – Implementace BZ1 (Jak poznat škodlivý kód):**
  - Vytvořena úvodní podkapitola Bezpečnosti v OSS 2 (`MalwareDetectionChapter.tsx` na `/specializovana/operacni-systemy-1-2/bezpecnost/malware`).
  - Didaktické zjednodušení teorie: Procesor slepě vykonává instrukce z paměti RAM a nerozlišuje dobro a zlo, práva určuje bezpečnostní token spouštějícího uživatele. Katalog 6 typů malwaru (virus, červ, trojan, ransomware, spyware, rootkit) + obrana Windows (Authenticode a Smart App Control).
  - **Simulace 1 (Virus - Kalkulačka):** Krokování pseudoinstrukcí číslovaných od 1 (calc.exe). Možnost infikovat kód vložením `FORMAT C: /Q` na řádek 3. CPU vykoná smazání disku a následně dokončí výpočet `10 + 32 = 42`. Uživatel vidí kalkulačku fungovat a netuší, že disk je smazán.
  - **Simulace 2 (Síťový červ - 4 počítače na stole):** Na přání učitele byl switch zcela odstraněn (přílišná složitost). Nahrazeno čistou scénou stolu se 4 počítači v síti LAN: PC 1 (původce nákazy – infikován z USB disku), PC 2 (chráněný stanicí se zapnutým firewallem, dotaz zahodí), PC 3 (zranitelný cíl bez firewallu – PC 1 ho při skenování najde a červ do něj skočí do paměti RAM zcela bez kliknutí uživatele na jakýkoliv soubor), PC 4 (další stanice na stole, cíl řetězového lavinového šíření z nově nakaženého PC 3). Z vizualizace stolu byly na žádost učitele odebrány stylizované klávesnice a odstraněny veškeré fiktivní činnosti žáků (psaní úkolů apod.), aby se simulace soustředila ryze na technickou podstatu OS a síťové chování. Skenování je vysvětleno lidsky jako posílání dotazů a zjišťování dostupnosti („Haló, jsi tam?“).
  - **Simulace 3 (Trojský kůň - Fasáda vs. Skrytý proces):** Realizována interaktivní simulace ve 4 krocích postavená na kontrastu: vlevo lákavá fasáda instalátoru GameBooster (stažení -> uvítací okno -> animovaný progress bar -> úspěšné dokončení), vpravo zjednodušený princip v OS (soubor spí na disku -> uživatel mu dá plnou důvěru a práva -> program potají vybalí a spustí skrytý proces -> skrytý proces otevře komunikační kanál s útočníkem). Vynechán zbytečný technický balast (porty, registry, hex kódy) ve prospěch ryzího didaktického principu a doplněna antická analogie i srovnávací tabulka Virus vs. Červ vs. Trojský kůň.
  - **Simulace 4 (Ransomware - Zamykání souborů a výkupné):** Implementována 4kroková simulace podle varianty A v identickém sjednoceném stylu ovládání:
    - *Krok 1 (Běžný stav):* Čitelná složka `C:\Users\Student\Dokumenty` se soubory (`.docx`, `.xlsx`, `.zip`, `.pptx`), kliknutím lze zobrazit jejich reálný čitelný obsah.
    - *Krok 2 (Tichá fáze):* Uživatel otevřel přílohu `Faktura.pdf.exe`. V pozadí ransomware tiše maže stínové kopie (body obnovení) přes `vssadmin` a generuje symetrický klíč AES-256.
    - *Krok 3 (Šifrování za běhu):* Hromadný přepis souborů na disku. Přípony se mění na `.LOCKED`, ikony dostávají zámek a v živém náhledu se místo textu objeví nečitelná změť zašifrovaných bajtů. Vysvětleno, proč Windows operaci nezastaví (program běží s právy uživatele).
  - **Simulace 5 (Spyware & Keylogger - Odposlech školního přihlašování):** Zjednodušená 4kroková simulace zaměřená čistě na přihlášení do školního portálu EduPortal bez technického žargonu (odstraněny hooky, PID, porty, schránka i platební karta):
    - *Krok 1 (Čekání v ústraní):* Špion tiše vyčkává v paměti RAM na první stisknutí klávesy.
    - *Krok 2 (Dynamický odposlech hesla - Aha-moment):* Žák píše do pole hesla libovolné vlastní heslo. Na obrazovce naskakují černé tečky (`••••••••`), ale v tajném souboru špiona `tajny_zaznam.txt` se v reálném čase zobrazuje přesný čistý text hesla.
    - *Krok 3 (Úspěšné přihlášení do EduPortalu):* Žák se úspěšně přihlásí, vidí své známky a rozvrh a netuší zradu. Špion má záznam (e-mail + heslo) připravený k odeslání.
    - *Krok 4 (Tiché odeslání útočníkovi):* Špion odešle přihlašovací údaje útočníkovi přes internet a místní soubor smaže, aby po sobě nezanechal stopy. Útočník má přístup ke školnímu účtu žáka.
    - *Didaktické shrnutí:* Klíčová záchrana pomocí **2FA / MFA** (bez kódu z mobilu je odposlechnuté heslo k ničemu) a **správců hesel** (automatické vyplnění negeneruje fyzické úhozy kláves).
  - Interaktivní Sysinternals Process Explorer, sledování sítě (resmon), živý SHA-256 hash s VirusTotal reputací, laboratorní protokol a ověřovací kvíz.
- **2026-10-13 – Globální ovládání velikosti písma (Lupa napříč celým portálem):**
  - Vytvořena globální komponenta `GlobalTextZoom.tsx` integrovaná v `app/layout.tsx`.
  - Plovoucí skleněný prvek v pravém dolním rohu (`fixed bottom-4 right-4 z-50`) s ovládáním `[ A- ] Písmo: 100 % [ A+ ]` (rozsah 90 % až 140 % v krocích po 10 %).
  - Nastavení se ukládá do `localStorage` a škáluje kořenový `rem` prvek dokumentu (`document.documentElement.style.fontSize`), takže proporcionálně zvětšuje veškeré texty a karty napříč celým webem (homepage, rozcestníky, teorie, simulace i protokoly) s ohledem na promítání na projektor ve třídě.
- **2026-10-13 – Rozdělení kapitoly Bezpečnost na BZ1 a BZ2 a didaktické zjednodušení pro SŠ:**
  - Původní obsáhlá kapitola Malware byla po dohodě s vyučujícím rozdělena na dvě samostatné, věkově adekvátní podkapitoly:
    1. **BZ1: Úvod do malwaru a principy nákazy** (`/specializovana/operacni-systemy-1-2/bezpecnost/malware`) – soustředěno na slepé vykonávání instrukcí procesorem, 6 typů malwaru, interaktivní simulace (Kalkulačka s `FORMAT C:`, Síťový červ bez switche, Trojský kůň, Ransomware, Spyware/EduPortal, SHA-256 hash s lavinovým efektem) a ověřovací kvíz.
    2. **BZ2: Správa procesů a digitální certifikáty** (`/specializovana/operacni-systemy-1-2/bezpecnost/procesy-a-certifikaty`) – soustředěno na procesní hierarchii, digitální podpisy a forenzní audit systému.
  - **Didaktické zjednodušení teorie pro středoškoláky (2. ročník):**
    - Vynechán zbytečný matematický a kryptografický aparát (asymetrické klíče) i koncept systémových relací (Session / Session 0 / Session 1), který byl ze všech částí kapitoly (teorie, simulátor, protokol i kvíz) zcela odstraněn pro zachování věkové srozumitelnosti.
    - **Úvod teorie přestavěn na 2 zásadní pilíře:**
      1. *Co dělá operační systém při spuštění souboru .exe?* – 5 bezpečnostních filtrů před vstupem do CPU (ověření integrity a podpisu Authenticode, cloudová reputace SmartScreen/SAC, antivirový sken Defenderu v reálném čase, přidělení bezpečnostního tokenu a práv UAC a teprve poté alokace virtuální RAM a přidělení PID).
      2. *Jak udělat rychlou analýzu běžících procesů v systému?* – 4 indikátory nebezpečí (překlepy ve jménu / typosquatting, umístění na disku mimo `System32`, extrémní alokace RAM/CPU přes `MEMUSAGE gt 100000`, chybějící digitální podpis).
    - **Místo rodokmenu rodič-potomek:** Blok 1 se soustředí na **Seznam procesů v systému a zrádnost jména procesu** – proč pouhé jméno nestačí (útočník pojmenuje virus `svchost.exe`, aby splynul s davem 70 poctivých instancí), a srovnání legitimního procesu (`C:\Windows\System32`, podpis Microsoftu, služba v `/svc`) vs. podvrhu (`AppData`, bez podpisu, `N/A`).
    - Digitální podpisy Authenticode vysvětleny pomocí metafory **královské voskové pečeti a úředního notáře**:
      1. *Otisk prstu (SHA-256 hash)* – jedinečný otisk souboru; změna jediné tečky změní celý hash.
      2. *Úřední pečeť (Podpis)* – nerozbitná pečeť výrobce (Microsoft/Google) připevněná k otisku.
      3. *Notář (Certifikační autorita)* – garant pravosti vydavatele.
      - Důkaz nákazy virem: vložením kódu se změní otisk, pečeť se rozbije, Windows zobrazí varování a Smart App Control soubor zablokuje.
  - **Interaktivní simulátory v BZ2:**
    - Simulátor Sysinternals Process Explorer s filtrováním (Všechny, Jen hrozby, Systémové služby), barevnou legendou a VirusTotal reputací.
    - **Authenticode Inspector s čistým textovým editorem (Poznámkový blok):** Plnohodnotné interaktivní okno textového editoru s přímým psaním v reálném čase, tlačítkem `Injektovat virus` a `Obnovit originál` v záhlaví, živým výpočtem SHA-256 hashe na pravém panelu, detekcí rozbití digitální pečeti a simulovaným varováním Windows SmartScreen / Smart App Control.
  - **Praktická laboratoř pro žáky (WorksheetLayout):**
    - 8 samostatných úloh pro Windows 11 výhradně v `cmd.exe` a systémových nástrojích (žádný PowerShell).
    - Úloha 1: Stopování klíčového procesu v CLI (`explorer.exe` – PID, RAM a použitý příkaz; bez relací).
    - Úloha 2: Výpis procesů s pamětí nad 100 MB v CLI (`tasklist /fi "MEMUSAGE gt 100000"`).
    - Úloha 3: Odhalení systémových služeb pod procesy v CLI (`tasklist /svc /fi "IMAGENAME eq svchost.exe"`).
    - Úloha 4: Forenzní export všech procesů do CSV a tabulková analýza anomálií v Excelu (`tasklist /FO CSV > procesy.csv`, kontrola abnormální spotřeby RAM u `svchost.exe`).
    - Úloha 5: Odposlech síťových spojení v `resmon.exe` (TCP spojení, cizí IP a porty).
    - Úloha 6: Inspekce stromu v Sysinternals Process Explorer (Authenticode, VirusTotal).
    - Úloha 7: Výpočet SHA-256 přes `certutil -hashfile` v CMD a ověření na VirusTotal.
    - Úloha 8: Audit Smart App Control (SAC) ve Windows 11.
    - Každá úloha má samostatný kontext "Proč to děláme", rozbalovací nápovědu a přímá vstupní pole s exportem do Wordu (`.doc`) a MS Teams.
    - Úloha 3 a 4 didakticky zjednodušeny pro SŠ s využitím přirovnání „Autobus a cestující“ (`svchost.exe` = autobus, služby = cestující, samostatné programy = `N/A`), doplněn praktický tahák zkratek služeb (`gpsvc`, `ClipSVC`, `Dnscache`, `wuauserv` atd.).

---

## 5. Globální systémová vylepšení portálu IntLab (UX & Použitelnost)
- **Globální plynulé tlačítko „Zpět nahoru“ (`GlobalScrollToTop.tsx`):**
  - Umístěno v kořenovém rozvržení (`app/layout.tsx`) – automaticky funguje na všech současných i nově přidaných stránkách portálu.
  - Aktivuje se při odscrollování o více než 280 px.
  - Obsahuje SVG kruhový ukazatel procentuálního postupu rolování stránky a hladkou animaci návratu nahoru (`window.scrollTo({ top: 0, behavior: 'smooth' })`).
  - Vertikálně srovnáno nad globálním panelem lupy písma (`GlobalTextZoom`).
- **Globální kopírování kódů a CLI příkazů jedním klikem (`GlobalCodeCopy.tsx`):**
  - Implementováno přes delegovaný event listener na úrovni celého dokumentu – automaticky obsluhuje všechny `<code>` a `<pre>` elementy napříč celým webem bez nutnosti manuálních úprav v jednotlivých komponentách.
  - Po kliknutí na libovolný kód (např. `tasklist /FO CSV`, `resmon.exe`, `certutil...`) se obsah okamžitě zkopíruje do schránky (`navigator.clipboard.writeText`).
  - Kliknutý element zeleně problikne (`.intlab-code-copied`) a ve spodní části obrazovky se zobrazí toastová notifikace s ikonou fajfky a náhledem zkopírovaného textu.
- **2026-10-14 – Založení předmětu Operační systémy 3 (OSS 3) a rozšíření OSS 2:**
  - **Architektura přehledových kapitol (High-level overview):**
    - Vytvořena škálovatelná infrastruktura přehledových kapitol v `registry/curriculum/outlines/` (`outlineTypes.ts`, `oss2Outlines.ts`, `oss3Outlines.ts`, `index.ts`), která slouží jako jediný zdroj pravdy (SSOT) pro karty v kurikulu, přehledové stránky i centrální registr lekcí (`lessons.ts`).
    - Vytvořena sdílená komponenta `ChapterOutlinePage.tsx` v souladu s design systémem IntLab (`FsChapterShell` styl s fixním bílým skleněným rámcem, kartami Teorie vs. Simulace a praxe, vazbou „Navazuje na“ a odznaky).
  - **OSS 3 (3. ročník, `/specializovana/operacni-systemy-3`, subjectId: `ops3`, 66 h):**
    - Kompletně přizpůsobeno hodinové dotaci 66 hodin (33 týdnů × 2 h) s pokrytím témat SŠ Horažďovice (Apache, Samba, Bash skripty) a zeštíhlením nepodstatné teorie (vyřazen Ganttův diagram a webové aplikační zranitelnosti):
      1. **Linux: Instalace a správa** (LX1–LX7, 16 h): Instalace & GRUB, Terminál & FHS, Text & roury, Uživatelé & POSIX práva, Balíčky apt, Procesy & systemd, Logy journalctl & cron.
      2. **Linux: Sítě, služby a Bash** (LX8–LX13, 16 h): Sítě & SSH/UFW, Webový server Apache, Sdílení souborů Samba (Linux ↔ Windows), Bash základy & proměnné, Bash podmínky & zálohovací skripty, Praktická prověrka.
      3. **Git a verzování kódu** (GT1–GT4, 8 h): Principy & 3 zóny, Pracovní cyklus add/commit, Větve & merge konflikty, GitHub & pull requesty.
      4. **Kybernetická bezpečnost** (KB1–KB4, 12 h): Právo v IT & Kill Chain, Skenování sítě Nmap & CVE zranitelnosti, Analýza provozu Wireshark (TCP handshake, nešifrovaná hesla), Incident response & obrana (mini-CTF).
      5. **Týmový projekt a agilní řízení** (TM1–TM3, 10 h): Agilní organizace úkolů v Kanbanu (GitHub Projects / Trello), Závěrečný integrující týmový projekt (Linux + Windows + Git + automatizace), Prezentace a obhajoby.
    - 4 hodiny vyčleněny jako rezerva na odpadlé hodiny a uzavření klasifikace.
  - **OSS 2 (2. ročník, rozšíření po Bezpečnosti):**
    - K existujícímu Zálohování (B1–B5) a Bezpečnosti (BZ1–BZ2) byly v kurikulu i routování doplněny přehledové stránky pro zbývající bloky:
      1. **Bezpečnost 1:** BZ3 (Sandbox & Autoruns) až BZ9 (Závěrečná detektivka Mini-CTF).
      2. **Pokročilá konfigurace Windows:** PK1 (MMC a Správa PC), PK2 (Služby Windows), PK3 (Prohlížeč událostí), PK4 (Pokročilá NTFS práva), PK5 (Místní zásady secpol.msc).
      3. **Active Directory a doména:** AD1 (Server a doména), AD2 (DNS a řadič), AD3 (Uživatelé, skupiny, OU), AD4 (Klient v doméně), AD5 (Sdílení a práva přes skupiny), AD6 (Group Policy GPO), AD7 (Záloha AD a mini projekt).
      4. **Serverové služby:** SL1 (SMB sdílení), SL2 (Vzdálená správa RDP/SSH), SL3 (Webový server IIS), SL4 (Tiskový server), SL-V (Volitelné: DHCP, SQL, pošta).
    - Vše plně validováno produkčním sestavením (`npm run build` s 240 předvygenerovanými statickými stránkami bez chyb).
  - **2026-10-14 – Doplnění kapitoly GUI Windows 11 do OSS 1 (1. ročník):**
    - Do kurikula OSS 1 byla za téma *Procesy a paměť* vložena nová přehledová kapitola **Grafické rozhraní Windows 11** (`/specializovana/operacni-systemy-1/gui`) s 5 podkapitolami:
      1. **GUI1: Anatomie GUI a proces Explorer** (`/gui/anatomie`) – role Desktop Window Manageru (DWM), proces `explorer.exe`, kompozice plochy, restart v Task Manageru.
      2. **GUI2: Průzkumník a hierarchie disku C:** (`/gui/hierarchie`) – stromový model, systémové složky (`Windows`, `System32`, `Program Files`, `Users`), profil `%USERPROFILE%`, knihovny vs. fyzické složky.
      3. **GUI3: Práce se soubory, přípony a atributy** (`/gui/soubory-atributy`) – registr přípon souborů, nebezpečí skrytých přípon, atributy (`R`, `H`, `A`, `S`), zástupce `.lnk` vs. cíl, asociace programů.
      4. **GUI4: Konfigurace: Nastavení vs. Ovládací panely** (`/gui/konfigurace`) – duální administrace Win 11, `Win+X` Power Menu, přímé příkazy `ms-settings:` a `.cpl` applety.
      5. **GUI5: Ergonomie a efektivní práce** (`/gui/ergonomie`) – efektivní klávesové zkratky, Snap Layouts / Snap Assist, virtuální plochy a integrace schránky (`Win+V`).
    - Všechny podkapitoly integrovány do `oss1Outlines.ts`, hubu předmětu `ops1` v `defaultSchool.ts`, registru `lessons.ts` a validovány přes produkční `npm run build` (246 statických stránek).
  - **2026-10-14 – Doplnění kapitoly Příkazová řádka a dávkové soubory do OSS 1 (1. ročník):**
    - Do kurikula OSS 1 byla za téma *Grafické rozhraní Windows 11* vložena nová přehledová kapitola **Příkazová řádka a dávkové soubory** (`/specializovana/operacni-systemy-1/prikazova-radka`) s 5 podkapitolami:
      1. **CLI1: Orientace v systému a navigace** (`/prikazova-radka/navigace`) – spuštění CMD, práva Správce, disky C:/D:, příkazy `cd` a `dir`, relativní vs. absolutní cesta, `.` a `..`, klávesa `Tab`.
      2. **CLI2: Správa souborů a složek** (`/prikazova-radka/soubory`) – vytváření a mazání (`mkdir`, `rmdir`), práce se soubory (`ren`, `del`, `copy`, `move`, `xcopy`), zástupné znaky `*` a `?`, nevratnost smazání v CLI.
      3. **CLI3: Roury, filtry a informace o systému** (`/prikazova-radka/proudy-a-filtry`) – strom `tree /f`, přesměrování `>` a `>>`, roura `|`, textový filtr `findstr`, `systeminfo` a systémové proměnné.
      4. **BAT1: Dávkové soubory a automatizace** (`/prikazova-radka/davky-zaklad`) – stavba `.bat` skriptu, `@echo off`, komentáře `REM`, `pause`, vstup od uživatele `set /p`, parametry skriptu `%1` až `%*`.
      5. **BAT2: Podmínky, skoky a cykly** (`/prikazova-radka/davky-logika`) – větvení `if` a `if exist`, návěstí a `goto`, interaktivní menu, `%ERRORLEVEL%`, cyklus `for`.
    - Všechny podkapitoly integrovány do `oss1Outlines.ts`, hubu předmětu `ops1` v `defaultSchool.ts`, registru `lessons.ts` a validovány přes produkční `npm run build` (252 statických stránek).
  - **2026-10-14 – Doplnění kapitoly Správa uživatelů a oprávnění do OSS 1 (1. ročník):**
    - Do kurikula OSS 1 byla za téma *Příkazová řádka a dávkové soubory* vložena nová přehledová kapitola **Správa uživatelů a oprávnění** (`/specializovana/operacni-systemy-1/uzivatele`) se 4 podkapitolami:
      1. **USR1: Uživatelské účty a autentizace** (`/uzivatele/ucty-autentizace`) – autentizace vs. autorizace, lokální vs. Microsoft účet, Standard vs. Administrator, systémové účty, `lusrmgr.msc` a `net user`.
      2. **USR2: Zabezpečení účtů a přihlašování** (`/uzivatele/zabezpeceni-hesla`) – politika hesel, Windows Hello (PIN a TPM 2.0), zámek `Win+L`, UAC (Secure Desktop) a `netplwiz`.
      3. **USR3: Uživatelské skupiny a role** (`/uzivatele/skupiny-a-role`) – hromadná správa, vestavěné skupiny (`Administrators`, `Users`), vlastní skupiny v `lusrmgr.msc` a CLI `net localgroup`.
      4. **USR4: Práva k souborům a složkám (NTFS)** (`/uzivatele/prava-soubory`) – NTFS oprávnění, karta Zabezpečení v Průzkumníku, dědičnost a přednost Deny, CLI `icacls`, hromadný automatizační skript v `.bat`.
    - Všechny podkapitoly integrovány do `oss1Outlines.ts`, hubu předmětu `ops1` v `defaultSchool.ts`, registru `lessons.ts` a validovány přes produkční `npm run build` (257 statických stránek).
  - **2026-10-14 – Doplnění kapitol Správa software, Zařízení a Plánovač úloh do OSS 1 (1. ročník):**
    - Do kurikula OSS 1 byly za téma *Správa uživatelů a oprávnění* přidány 3 nové kapitoly podle Varianty A (jednotný fialový styl OSS 1):
      1. **Správa aplikačního software** (`/specializovana/operacni-systemy-1/software`) – hub se 2 podkapitolami (`hasSubchapters: true`, `accentCorner: true`):
         - **SW1: Životní cyklus software a instalátory (EXE vs. MSI)** (`/software/instalatory`) – životní cyklus aplikace, EXE vs. MSI, tichá instalace, registrace v systému.
         - **SW2: Moderní správa software přes balíčkovač Winget** (`/software/winget`) – moderní balíčkovač, `winget search / install / upgrade`, hromadný export a import software.
      2. **Správa zařízení a ovladače (Drivers)** (`/specializovana/operacni-systemy-1/zarizeni`) – přímá lekce (`hasSubchapters: false`, `accentCorner: false`), Správce zařízení (`devmgmt.msc`), role ovladačů v jádře, digitální podpisy WHQL, řešení konfliktů.
      3. **Plánovač úloh a automatický provoz** (`/specializovana/operacni-systemy-1/planovac`) – přímá lekce (`hasSubchapters: false`, `accentCorner: false`), `taskschd.msc`, plánování spouštění `.bat` zálohovacích a údržbových skriptů, triggery a spouštění pod účtem `SYSTEM`.
    - Přizpůsobena komponenta `ChapterOutlinePage` pro podporu přímých lekcí s návratovou cestou do hubu OSS 1 (`parent` prop).
  - **2026-10-14 – Didaktické zpřesnění BZ2 (Anatomie .EXE souboru a Authenticode):**
  - **2026-10-15 – Sjednocení číslování lekcí Scratche a rozšíření kapitoly Podmínky (PRG 1 – 1. ročník):**
    - **Sjednocení číslování v menu a kurikulu:** Kapitola Podmínky byla v rozcestníku (`app/specializovana/programovani/scratch/page.tsx`), v záhlaví komponenty (`ScratchConditionsChapter.tsx`) i v registru (`registry/lessons.ts`) sjednocena jako **Lekce 5** (tag `scr5`, `#sc5`). Byla odstraněna nesrovnalost (dříve chybějící 5 a skok rovnou na lekci 6). Nyní posloupnost lekcí tvoří logickou řadu: Lekce 1: Sekvence ➔ Lekce 2: Proměnné ➔ Lekce 3: Cykly ➔ Lekce 4: Podprogramy ➔ Lekce 5: Podmínky.
    - **Didaktická gradace a uspořádání 14 úloh v lekci Podmínky:**
      - *1. Blok (Neúplná podmínka když–tak):* Úkoly 1–5 (číslo > 100, sudost, uložení vstupu do proměnné, pohyb a okraje x, y, Pac-Man efekt).
      - *2. Blok (Úplná podmínka když–jinak):* Úkoly 6–12:
        - Úkol 6: Sudé/liché
        - Úkol 7: Porovnání dvou čísel (vnořené podmínky pro shodu)
        - Úkoly 8–9: Geometrie a kreslení perem (Polsko, Francie, Německo, Japonsko)
        - Úkol 10: Malá násobilka (10 otázek, počítadlo bodů, třístupňové známkování)
        - **Úkol 11: Validátor síly hesla (`ValidatorHesla.sb3`):** Vrchol 2. bloku – žáci aplikují princip bodování a třístupňového větvení z násobilky na analýzu řetězce (operátory `délka`, `obsahuje`, složená negace `ne (heslo = ... nebo ...)`), bez nutnosti cyklu.
        - **Úkol 12: Hádání čísla (1 pokus):** Jednoduchá jednorázová příprava (didaktický můstek) před přechodem na cykly.
      - *3. Blok (Cyklus s podmínkou `opakuj dokud nenastane`):* Úkoly 13–14:
        - **Úkol 13: Hádání čísla vylepšené (`HadaniCisla2.sb3`):** Rozšíření Úkolu 12 o cyklus `opakuj dokud nenastane`, počítadlo pokusů a nápovědu větší/menší.
        - **Úkol 14: Bankomat (ATM) a bezpečnostní trezor (`Bankomat.sb3`):** Závěrečný syntetický projekt propojující cyklus s podmínkou (ochrana PINu, max 3 pokusy), 3 bezpečnostní kontroly před výběrem (zůstatek, bankovky přes modulo 100, jednorázový limit) a operátory `a`. Obsahuje bonusovou výzvu: na konci každého výběru (ať už úspěšného, či neúspěšného) se bankomat vždy zeptá, zda si uživatel přeje pokračovat (ano/ne) – při "ano" se volba částky a kontrola pravidel opakuje v cyklu s novým zůstatkem, jinak se proces korektně ukončí s poděkováním a výzvou k odebrání karty.
  - **2026-10-15 – Zpřesnění Úkolu 5 v kapitole Zálohování Cobian (OSS 2 – 2. ročník):**
    - Cíl zálohy na síťovém disku upřesněn na formát `Z:\Zalohy_Projektu\Jmeno_Studenta` (každý student má vlastní složku se svým jménem).
    - Zavedena realistická simulace vícedenního zápisu ze schůzek do souboru `zapis_ze_schuzky.txt`:
      - **Pondělí:** Vytvoření souboru se záznamem za pondělí + velký 20MB soubor `video_master.raw` přes `fsutil` ➔ první Plná záloha.
      - **Úterý:** Přidání nového řádku zápisu za úterý ➔ Inkrementální záloha (přenos pouze několika bajtů textu, 20MB video se nepřenáší).
      - **Středa:** Přidání nového řádku zápisu za středu + vytvoření velkého 10MB souboru `export_v1.mp4` přes `fsutil` ➔ Inkrementální záloha (přenos 10 MB exportu a upraveného zápisu).
    - **Simulace havárie a obnova (Disaster Recovery):** Do zadání přidán krok E – žáci kompletně smažou `C:\Firemni_Projekt` ze svého disku a následně jej ze síťového disku zrekonstruují (Plná záloha z pondělí ➔ Inkrement z úterý ➔ Inkrement ze středy) s ověřením, že v obnoveném textovém souboru jsou všechny 3 dny (Po, Út, St) a jsou přítomny oba videosoubory. Formulář i export do Wordu byly rozšířeny o středeční log a záznam z obnovy.
  - **2026-10-15 – Kompletní registrace všech 20 kapitol Pythonu v PRG 2:**
    - Při dřívější migraci rozcestníků na `DynamicSubjectHub` bylo v `registry/curriculum/schools/defaultSchool.ts` u předmětu `prg2` uvedeno pouze 5 zkušebních kapitol místo celého kurikula.
  - **2026-10-16 – Didaktická zpřesnění a oprava vizuálu v lekci Scratch: Podmínky (PRG 1):**
    - **Oprava vnoření bloků v ukázkách:** V komponentě `ScratchConditionsChapter.tsx` byla opravena ukázka neúplné (`když – tak`) i úplné podmínky (`když – jinak`), aby se příkaz `bublina "Jsem bohatý"` vykresloval uvnitř těla podmínky (čelistí C-bloku), nikoliv v jeho záhlaví.
    - **Rozdělení nápovědy v Úkolu 2 (Je sudé?):** Složený blok byl didakticky rozdělen na dva samostatné nesestavené stavební kameny: operátor zbytku `zbytek [odpověď] děleno (2)` a relační porovnání `< [ ] = (0) >`.
    - **Nový blok v knihovně ScratchBlocks (`ScratchDistanceBlock`):** Do `ScratchBlocks.tsx` přidána komponenta pro blok měření vzdálenosti z kategorie Vnímání (`vzdálenost k [cíl ▼]`).
    - **Otevřený tip pro vlajku Japonska v Úkolu 9:** Nápověda byla upravena na otevřený didaktický podnět (využití další postavy na plátně a bloku `vzdálenost k [ukazateli myši ▼]`) bez přímého prozrazování konkrétních souřadnic, poloměru a kódu, aby žáci samostatně domysleli geometrické řešení.
    - **Vnoření bloků spoj v Úkolu 10 (Malá násobilka):** Přidána otevřená vizuální nápověda vysvětlující obecný princip vnoření jednoho bloku `spoj` do druhého (`spoj jablko (spoj hruška banán)`) a samostatný blok `otázka [ ] a čekej`, bez přímého prozrazování konkrétního výsledného sestavení s proměnnými násobilky.
  - **2026-10-17 – Sjednocení routingu a složky Operační systémy 1 (operacni-systemy-1):**
    - Složka routy `app/specializovana/operacni-systemy` byla přejmenována na `app/specializovana/operacni-systemy-1`, čímž se sjednotila konvence se strukturou 2. ročníku (`operacni-systemy-2`) a 3. ročníku (`operacni-systemy-3`).
    - Byly aktualizovány všechny cesty a routy v kurikulu a registrech:
      - `registry/curriculum/schools/defaultSchool.ts` – cesty předmětu `ops1` a všech jeho kapitol a podkapitol změněny na `/specializovana/operacni-systemy-1/...`
      - `registry/curriculum/outlines/oss1Outlines.ts` – základní bázové cesty (GUI, CLI, USERS, SW, DEVICES, SCHEDULER) nastaveny na `/specializovana/operacni-systemy-1/...`
      - `registry/lessons.ts` – všech 27 záznamů `defaultPath` aktualizováno na `/specializovana/operacni-systemy-1/...`
      - `app/page.tsx` – mapování zkratek `SHORT_LINKS` nasměrováno na novou routu `operacni-systemy-1`
      - Všechny stránky v `app/specializovana/operacni-systemy-1` – aktualizovány odkazy `router.push`, `BASE` konstanty a sjednoceny popisy rodičovského uzlu na `title: 'Operační systémy 1', path: '/specializovana/operacni-systemy-1'`
      - `components/specializovana/operacni-systemy/souborove-systemy/DiskPartitionChapter.tsx` – tlačítko pro spuštění bootovacího simulátoru aktualizováno na novou routu
      - `doc/curriculum/OSS1.md`, `doc/history.md`, `doc/plan.md` – sjednocena dokumentace a záznamy
    - Vše validováno a zkompilováno přes produkční `npm run build` (všech 257 statických stránek vygenerováno bez chyb).
  - **2026-10-17 – Přestavba tématu Grafy v Informatice 9 na kapitolu s podkapitolami:**
    - V kurikulu školy (`defaultSchool.ts` u předmětu `inf-9`) bylo téma **Grafy** povýšeno na hlavní kapitolu (`hasSubchapters: true`, `route: '/informatika/grafy'`).
    - Stávající interaktivní lekce **Sloupcové grafy** byla přesunuta jako první podkapitola (`route: '/informatika/grafy/sloupcove'`, tag `GR1`).
    - Stránka `app/informatika/grafy/page.tsx` byla přestavěna na rozcestník s `CategoryLayout` a `DynamicSubchapterHub` (připraveno pro okamžité doplnění dalších typů grafů).
    - Vytvořena nová stránka `app/informatika/grafy/sloupcove/page.tsx` s obalem a navigací zpět do rozcestníku grafů.
    - Záznam v `registry/lessons.ts` (`grafy-sloupcove`) aktualizován na novou výchozí cestu `/informatika/grafy/sloupcove` a zanořen pod kapitolu Grafy.
    - Validováno přes produkční sestavení `npm run build` (258 statických stránek zkompilováno bez chyb).
  - **2026-10-18 – Vytvoření podkapitoly Spojnicové grafy (Informatika 9):**
    - Do kurikula školy (`defaultSchool.ts` v kapitole `grafy` pro 9. ročník) přidána druhá podkapitola **Spojnicové grafy** (`route: '/informatika/grafy/spojnicove'`, tag `GR2`, ikona `LineChart`, gradient `from-blue-500 to-indigo-600`).
    - Vytvořena nová modulární komponenta v `components/informatika/grafy/spojnicove/`:
      - `lineChartTypes.ts` – datové modely pro 1 a 2 řady a šablony dat.
      - `LineChartsTheoryTab.tsx` – výklad časových řad, sledování trendů, kdy spojnicový graf použít a kdy je to chyba, a interaktivní detektor manipulace s ustřiženou osou Y (přepínač mezi poctivou osou od 0 °C a dramatickým zoomem).
      - `LineChartsSimulatorTab.tsx` – dva živé interaktivní SVG simulátory: 1. Jedna řada s editovatelnou tabulkou, šablonami (teplota, návštěvnost, cena) a přepínačem ořezu osy Y; 2. Porovnání dvou řad s legendou a detekcí bodu křížení.
      - `LineChartsWorksheetTab.tsx` – 4krokový badatelský úkol: Lovci časových dat ➔ Tabulka s chronologickou osou X ➔ Vizualizace a checklist ➔ Analýza trendu a kritické zhodnocení.
    - **Didaktické a vizuální zpřesnění (Křížení křivek & Manipulace s osou Y):**
      - **Jediný a přesný bod křížení:** Opraven diagram křížení trendů – modrá křivka (Kanál A) a fialová přímka (Kanál B) mají striktně jediný průsečík ve Středu na souřadnicích `(160, 55)`. Červený bod `Bod křížení` leží exaktně na tomto průsečíku a osa X obsahuje přehledné dny `Po, Út, St, Čt, Pá`.
      - **Realistický příklad ustřižené osy Y (Trik e-shopu):** Původní příklad nahrazen reálným tématem pro 9. ročník – vývoj ceny herní konzole v e-shopu (12 890 Kč až 13 190 Kč). Při poctivé ose od 0 Kč žáci vidí, že cena je téměř stejná (výkyv jen 2,3 %). Při přepnutí na ustřiženou osu od 12 700 Kč křivka padá přes celou výšku grafu, což demonstruje optickou manipulaci slevami.
    - Úspěšně validováno přes produkční sestavení `npm run build` (všech 259 statických stránek vygenerováno bez chyb).
  - **2026-10-19 – Vytvoření a didaktické doladění kapitoly Úvod do procesů (OSS 1 – 1. ročník):**
    - Vytvořena úvodní lekce tématu Procesy: `/specializovana/operacni-systemy-1/procesy/uvod` (komponenta `ProcessIntroChapter.tsx` a podsložka `intro/`).
    - **Teoretická část (`ProcessIntroTheoryTab.tsx`):**
      - Zavedena vizuální návaznost na kapitolu *Hardware – Von Neumannova architektura*: použita identická struktura a barvy paměťové karty RAM (zelený PCB podklad, zlaté piny, buňky s indexy a obsahem).
      - Všechny adresy paměti převedeny do **desítkového formátu** (Adresa 0, 1, 2... 1048576) pro maximální srozumitelnost v 1. ročníku.
      - V Schématu zrození procesu z disku do RAM je paměť znázorněna čistě s blokem procesu (PID) bez zbytečné vnitřní dekompozice na instrukce a data.
      - Blok izolace procesů a ochrany paměti používá stejnou RAM kartu a demonstruje dynamické přidělování PID i ochranu paměťového prostoru.
    - **Praktický badatelský list (`ProcessIntroWorksheetTab.tsx`):**
      - Přidán přehledový stromový diagram dvou cest správy procesů v OS:
        - **GUI větev:** Správce úloh (`taskmgr`, `Ctrl + Shift + Esc`).
        - **CLI větev:** Příkazový řádek (`tasklist`, nápověda přes `tasklist /?`).
      - Struktura 5 navazujících praktických úkolů:
        - **Úkol 1 (Identifikace procesů a PID):** Zjištění PID vybraných aplikací v GUI i CLI.
        - **Úkol 2 (Dvě instance stejného programu):** Spuštění dvou oken `notepad.exe`, vyhledání jejich PID výhradně v Příkazovém řádku pomocí příkazu `tasklist`, ověření, že systém vytvoří 2 nezávislé procesy s unikátními PID, a zdůvodnění nezávislosti a stability.
        - **Úkol 3 (Filtrování procesů nad 300 MB):** Samostatný úkol na nápovědu `tasklist /?` a parametr `/FI` – vyfiltrování procesů v RAM s operátorem `gt` (`tasklist /FI "MEMUSAGE gt 300000"`), záznam 3 procesů s nejvyšší spotřebou RAM do tabulky a příklad s operátorem `lt`.
        - **Úkol 4 (Program na disku vs. Proces v paměti RAM):** Porovnání velikosti `notepad.exe` na disku s využitím RAM po čistém spuštění a po vložení velkého textu (využití generátoru 1MB textového souboru z textfilegenerator.com; zvětšení datového segmentu vs. neměnnost instrukcí kódu).
        - **Úkol 5 (Rodičovský proces PPID a strom v Process Exploreru):** Využití oficiálního nástroje Microsoft Sysinternals Process Explorer (`procexp.exe`) pro prozkoumání reálného rodokmenu procesů (Process Tree), porovnání rodiče a PPID instance z plochy (`explorer.exe`) a z CMD (`cmd.exe`) s tabulkou a závěrečné 3bodové vysvětlení role rodiče (dědění práv, úklid potomků, návratové kódy).
      - Kompletní export do Wordu (`.doc`) zachovávající všech 5 úkolů, zaškrtnuté checklisty i zadané odpovědi studenta.
  - **2026-10-19 – Rozšíření tématu Procesy o dvě stěžejní kapitoly (PR2 a PR5):**
    - Do kurikula OSS 1 zařazeny dvě nové, plně modulární kapitoly s interaktivními simulátory:
      1. **PR2: Střídání procesů (Multitasking)** (`/specializovana/operacni-systemy-1/procesy/stridani`):
         - Teoretický rozbor časových kvant (Time Slicing), přirovnání k filmovému plátnu (60 FPS), pojem kontext procesu a registr PC.
         - Interaktivní simulátor přepnutí kontextu na CPU: animované propojení CPU, registrů a jádra OS ukládajícího PCB pro Word a Kalkulačku s automatickým přehráváním a krokováním.
      2. **PR5: Virtuální paměť a stránkování** (`/specializovana/operacni-systemy-1/procesy/virtualni-pamet`):
         - Teoretický rozbor jednotky MMU, iluze souvislého adresního prostoru od 0, 4kB stránkování a odkládacího souboru `pagefile.sys`.
         - Interaktivní simulátor překladu adres a výpadku stránky (Page Fault): demonstrace omezené fyzické RAM (2 rámce), mapování přes Tabulku stránek a odkládání nepoužívaných dat do `pagefile.sys` s počítadlem Page Hits / Faults.
    - Přečíslovány návazné kapitoly: Životní cyklus na PR3 a Vlákna na PR4.
  - **2026-10-19 – Bezpečnost OS (OSS 2 – 2. ročník): Úprava teorie digitálních podpisů a integrity:**
    - V kapitole **BZ2: Správa procesů a certifikáty** (`components/specializovana/operacni-systemy-2/bezpecnost/procesy/ProcessTheoryTab.tsx`):
      - Ze 4krokového filtru spouštění souborů byl odebrán krok 4 (Přidělení práv UAC), mřížka sjednocena na 3 kroky (Ověření hashe ➔ Kontrola certifikátu ➔ Omezení spuštění).
      - Původní textové vysvětlení rozbití pečeti bylo nahrazeno **názorným srovnáním dvou procesů/programů vedle sebe**:
        1. **Čistý originál (`kalkulacka.exe`):** Běžné instrukce (`1: VÝPOČET = 5 + 7`, `2: ULOŽ VÝSLEDEK`, `3: VYPÍŠ VÝSLEDEK`) a platný podpis Microsoftu (sekce dat vynechána pro čistotu výkladu kódu). Dole kontrola integrity se shodou hashů (`a7f3b2c1... == a7f3b2c1...`, spuštění povoleno).
        2. **Infikovaný program:** Původní instrukce kalkulačky doplněné o škodlivou instrukci viru (`4: UKRADNI_HESLA_A_ODESLI()`) se starým původním podpisem. Dole kontrola integrity s neshodou hashů (`9e4a8f10... ≠ a7f3b2c1...`, pečeť rozbita, systém program zablokuje lokálně).
      - **Didaktické sjednocení pojmů (Lokální kontrola vs. Cloudová kontrola):**
        - V teorii i simulátoru odstraněny zavádějící formulace, které přisuzovaly detekci rozbité integrity cloudu / SmartScreenu.
        - Zavedeno striktní dělení: **Krok 1: Lokální kontrola integrity & podpisu** (100% offline, provádí CPU přímo na zařízení) ➔ **Krok 2: Cloudová kontrola reputace** (online dotaz, nastupuje pouze tehdy, pokud podpis neselhal) ➔ **Krok 3: Antivirová kontrola** (lokální analýza kódu).
        - V simulátoru rozbité pečeti opraveno hlášení: zablokování provádí lokální kontrola integrity v Kroku 1 bez účasti cloudu.
  - **2026-10-19 – Rozšíření Laboratorního protokolu o inspekci certifikátu aplikace (OSS 2 – 2. ročník):**
    - V kapitole **BZ2: Správa procesů a digitální certifikáty** v záložce *Praktická laboratoř (Protokol)* (`ProcessLabTab.tsx`):
      - Před inspekci v Process Exploreru byla vložena nová **Úloha 5: Inspekce digitálního podpisu a certifikátu aplikace v Průzkumníku Windows (např. `vlc.exe`)**:
        - Žáci vyhledají binární soubor (VLC, Notepad++, Chrome atd.) a ve Vlastnostech prozkoumají záložku Digitální podpisy.
        - Zaznamenávají hlavní údaje certifikátu: Prověřovaný program a cestu, Subjekt (Vystaveno pro), Vystavitele (Certifikační autoritu CA – např. DigiCert/Sectigo), Dobu platnosti (od – do), Algoritmus a kryptografický otisk (Thumbprint hash) a Certifikační cestu (hierarchii řetězce důvěry Root CA ➔ Intermediate CA ➔ program s ověřením hlášení „Tento certifikát je v pořádku“).
      - Následné úlohy byly přečíslovány na **Úlohu 6** (Process Explorer), **Úlohu 7** (certutil SHA-256 a VirusTotal), **Úlohu 8** (Smart App Control) a **Úlohu 9\*\*** (`tasklist /svc`).
      - Synchronizován stav v `processTypes.ts`, ukládání do `localStorage` a exporty (kopírování do schránky i generování Word .doc) v `ProcessCertificatesChapter.tsx`.
    - **Didaktické zkrácení a zjednodušení zadání úloh (SŠ úroveň):**
      - Z celého protokolu (`ProcessLabTab.tsx`) byly odstraněny zdlouhavé textové bloky „Bezpečnostní kontext“, banální kroky (otevírání Win+R, psaní cmd) a rozsáhlé rozbalovací nápovědy.
      - Každá úloha má nyní jednotnou a údernou strukturu: 1 výstižná věta s cílem, 2–3 konkrétní odborné odrážky a kompaktní tip se syntaxí příkazu. Protokol je přehledný, rychlý na čtení a plně odpovídá úrovni 2. ročníku střední školy.
    - **Didaktické zpřesnění zadání a odstranění spoilerů v odpovědních polích:**
      - V Úloze 1 byl odstraněn box s doslovným příkazem `tasklist /fi "IMAGENAME eq explorer.exe"`.
      - V Úloze 2 a 3 bylo zadání upraveno tak, aby nevypisovalo hotové příkazy, ale po vzoru Úlohy 1 naznačovalo parametry (filtr `/FI` s pamětí `MEMUSAGE` a operátorem `gt`, resp. formát výstupu `/FO` a přesměrování `>`).
      - Všechna předvyplněná ukázková textová pole (`placeholder="..."`) byla vyprázdněna (`placeholder=""`), žáci již nemají v polích nápovědy a musí odpovědi vypracovat sami.
    - **Zjednodušení Úlohy 6 (Inspekce certifikátu aplikace) – ponechání 3 klíčových polí:**
      - Z původních polí byly odstraněny zbytečné technické detaily a následně i pole 6.4 (stav podpisu a řetězec důvěry).
      - Ponechány 3 klíčové pilíře uspořádané do čistého 3sloupcového gridu:
        - **6.1 Prověřovaný program a cesta k souboru**
        - **6.2 Vystaveno pro (Subjekt / Vlastník podpisu)**
        - **6.3 Vystavitel certifikátu (Certifikační autorita CA)**
      - Synchronizovány exporty do schránky i do Wordu.
    - **Sjednocení terminologie:**
      - Záložka a dokument přejmenovány z „Praktická laboratoř (Protokol)“ / „Laboratorní protokol“ na jednotný název **„Praktický list“** v souladu se zbytkem kurikula.
    - **Přeuspořádání a didaktická návaznost Úloh 6 a 7 (Process Explorer):**
      - **Úloha 6 (Process Explorer – legitimní VLC):** Nástroj Sysinternals Process Explorer je představen hned v úvodu Úlohy 6 (aktivace *Verify Image Signatures* a *Check VirusTotal.com*). Žáci analyzují legitimní aplikaci VLC (`vlc.exe`), kde zaznamenávají cestu k souboru (6.1), ověřený podpis *Verified Signer* (6.2) a skóre na VirusTotal (6.3).
      - **Úloha 7 (Vlastní nepodepsaný program v Pythonu):** Z této úlohy bylo zcela odstraněno opakování VLC. Úloha se zaměřuje čistě na vytvoření vlastního programu `test_app.py`, kompilaci do `.exe` přes PyInstaller a zjištění stavu chybějícího podpisu `(V subjektu nebyl podpis)` (7.1) a stavu VirusTotal `Unknown` ➔ odeslání k analýze (7.2).
      - Synchronizovány exporty do schránky i do Wordu.

---

## 7. Generování a implementace Tematických plánů (OSS 1, OSS 2, OSS 3)

### Hlavní úpravy a novinky:
1. **Odstranění Didaktického rozboru z OSS 3:**
   - Ze subjektu `ops3` v `defaultSchool.ts` byla odstraněna vlastnost `analysis`. Stránka předmětu OSS 3 je nyní čistá a neobsahuje spodní výkladový rozbor.
2. **Nový centrální registr tematických plánů:**
   - Vytvořen soubor `registry/curriculum/thematicPlans.ts` s kompletní datovou strukturou pro všechny 3 ročníky:
     - **OSS 1 (1. Ročník, 66 h / 33 týdnů):** 10 tematických celků (Hardware, Boot, Souborové systémy, Procesy, Test 01 & GUI, Příkazový řádek & .bat skripty, Uživatelé & NTFS, Správa zařízení & Winget, Sítě v OS, Závěrečný projekt).
     - **OSS 2 (2. Ročník, 66 h / 33 týdnů):** 5 tematických bloků (Zálohování 8 h, Bezpečnost 1 & Forenzní analýza 22 h, Pokročilá správa & PowerShell 10 h, Síťové služby 12 h, Active Directory 14 h).
     - **OSS 3 (3. Ročník, 66 h / 33 týdnů):** 5 tematických bloků (Linux správa 16 h, Linux služby & Bash 16 h, Git 8 h, Kyberbezpečnost 12 h, Týmový projekt 10 h, rezerva 4 h).
   - Každé hlavní téma má pevně alokované hodiny, rozpad na teorii a praxi, vazbu na RVP kompetenci a podrobný seznam podtémat s odhadem hodin (2–4 h), typem výuky a konkrétní praktickou činností žáka.
3. **Decentní kompaktní tlačítko na rozcestníku předmětů:**
   - V komponentě `DynamicSubjectHub.tsx` byl původní velký banner nahrazen **decentním, kompaktním bílým tlačítkem** (ikona kalendáře, text „Tematický plán předmětu“, odznáček „66 h“ a šipka) umístěným čistě pod popisem předmětu a nad gridem kapitol.
4. **Jednoduchá přehledná tabulka (SimplePlanTable):**
   - Vytvořena odlehčená komponenta `SimplePlanTable.tsx` bez filtrů a rozbalovátek – čistá školní HTML tabulka (sloupce: Měsíc, Hlavní téma, Podtéma/Učivo, Hodin, Poznámka) s tiskovým tlačítkem a součtem 66 hodin.
5. **Samostatné a snadno editovatelné stránky v aplikaci:**
   - Každá stránka obsahuje přímo své pole dat `PLAN_OSS1`, `PLAN_OSS2` a `PLAN_OSS3` pro bleskovou ruční editaci v kódu:
     - `/specializovana/operacni-systemy-1/tematicky-plan`
     - `/specializovana/operacni-systemy-2/tematicky-plan`
     - `/specializovana/operacni-systemy-3/tematicky-plan`
6. **Tematický plán OSS 1 (Definitivní verze, přesně 66 h / 33 týdnů):**
   - Na základě didaktického rozvržení učitele a alokace hodin:
     - **Září (8 h):** Úvod do OS a HW pro OS (Instalace OS Win 11 2 h, Von Neumann 2 h, Úvod do OS 1 h, Evoluce 1 h, Architektura OS 1 h, Virtualizace 1 h).
     - **Říjen (10 h):** Souborový systém, disky a start systému (Architektura FS 1 h, Média 1 h, Dělení disku 2 h, FAT a fragmentace 2 h, Praktické úlohy 2 h, Start systému / Boot proces 2 h).
     - **Listopad – Prosinec (6 h):** Procesy a paměť (Úvod a vznik 2 h, Střídání procesů 1 h, Životní cyklus a stavy 1 h, Vlákna 1 h, Virtuální paměť a stránkování 1 h).
     - **Leden (4 h):** Grafické rozhraní Windows 11 – GUI (Architektura GUI a Explorer 1 h, Hierarchie disku C: 1 h, Práce se soubory a konfigurace 2 h). Uzavření 1. pololetí (28 h).
     - **Únor (6 h):** Příkazová řádka a dávkové soubory bez složité logiky (Orientace a navigace 2 h, Správa souborů a složek 2 h, Roury a filtry 2 h).
     - **Březen (8 h):** Správa uživatelů a oprávnění (Účty a autentizace 2 h, Zabezpečení a UAC 2 h, Skupiny a role 2 h, NTFS práva 2 h).
     - **Duben (4 h):** Správa software (Životní cyklus a instalátory 2 h, Aplikace a Winget 2 h).
     - **Květen (4 h):** Správa zařízení a Plánovač úloh (Správce zařízení a ovladače Ring 0 2 h, Plánovač úloh taskschd.msc pod SYSTEM 2 h).
     - **Květen (8 h):** Síťová konfigurace a lokální sítě – LAN (Adaptéry a ipconfig 2 h, Diagnostika ping/tracert 2 h, Profily sítě a Wi-Fi 2 h, Praktické úlohy 2 h).
     - **Červen (8 h):** Závěrečný projekt a hodnocení (Konfigurace stanice 2 h, Síť a automatizace 2 h, Ladění a testování 2 h, Obhajoba projektu a hodnocení 2 h). Celkem = 66 h.
7. **Harmonizace tematického plánu OSS 2 (Září–Červen, 66 h):**
   - Po ruční úpravě Září (2 h: Wargame - CTF jako opakování OS 1) a Září–Říjen (10 h: Zálohování a ochrana dat – typy záloh 1 h, copy/xcopy/robocopy 3 h, cloud Google Drive 2 h, Cobian Reflector 4 h) byl zbytek roku harmonizován na přesných 66 hodin:
     - **Listopad – Leden (18 h):** Bezpečnost 1 (Ochrana Windows 11 a forenzní analýza – 9 podtémat po 2 h: Malware typologie, Process Explorer & Authenticode, Windows Sandbox & Autoruns, Defender & EICAR, Firewall & netstat, BitLocker & TPM 2.0, UAC & winget, Phishing & MFA, Mini-CTF Incident Response). Přesně uzavírá 1. pololetí na 30 hodinách (2 + 10 + 18 h).
     - **Únor – Březen (10 h):** Pokročilá správa Windows a PowerShell (MMC & services.msc, syntaxe a roury objektů, skripty .ps1 a ExecutionPolicy, registr regedit, Event Viewer logy).
     - **Duben – Květen (12 h):** Síťové serverové služby (DHCP DORA/Scope, DNS zóny/A/PTR, SMB sdílení, RDP & SSH, web IIS HTTPS, SQL Server Express .bak).
     - **Květen – Červen (14 h):** Active Directory a centrální správa (AD DS řadič DC, organizační jednotky OU, doménoví uživatelé a skupiny, připojení klienta Win 11, GPO restrikce a mapování, integrující podnikový projekt). 2. pololetí = 36 hodin (10 + 12 + 14 h). Celkem ročník = 66 h.
8. **Přesun kapitoly Start systému (Boot) do Souborového systému a disků:**
   - V souladu s didaktickou návazností (diskové oddíly MBR/GPT ➔ zavaděč a předání řízení kernelu) a tematickým plánem pro říjen byla kapitola `Start systému (Boot)` odebrána ze samostatných kapitol na hlavní stránce OSS 1 a zařazena jako závěrečná podkapitola **FS6** do rozcestníku `Souborový systém a disky` (`/specializovana/operacni-systemy-1/souborove-systemy/boot`).
   - Původní routa `/specializovana/operacni-systemy-1/boot` byla ponechána pro zpětnou kompatibilitu se správnou navigací zpět do souborového systému. Zaktualizovány záznamy v `defaultSchool.ts`, `config/curriculum.ts` i `registry/lessons.ts`.
9. **Implementace Školního vzdělávacího programu (ŠVP) pro InspIS (OSS 1, OSS 2, OSS 3):**
   - Vytvořen oficiální kurikulární datový registr `registry/curriculum/svpData.ts` a souhrnný dokument `doc/curriculum/SVP_INSPIS.md` v přesné 3sloupcové struktuře InspIS ŠVP podle vzoru Horažďovice (*Výsledky vzdělávání Žák:* × *Rozpis učiva s kódy PT* × *Hodinová dotace*).
   - Z obsahu byla důsledně vyřazena příliš teoretická či vysokoškolská témata (plánovací algoritmy CPU Round Robin a FIFO, paměťové alokátory Best/Worst Fit, složitá logika a větvení v `.bat` skriptech, složité podnikové topologie doménových lesů).
   - Vypracována společná část ŠVP pro InspIS: pravidla hodnocení žáků, klíčové kompetence (k učení, komunikativní, k řešení problémů, digitální, pracovní) a průřezová témata (`PT - ČDS`, `PT - ČSP`, `PT - ODS`).
   - Komponenta `SimplePlanTable.tsx` byla rozšířena o čistý dvouzáložkový přepínač (*Měsíční plán výuky 66 h* vs. *ŠVP pro InspIS 66 h*) a specializovanou komponentu `SvpInspisTable.tsx` s rozbalovací společnou charakteristikou, okamžitým kopírováním do schránky pro InspIS a tiskem. Nasazeno na OSS 1, OSS 2 i OSS 3.
10. **Synchronizace kurikulární databáze a trvalé uchování ŠVP SŠ Horažďovice:**
    - Profily `doc/curriculum/OSS1.md` i `doc/curriculum/OSS2.md` byly aktualizovány a sjednoceny na přesnou 66hodinovou roční dotaci s novými tematickými bloky.
    - Vytvořen dedikovaný trvalý referenční dokument `doc/curriculum/HORAZDOVICE_SVP_OS.md` obsahující kompletní doslovné znění ŠVP předmětu Operační systémy ze Střední školy Horažďovice (ŠVP Vývoj aplikací a her, 126 h pro ročníky 1, 3 a 4), detailní srovnávací analýzu s naším IntLabem (198 h) a didaktické postřehy pro další rozvoj oboru.
11. **Univerzalizace ŠVP OSS 1 a odstranění přílišných technologických specifikací:**
    - V oficiálních kurikulárních podkladech (`registry/curriculum/svpData.ts`, `doc/curriculum/OSS1.md`, `doc/curriculum/SVP_INSPIS.md` a na stránce tematického plánu) byly vyčištěny příliš konkrétní, implementační a marketingové pojmy:
      - Odstraněny konkrétní verze OS (např. *Windows 11* v názvu témat a učivu nahrazeno *klientským operačním systémem*).
      - Odstraněny interní názvy konzolí a spustitelných nástrojů (`lusrmgr.msc`, `devmgmt.msc`, `taskschd.msc`, `.cpl`, `.inf`, `net user`, `net localgroup`, `icacls`, `Win+L`, `WHQL`, `DWM`, `explorer.exe`).
      - Nahrazeny konkrétní CLI přepínače a výčty příkazů (`@echo off`, `REM`, `pause`, `set /p`, `%1`, `/qn`, `/silent`, `dir`, `cd`, `mkdir`, `rmdir`, `copy`, `move`, `del`, `ipconfig`, `netsh wlan`) obecnými formulacemi pokrývajícími principy (tvorba dávkových skriptů, přesměrování standardních proudů, tichá instalace, konfigurace síťového adaptéru).
      - Nahrazeny proprietární pojmy a marketingové názvy (`Snap Layouts`, `odkládací soubor pagefile.sys` nahrazen obecným `swap / odkládací prostor`, `Winget` zobecněn na moderního *správce balíčků*).
      - Zjednodušeno téma virtuální paměti (odstraněna jednotka MMU, fyzické rámce a Page Fault – ponechán čistý koncept: *„princip virtuální paměti, izolace paměti aplikací, odkládací prostor / swap“*).
    - Výsledkem je dlouhodobě stabilní, vůči kontrolám ČŠI i inovacím technologií odolné ŠVP, přičemž veškerá detailní praktická výuka v IntLabu zůstává plnohodnotně zachována.
12. **Zobecnění a harmonizace ŠVP pro OSS 2 a OSS 3 (66 h + 66 h):**
    - Na základě srovnání se SŠ Horažďovice a odstranění předimenzovaného učiva byla provedena zásadní strukturální a kurikulární úprava 2. a 3. ročníku:
      - **OSS 2 (2. Ročník SŠ – 66 hodin):**
        - Plně ukotveno na **Windows 11 Pro** (zrušena virtuální instalace plného Windows Serveru, doménového lesa AD DS, SQL Serveru a IIS v 2. ročníku, což zbytečně přetěžovalo školní PC i žáky a duplikovalo linuxové služby).
        - Přerozděleno do **4 ucelených bloků**:
          1. *Správa podnikových dat a zálohování* (10 h – vč. zahajovacího diagnostického Wargame v září; strategie 3-2-1, robocopy, cloud vs. neměnná záloha, ochrana záložních archivů šifrováním a heslem)
          2. *Bezpečnost koncových zařízení, audit a forenzní analýza* (20 h – typologie malwaru, forenzní audit procesů, registr a autorun persistence, žurnál událostí, sandbox a antivirus, firewall, diskové šifrování s TPM, aktualizace a 0-day, phishing a MFA, Mini-CTF Incident Response)
          3. *Systémové služby a administrační skriptování (PowerShell)* (18 h – posíleno o 2 h z opakování; životní cyklus služeb, MMC snap-iny, syntaxe cmdletů, roury objektů, .ps1 skripty a ExecutionPolicy, pokročilá automatizace registru a ACL, generování inspekčních CSV/HTML reportů)
          4. *Síťové sdílení prostředků, vzdálená správa a centrální správa v doméně* (18 h – sdílení složek SMB a kombinovaná práva NTFS, vzdálená plocha RDP, koncept podnikové domény a DNS z pohledu stanice, připojení klienta do domény a profily, uplatnění politik GPO na stanici, závěrečný integrující projekt administrace stanice)
      - **OSS 3 (3. Ročník SŠ – 66 hodin):**
        - Serverové a síťové role soustředěny čistě na platformu **Linux** (žádné duplicity).
        - Přerozděleno do **5 ucelených bloků**:
          1. *Linux: Architektura, instalace a základní správa systému* (16 h – headless server, FHS, POSIX práva UGO a sudo, proudy a roury, disky a fstab, procesy a systemd, repozitáře APT)
          2. *Linux: Sítě, serverové služby a automatizace v shellu* (16 h – síťová rozhraní a UFW firewall, SSH s asymetrickými klíči, webový server HTTPS, sdílení dat Samba pro stanice Windows, skriptování v shellu, komprese a periodické úlohy v plánovači cron)
          3. *Kybernetická bezpečnost, síťový audit a obrana* (12 h – právo v IT, NIS 2 a Kill Chain, audit portů a zranitelností CVE/CVSS, analýza provozu ve Wiresharku, hashování a odolnost hesel, reakce na incident CTF)
          4. *Verzovací systémy, týmová kooperace a infrastrukturní projekt* (18 h – verzování v Gitu 6 h, nástroje pro agilní plánování úkolů Kanban a týmovou komunikaci 2 h, realizace smíšené firemní infrastruktury Linux + Windows 8 h, křížový audit a obhajoba 2 h)
          5. *Závěrečná reflexe tříletého kurikula a rezerva* (4 h – syntéza tříleté výuky, maturitní úlohy a rezerva)
      - **Zobecnění textů a odstranění brandových závislostí:**
        - Stejně jako v OSS 1 byly v oficiálních textech pro ČŠI a InspIS odstraněny konkrétní proprietární názvy nástrojů (Cobian, BitLocker, Process Explorer, EICAR, atd.) a nahrazeny stabilními oborovými pojmy (specializovaný software běžící jako služba, diskové šifrování s hardwarovým modulem, inspekční nástroje procesů, standardizované testovací vzorky).
        - Vše synchronizováno napříč `registry/curriculum/svpData.ts`, `doc/curriculum/SVP_INSPIS.md`, `doc/curriculum/OSS2.md`, `doc/curriculum/OSS3.md` a v tematických plánech `app/specializovana/operacni-systemy-2/tematicky-plan/page.tsx` a `app/specializovana/operacni-systemy-3/tematicky-plan/page.tsx`.
13. **Odstranění legacy technologií MBR a BIOS z kurikula OSS 1:**
    - V souladu s moderními technologickými požadavky klientských systémů (Windows 11 nativně vyžaduje Secure Boot, firmware UEFI a diskovou tabulku GPT) byly z oficiálních kurikulárních dokumentů pro InspIS (`registry/curriculum/svpData.ts`, `doc/curriculum/SVP_INSPIS.md`), tematických plánů OSS 1 (`app/.../operacni-systemy-1/tematicky-plan/page.tsx`, `thematicPlans.ts`), profilu předmětu `doc/curriculum/OSS1.md`, konfigurace školy `defaultSchool.ts` i centrálního registru lekcí `registry/lessons.ts` zcela odstraněny zmínky o zastaralém standardu **MBR** a **legacy BIOSu**.
    - Výuka se soustředí přímo na současný průmyslový standard **tabulky oddílů GPT** (s redundancí, GUID identifikátory a podporou disků nad 2 TB) a **firmware UEFI** (včetně bezpečného startu Secure Boot a EFI systémového oddílu ESP).
14. **Doplnění 10. bloku – Závěrečný integrující projekt klientské stanice (8 h) do OSS 1:**
    - Na základě srovnávací analýzy ŠVP a webu byl vytvořen chybějící 10. blok předmětu Operační systémy 1 pro měsíc červen (8 h).
    - V `registry/curriculum/outlines/oss1Outlines.ts` byla definována skupina `OSS1_PROJECT` (`os-project`) se 4 podkapitolami (PRJ1 Komplexní instalace stanice, PRJ2 Síťové připojení a údržbový skript, PRJ3 Křížové testování a diagnostika, PRJ4 Technická dokumentace a obhajoba).
    - Vytvořena hlavní stránka rozcestníku `app/.../operacni-systemy-1/projekt/page.tsx` a 4 odpovídající podstránky.
    - Karta byla zařazena do kurikula školy v `defaultSchool.ts` a lekce se automaticky propisují do centrálního registru `registry/lessons.ts`.
    - Tím má 1. ročník OSS 1 kompletní 100% zrcadlové pokrytí všech 10 bloků ŠVP a 66 hodin výuky na webu.
15. **Harmonizace webového rozcestníku a témat OSS 2 s 4 schválenými bloky ŠVP (66 h):**
    - **Zachování kapitol:** Kapitoly *Zálohování* (`zalohovani/*`, B1–B5) a *Bezpečnost* (`bezpecnost/*`, BZ1–BZ9) byly ponechány beze změny v plném rozsahu.
    - **Odstranění nepoužitých kapitol:** Smazány zastaralé serverové kapitoly:
      - `app/specializovana/operacni-systemy-2/sluzby/iis/` (webový server IIS – přesunuto na Linux v OSS 3).
      - `app/specializovana/operacni-systemy-2/sluzby/sql/` (databázový server MS SQL Server – přesunuto na Linux v OSS 3).
      - `app/specializovana/operacni-systemy-2/active-directory/dns-a-radic/` (instalace/povýšení Windows Serveru na řadič domény DC).
    - **Sjednocení rozcestníku předmětu na 4 karty:** Předmět OSS 2 má na webu (`defaultSchool.ts`) přesně 4 karty odpovídající 4 blokům ŠVP InspIS:
      1. *Zálohování dat* (10 h, `/zalohovani`)
      2. *Bezpečnost 1* (20 h, `/bezpecnost`)
      3. *Systémové služby a skriptování v PowerShellu* (18 h, `/pokrocila-konfigurace` – MMC 4 h, PowerShell základy a roury 4 h, skripty .ps1 a ExecutionPolicy 4 h, registr 3 h, Prohlížeč událostí a audit 3 h)
      4. *Síťové sdílení a centrální správa v doméně* (18 h, `/active-directory` – SMB sdílení složek a efektivní práva 4 h, vzdálená správa RDP 2 h, koncept podnikové domény 2 h, klientská stanice v doméně a profily 4 h, skupinové politiky GPO 4 h, závěrečný integrující projekt administrace stanice 2 h)
    - **Synchronizace tematického plánu:** V `registry/curriculum/thematicPlans.ts` i `app/specializovana/operacni-systemy-2/tematicky-plan/page.tsx` jsou rozepsány přesně tyto 4 bloky v součtu 66 hodin.
    - Všechny statické stránky (297 rout) se úspěšně překládají v produkčním buildu.

16. **Integrace Registru a Žurnálu událostí do Bloku 2 (Bezpečnost) a vyčištění PowerShellu (OSS 2):**
    - **Začlenění do Bezpečnosti:** V souladu s didaktikou a oficiálním ŠVP InspIS byla témata *Systémový registr a persistence škodlivého kódu* (BZ3) a *Systémový žurnál událostí a bezpečnostní audit* (BZ4) začleněna přímo do Bloku 2: Bezpečnost koncových zařízení, audit a forenzní analýza (`/bezpecnost/`).
    - **10 karet Bloku 2 (20 h):** Blok 2 na webu i v tematickém plánu nyní 1:1 mapuje 10 podtémat (10 × 2 h = 20 h):
      - BZ1: *Typologie malwaru a principy nákazy* (`/bezpecnost/malware`) – 2 h
      - BZ2: *Forenzní analýza procesů a certifikáty Authenticode* (`/bezpecnost/procesy-a-certifikaty`) – 2 h
      - BZ3: *Systémový registr a persistence škodlivého kódu* (`/bezpecnost/registr`) – 2 h
      - BZ4: *Systémový žurnál událostí a bezpečnostní audit* (`/bezpecnost/udalosti`) – 2 h
      - BZ5: *Izolované testovací prostředí (Sandbox) a antivirus* (`/bezpecnost/izolace`) – 2 h
      - BZ6: *Paketový firewall na koncovém zařízení* (`/bezpecnost/firewall`) – 2 h
      - BZ7: *Diskové šifrování BitLocker a TPM čip* (`/bezpecnost/sifrovani`) – 2 h
      - BZ8: *Správa systémových aktualizací a zranitelnosti (0-day)* (`/bezpecnost/ucty`) – 2 h
      - BZ9: *Sociální inženýrství, phishing a ochrana identity* (`/bezpecnost/sit-hesla`) – 2 h
      - BZ10: *Vyšetřování bezpečnostního incidentu (Mini-CTF)* (`/bezpecnost/ctf`) – 2 h
    - **5 karet Bloku 3 (18 h):** Blok 3 (`/pokrocila-konfigurace/`) byl uvolněn od klikání v GUI a soustředí se čistě na služby Windows, konzoli MMC a PowerShell:
      - PK1: *Systémové služby Windows na pozadí a jejich životní cyklus* (`/pokrocila-konfigurace/sluzby`) – 4 h
      - PK2: *Konzole správce (MMC) a centrální správa* (`/pokrocila-konfigurace/mmc`) – 4 h
      - PK3: *PowerShell: Objektový shell, syntaxe cmdletů a roury* (`/pokrocila-konfigurace/powershell`) – 4 h
      - PK4: *Administrační skriptování v PowerShellu (.ps1)* (`/pokrocila-konfigurace/powershell-sprava`) – 4 h
      - PK5: *Automatizovaný sběr dat a generování stavových reportů* (`/pokrocila-konfigurace/reporty`) – 2 h
    - **Odstranění osiřelých rout:** Z `app/.../operacni-systemy-2/` byly smazány osiřelé adresáře `bezpecnost/defender`, `pokrocila-konfigurace/registry`, `pokrocila-konfigurace/udalosti`, `pokrocila-konfigurace/ntfs`, `pokrocila-konfigurace/zasady`, `active-directory/sdileni-a-prava` a `active-directory/uzivatele-skupiny`.
    - **Synchronizace plánů:** Sjednoceno v `thematicPlans.ts`, `PLAN_OSS2` v `app/.../tematicky-plan/page.tsx`, `oss2Outlines.ts` a `defaultSchool.ts`.

17. **Harmonizace kurikula a struktury stránek pro Operační systémy 3 (OSS 3):**
    - **Sjednocení 5 kapitol na webu s ŠVP InspIS a Tematickým plánem (66 h):**
      - **Kapitola 1: Linux: Instalace a správa** (`/linux`, 16 h) – 8 podtémat po 2 h: `instalace` (LX1), `terminal` (LX2), `prava` (LX3), `text-a-roury` (LX4), `disky` (LX5 – oddíly, ext4 a `/etc/fstab`), `procesy` (LX6), `balicky` (LX7), `sluzby-a-logy` (LX8).
      - **Kapitola 2: Linux: Sítě, služby a Bash** (`/sluzby`, 16 h) – 8 podtémat po 2 h: `sit-a-firewall` (LX9), `ssh` (LX10), `apache` (LX11), `https` (LX12 – TLS certifikáty a Certbot), `samba` (LX13), `bash-zaklady` (LX14), `bash-skripty` (LX15), `cron` (LX16 – přesunut z bloku 1).
      - **Kapitola 3: Git a verzování kódu** (`/git`, 8 h) – 4 podtémata po 2 h: `principy` (GT1), `zakladni-cyklus` (GT2), `vetve` (GT3), `github` (GT4).
      - **Kapitola 4: Kybernetická bezpečnost** (`/kyberbezpecnost`, 12 h) – 6 podtémat po 2 h: `pravo-a-utok` (KB1), `osint-nmap` (KB2), `wireshark` (KB3), `hashe-a-soleni` (KB4 – ukládání hesel a sůl), `slovnikove-utoky` (KB5 – slovníkové útoky a RockYou), `incident-ctf` (KB6).
      - **Kapitola 5: Týmový projekt a agilní řízení** (`/tymova-spoluprace`, 10 h) – 3 podtémata: `kanban` (TM1, 2 h), `projekt` (TM2, 6 h), `obhajoba` (TM3, 2 h).
    - **Odstranění osiřelých a duplicitních složek:** Z adresářů OSS 3 byly smazány zastaralé složky `linux/sit-a-ssh`, `linux/uvod`, `linux/procesy-a-sluzby`, `linux/logy-a-cron`, `sluzby/bash-automatizace`, `sluzby/proverka`, `sluzby/sit-a-ssh`, `kyberbezpecnost/ad-utoky`, `kyberbezpecnost/ctf`, `kyberbezpecnost/utocnik-a-pravo`, `kyberbezpecnost/web`, `kyberbezpecnost/zranitelnosti`, `tymova-spoluprace/harmonogram` a `tymova-spoluprace/komunikace`.
    - **Synchronizace centrálního registru:** V `thematicPlans.ts` byly bloky pro `ops3` sjednoceny na 5 bloků a opraveny veškeré routy tak, aby ukazovaly na platné funkční URL.

18. **Audit a vyčištění znalostní databáze pro OSS 2 a OSS 3 (Zákaz starých serverových údajů):**
    - Proveden důkladný audit všech znalostních dokumentů (`doc/curriculum/HORAZDOVICE_SVP_OS.md`, `doc/plan.md`) a odstraněny veškeré zastaralé zmínky o rolích Windows Serveru (instalace DC, povýšení domény, IIS, MS SQL, vzdálený PowerShell Remoting, RSAT a teoretické AGDLP/LSDOU).
    - Tyto dokumenty byly synchronizovány s reálným stavem aplikace: OSS 2 je striktně koncipován jako pokročilá administrace klientských stanic Windows 11 Pro, endpoint bezpečnost a uplatňování doménových politik (GPO na klientovi).
    - Znalostní báze je nyní 100% konsistentní napříč všemi soubory.

19. **Korekce časového harmonogramu měsíců v Tematickém plánu OSS 2:**
    - Opraveny měsíční intervaly u všech 4 bloků OSS 2, aby přesně odpovídaly týdenním dotacím (2 h týdně, 33 týdnů) a kalendářnímu roku:
      - Blok 1 (10 h, 1.–5. týden): **Září – Říjen**
      - Blok 2 (20 h, 6.–15. týden): **Říjen – Leden** (opraveno z chybného *Listopad – Leden*, kde scházel říjen)
      - Blok 3 (18 h, 16.–24. týden): **Únor – Duben** (opraveno z chybného *Únor – Březen*, 18 h zasahuje do dubna)
      - Blok 4 (18 h, 25.–33. týden): **Duben – Červen**
    - Odstraněno duplicitní číslování z názvů témat v `PLAN_OSS2` (komponenta `SimplePlanTable` již automaticky generuje index bloku).
    - Změny sjednoceny v `app/.../operacni-systemy-2/tematicky-plan/page.tsx`, `thematicPlans.ts`, `PLAN_OSS2.md` i `doc/plan.md`.

20. **Vytvoření a rozšíření kapitoly Informační systémy a role uživatelů pro 7. třídu ZŠ (Informatika 7):**
    - **Zařazení:** Předmět *Informatika 7* (`inf-7`), routa `/informatika/informacni-systemy`.
    - **Registrace:** Zaregistrováno v `registry/curriculum/schools/defaultSchool.ts` (7. ročník, tag `#is`, ikona `Database`) a `registry/lessons.ts` (kategorie `informacni-systemy`).
    - **Didaktická stavba teorie (Záložka Teorie):** Sestavena didakticky pro sedmáky dle metodiky:
      - Co je informační systém a jeho 4 pilíře (Hardware, Software, Data/Databáze, Lidé/Uživatelé).
      - Kdo je uživatel a jak ho systém rozezná (osobní smartphone vs. sdílený počítač v učebně, uživatelský účet, profil, autentizace).
      - Proč se vyžaduje uživatelský účet – model školní jídelny (*LunchSys*) s čipem, proces ověření objednávky a zásada minimalizace osobních údajů.
      - Uživatelské role a přístupová práva: podrobná porovnávací tabulka 4 rolí (Žák, Vyučující, Zákonný zástupce, Administrátor).
      - Rozšíření: Státní registr obyvatel a důvody pro nejvyšší stupeň zabezpečení.
      - Interaktivní minikvíz se 4 otázkami pro rychlé ověření znalostí přímo v hodině.
    - **Kompletní didaktický a typografický redesign pro 7. třídu ZŠ (Varianta 3):**
      - Na základě reálného ověření z výuky v 7. třídě byl proveden rozsáhlý redesign zaměřený na odstranění kognitivního přetížení a radikální zvýšení čitelnosti na školních monitorech i projekčním plátně:
        1. **Plošné zvýšení typografie a kontrastu (ZŠ Standard):**
           - Kompletní eliminace drobných písem `text-[10px]`, `text-[11px]` a nevýrazné šedé barvy.
           - Základní texty zvětšeny na `text-base` (16px) a `text-lg` (18px) se sytě kontrastním písmem `text-slate-900`.
           - Tlačítka, přepínače a ovládací prvky dostaly velkorysé paddingy (`py-3 px-5`) a výrazné ikony.
        2. **Interaktivní kroková prezentace teorie (`InformationSystemsTheoryTab.tsx`):**
           - Místo jedné dlouhé nepřehledné skrolovací stránky převedena teorie do 5 přehledných velkých vizuálních karet (1. Co je IS, 2. Jak funguje cyklus, 3. 4 pilíře, 4. Účet a profil, 5. Role a práva).
           - Přidána horní krokovací lišta 1..5 a spodní navigační tlačítka „Předchozí“ a „Další téma“ s možností přepnutí na celkový přehled.
        3. **Zpřehlednění a zvětšení simulátoru žákovské knížky:**
           - V `GradebookTasksPanel.tsx` zvětšeny texty zadání cílů a otázek na `text-lg font-black`, vstupy pro odpovědi a ověřovací tlačítka mají výšku 48px+.
           - V `GradeTable.tsx` i `EditableGradeTable.tsx` zvětšeny známkové dlaždice na `w-10 h-10` s velkými číslicemi, názvy předmětů a průměry jsou tučně a vysoce kontrastní.
           - V `ParentView.tsx` a `TeacherView.tsx` zvětšen přepínač dětí a žáků do podoby velkých reprezentativních tlačítek s třídou a ikonami.
        4. **Vzdušné 2sloupcové rozložení Karty strávníka (`LunchSysSelectionStep.tsx`, `LunchSysFlipCard.tsx`):**
           - Zrušena stísněná 3sloupcová mřížka ve prospěch prostorných 2 sloupců (`grid-cols-1 sm:grid-cols-2`).
           - Zvětšeny rozměry kartiček (`h-48 sm:h-52`), písma nadpisů a zadní vysvětlující texty pro snadné čtení.
        5. **Vyčištění a zvětšení zadání projektových úloh:**
           - Zvětšena písma v zadání `LibraryLoansTableTab.tsx` a `SmartLightingProjectTab.tsx`.
    - **Sjednocení praktických úloh do hlavní záložky „Aktivity“:**
      - Kvůli vysokému počtu položek v hlavní navigační liště byla kapitola zpřehledněna do 3 hlavních záložek:
        1. **Řízená diskuze** (`diskuze`)
        2. **Přehled teorie** (`teorie`)
        3. **Aktivity** (`aktivity`) – samostatný modul `InformationSystemsActivitiesTab.tsx`, který obsahuje přehledný číselný přepínač pro 5 praktických úloh:
           - 1. *Karta strávníka* (3kroková badatelská aktivita)
           - 2. *Diagram knihovny* (interaktivní editor vazeb)
           - 3. *Tabulka výpůjček* (návrh databázových sloupců)
           - 4. *Výzva: Chytré osvětlení* (týmový projekt)
           - 5. *Žákovská knížka* (simulátor rolí a misí)
      - Propojení z řízené diskuze („Vyzkoušet v simulátoru“) automaticky přepne na záložku `Aktivity` a aktivuje přímo *Žákovskou knížku*.
    - **Zjednodušení názvů navigačních tlačítek a záložek:**
      - V souladu s požadavkem na čistý a obecný jazyk byly z tlačítek a záložek odstraněny názvy konkrétních systémů:
        - Záložka `Karta strávníka (LunchSys)` zkrácena na čisté **`Karta strávníka`**.
        - Záložka `Žákovská knížka (Bakaláři)` zkrácena na čisté **`Žákovská knížka`**.
        - Tlačítko přechodu v řízené diskuzi upraveno na **`Vyzkoušet v simulátoru`**.
    - **Záložka Karta strávníka (Školní jídelna a čip):**
      - Třístupňová didaktická aktivita zařazená před diagram knihovny:
        - **Krok 1 (Brainstorming):** Životní situace (pípnutí čipem u výdeje oběda), centrální otázka k zamyšlení bez nápověd a vizuální prázdná karta `[ LUNCHSYS: KARTA UŽIVATELE ]` pro samostatnou úvahu.
        - **Krok 2 (Sestavení karty):** Výběr z 11 kartiček do karty strávníka, žáci čekají na pokyn učitele a až poté kliknou na tlačítko „Vyhodnotit výběr“ (žádný pokus-omyl v průběhu).
        - **Krok 3 (Reflexe a 3D flip kartičky):** Oranžové označení zbytečných údajů (chytáků porušujících ochranu soukromí), plynulé 3D otočení kartičky po kliknutí s podrobným vysvětlením PROČ ANO / PROČ NE (minimalizace údajů, ochrana soukromí / GDPR), tlačítko „Vrátit zpět“ pro vyčištění karty (bez automatického nápovědného spoileru). Ocenění po sestavení optimální karty.
      - **Modulární architektura:** V podsložce `components/informatika/informacni-systemy/lunchsys/` (`LunchSysTypes.ts`, `lunchSysData.ts`, `LunchSysFlipCard.tsx`, `LunchSysBrainstormStep.tsx`, `LunchSysSelectionStep.tsx`, `LunchSysChapterTab.tsx`).
    - **Záložka Projektové zadání (Chytré osvětlení):**
      - Týmová vývojářská úloha pro trojice na papír (návrh technických prvků a pravidel chování chytrého pouličního osvětlení).
    - **Záložka Návrh databáze knihovny:**
      - Čisté zadání na papír / do sešitu bez spoilerů (odebrána dřívější „Banka nabízených sloupců“ s předpřipravenými tlačítky, žáci pracují zcela samostatně).
      - Maximálně čisté zadání na papír bez nápověd a spoilerů (odebrány veškeré dřívější návodné bloky). Náčrt tabulky pro překreslení do sešitu zobrazuje pouze 3 sloupce a tečky `...` naznačující další libovolné sloupce bez prozrazení jejich přesného počtu.
    - **Simulátor žákovské knížky Bakaláři (Záložka Žákovská knížka):**
      - **Autentizace heslem:** Všechny uživatelské účty (žáci, rodiče, učitelé, administrátor) mají nastavena realistická uživatelská jména a hesla. Přihlášení vyžaduje zadání hesla přes modální okno `BakalariPasswordModal`.
      - **Dvourežimový provoz:** Přepínač mezi režimem *Volná práce* (volné zkoumání systému) a *Mise a úkoly* (5 didakticky gradovaných misí pokrývajících role v systému a relace databáze).
      - **Aktivní badatelské mise:**
        1. *Role: Žák* – vyhledat hodnotu Janova nejhoršího průměru (`2` / `2.00`).
        2. *Role: Rodič* – zjistit celkový počet jedniček u dětí paní Krásné (`3`; žák musí sám v systému objevit a zkontrolovat obě své děti).
        3. *Role: Vyučující* – v roli učitele Mgr. Vomáčky zjistit žáka 7.A s nejlepším celkovým průměrem (`Lucie Černá`).
        4. *Role: Administrátor (Zjištění dat)* – zjistit celkový počet evidovaných rodičovských účtů (`3`).
        5. *Role: Administrátor (Akční úkol bez textové odpovědi)* – v sekci Správa uživatelů vytvořit nového zákonného zástupce Petra Svobodu a přiřadit mu dvě děti: Jana Nováka a Adama Svobodu. Systém automaticky detekuje splnění v databázi.
      - **Vyčištění formulářů:** Ze všech vstupních polí pro odpovědi byly odebrány veškeré placeholder texty a nápovědy.
      - **Hesla uživatelů:** Nastavena 8místná hesla s kombinací písmen a číslic (`sova8314`, `luna6429`, `kolo7291`, `most5832`, `javor631`, `perla482`, `cesta915`, `skola394`, `sprav842`).
      - **Rozšíření Správy uživatelů (`UserManagementPanel.tsx`):**
        - Přidáno tlačítko „Upravit děti“ u každého rodiče umožňující kdykoliv dynamicky přiřadit či odebrat žáky v databázi (včetně žáků vytvořených až po založení rodiče).
        - Přidán volitelný výběr rodiče při zakládání nového žáka.
        - Automatické generování přihlašovacích loginů a hesel pro nově vytvořené žáky a rodiče.
    - **Architektura:** Striktně dodrženo Pravidlo 13 (žádný monolit), plně modulární dekompozice v `components/informatika/informacni-systemy/` a podsložce `gradebook/` (`GradebookTasksTypes.ts`, `GradebookTasksData.ts`, `GradebookTasksPanel.tsx`, `BakalariPasswordModal.tsx`, `GradebookSimulator.tsx`).
    - **Záložka Test (tiskový krátký test s učitelským PINem `OS2026`):**
      - Přidána 4. záložka `Test` do `InformationSystemsChapter.tsx` (modulární podsložka `test/`: `isTestData.ts`, `IsTestSheetCard.tsx`, `isTestWordExport.ts`, `InformationSystemsTestTab.tsx`).
      - Celý test je uzamčen SHA-256 učitelským PINem `OS2026` (case-insensitive, tj. i `os2026`; žáci PIN nemají).
      - Obsahuje 4 otevřené otázky (celkem 13 bodů: definice IS, 3 příklady IS, proč IS potřebuje uživatelský účet, min. 3 role v IS knihovny a jejich práva), přepínač opakování **`Na A4: 1× / 2× / 3×`** s přerušovanou čárou `✂ odstřihnout`, čistý tisk A4, export do Wordu (`.doc`) a přepínač vzorového řešení s klasifikační stupnicí.

21. **Vytvoření hodnocené práce (testu) Výpočet kapacity záloh pro OSS 2 (Blok 1):**
    - **Komponenta:** `BackupCapacityTestWorksheet.tsx` (`components/specializovana/operacni-systemy-2/zalohovani/BackupCapacityTestWorksheet.tsx`) postavená na šabloně `TestWorksheetShell`.
    - **Routa:** `/specializovana/operacni-systemy-2/zalohovani/test`.
    - **Přístupové PINy:** Studentský PIN `ZAK2026`, Učitelský PIN `OS2026`.
    - **Obsah zadání (A4 tiskový formát s řešením):**
      - Závazná pravidla a předpoklady (denní večerní zálohování, pondělní plná záloha, souborová úroveň, nepřepisování archivů).
      - Úloha 1: Pouze vznik nových souborů (tabulka výpočtu denních velikostí pro plnou, inkrementální a diferenciální zálohu + celkový objem na disku).
      - Úloha 2: Vznik nových souborů a úprava stávajících (úprava velikosti databáze, nový PDF report, čtvrtek beze změn s nulovým přírůstkem pro inkrementální zálohu).
      - V učitelském režimu kompletní vzorové hodnoty zvýrazněné červeně s podrobným vysvětlením logiky výpočtu.
22. **Přepnutí kontextu na předmět Programování a vývoj her 1 (PVH 1 / PRG 1):**
    - Kontext aktivního vývoje byl přepnut na 1. ročník oboru IT – **Programování a vývoj her 1 (PVH 1 / PRG 1)**.
    - Aktivní plánovací tabule [`doc/plan.md`](./plan.md) byla synchronizována s dedikovaným plánem [`doc/plans/PLAN_PRG1.md`](./plans/PLAN_PRG1.md) a kurikulárním profilem [`doc/curriculum/PRG1.md`](./curriculum/PRG1.md).
    - Zkontrolován stav témat: 5 modulů ve Scratchi (Sekvence, Proměnné, Cykly, Podprogramy, Podmínky se 14 úlohami vč. Bankomatu a Validátoru) a syntetický projekt 3D Raycaster Engine (Wolfenstein 3D).

23. **Vytvoření kapitoly Seznamy (Lekce 6) v předmětu PVH 1 (Scratch):**
    - **Komponenta:** `ScratchListsChapter.tsx` (`components/specializovana/programovani/scratch/ScratchListsChapter.tsx`).
    - **Routa & Navigace:** Zařazeno v rozcestníku Scratche (`/specializovana/programovani/scratch`) na 6. pozici za Podmínky (tag `#scr6`, ikona `ListOrdered`, `onSelectChapter(6)`). Přidána podpora přímého otevření přes query parametr `?lekce=6`.
    - **UI & Layout:** Striktní dodržení Pravidla 6 (`FsChapterShell`, `accentColor="border-amber-500"`, metodický přepínač s PINem `1234` / `OS2026`, úkoly v kontejneru `flex flex-col gap-8`).
    - **Teorie a didaktická struktura:**
      - Rozdíl mezi proměnnou (jedna krabička) a seznamem/polem (pořadač s indexovanými přihrádkami 1..N).
      - Přehled bloků: akční příkazy (`přidej`, `smaž`, `smaž všechno`, `vlož na pozici`), reportéry (`položka`, `délka`, `pozice`) a predikát `obsahuje?`.
    - **8 gradovaných úloh:**
      - Úkol 1: Nákupní seznam a inicializace (`NakupniSeznam.sb3`) – význam `smaž všechno z [nákup]` před startem.
      - Úkol 2: Interaktivní sběr položek do batohu (`BatohHrace.sb3`) – propojení `zeptej se` s ukládáním do seznamu v cyklu.
      - Úkol 3: Použití předmětu a posouvání indexů (`InventarLektvaru.sb3`) – mazání položky 1 a automatický posun prvků.
      - Úkol 4: VIP Vstupní brána (`VipBrana.sb3`) – test přítomnosti položky v seznamu přes `obsahuje?` a větvení `když - tak - jinak`.
      - Úkol 5: Procházení seznamu cyklem s indexem `i` (`CtenarSeznamu.sb3`) – fundamentální vzor traverzování pole.
      - Úkol 6: Zábavná věštírna (`Vestirna.sb3`) – dynamická náhoda `od 1 do délka [seznam]`.
      - Úkol 7: Vrcholový herní projekt – Žebříček TOP 3 nejvyšších skóre (`TopSkore.sb3`) – vkládání na pozici a ořezávání seznamu.
      - **Úkol 8: Seznamy vlastními bloky (`SeznamyLehkePriklady2.sb3`):** Modulární úloha propojující seznamy s procedurami (*Moje bloky*). Rozdělena do 4 samostatných podprogramů: `Naplň seznam`, `Najdi největší číslo`, `Najdi nejmenší číslo`, `Spocitej prumer` a hlavní orchestrátor pod zelenou vlajkou.
      - **Úkol 9: Počet výskytů čísla s parametrem (`PocetVyskytu.sb3`):** Vyhledávací a počítací algoritmus s využitím vlastního bloku se vstupním formálním parametrem `tiskni počet výskytů (hledané číslo)`. Žáci porovnávají prvky seznamu s parametrem, inkrementují čítač a kocour výsledek oznámí bublinou (např. *„Pocet vyskytu cisla 3 je 2“*). Ukazuje čisté volání funkce s argumentem z hlavního scénáře bez vedlejších efektů globálních proměnných.
      - **Úkol 10: Vytvoření unikátního seznamu / Deduplikace (`UnikatniSeznam.sb3`):** Vytvoření množiny unikátních hodnot z původního seznamu `seznam` do `unikatni_seznam`. Rozšíření bloku `Naplň seznam (počet) (max)` o 2 parametry pro garantovaný vznik duplicit (např. 15 prvků s maximem 5), procedurální deduplikace cyklem a testováním `když < ne < [unikatni_seznam] obsahuje (položka (i) z [seznam])? > > tak vlož`. Vizuální diagram převodu přímo v zadání.
    - **Registrace:** Zaregistrováno v `defaultSchool.ts` (subchapters pro `scratch`), v `registry/lessons.ts` (`id: 'scratch-seznamy'`) a v plánech `PLAN_PRG1.md` i `doc/plan.md`.

24. **Návrh a schválení čtyřletého kurikula Programování a vývoj aplikací (PRG 1–4):**
    - **Hodinová dotace:** Zaveden model **3 – 2 – 3 – 2** (PRG 1: 99 h · PRG 2: 66 h · PRG 3: 99 h · PRG 4: 50 h = celkem **314 hodin**).
    - **Oficiální dokument ŠVP InspIS:** Vytvořen oficiální dokument [`doc/curriculum/PRG_SVP_INSPIS.md`](./curriculum/PRG_SVP_INSPIS.md) podle standardu ČŠI InspIS a vzoru SŠ Horažďovice.
    - **Koncepce a didaktická gradace:**
      - **1. ročník (PRG 1 – 99 h):** Vizuální blokové programování ve Scratchi (vč. zpráv a klonování, 36 h) ➔ Teorie algoritmizace a vývojové diagramy (vlastnosti algoritmu, normalizované značky, čtení a tvorba diagramů, 9 h) ➔ Algoritmizace v hardware na mikrokontrolérech (12 h) ➔ Přechod k textovému Pythonu s okamžitou grafickou vizualizací v Canvasu (42 h). 3D Raycaster vyřazen jako volitelný rozšiřující modul.
      - **2. ročník (PRG 2 – 66 h):** Pokročilé datové struktury (slovníky, řezy, list comprehension, 16 h) ➔ Práce se soubory (TXT, CSV, JSON) a ošetření výjimek (14 h) ➔ Základy OOP v Pythonu (třídy, instance, `__init__`, zapouzdření, 16 h) ➔ Vývoj okenních desktopových aplikací s grafickým uživatelským rozhraním GUI (20 h).
      - **3. ročník (PRG 3 – 99 h):** Tvorba prostorové scény, materiálů a osvětlení v simulačním enginu Unity s jednoduchými skripty interakce a fyziky z připravené školní šablony a exportem na cílové zařízení / VR (1. pololetí, 45 h) ➔ Základy síťové komunikace, architektura klient–server v Pythonu, rekapitulace jazyka SQL (známého z Databází) a jeho integrace s Pythonem a REST API (2. pololetí, 54 h).
      - **4. ročník (PRG 4 – 50 h):** Dokončení klient–server architektury o webové klientské rozhraní vedle desktopu, bezpečnost a autentizace uživatelů (hashování hesel, ochrana vstupů, 14 h) ➔ Softwarové inženýrství, testování a týmový Git (12 h) ➔ Závěrečný syntetický maturitní projekt a veřejná obhajoba (24 h).
    - Aktualizovány pracovní plány `PLAN_PRG1.md`, `PLAN_PRG2.md`, `PLAN_PRG3.md`, `PLAN_PRG4.md` i aktivní plánovací tabule `doc/plan.md`.

25. **Implementace akčních tlačítek a tematických plánů předmětů PRG 1–4 (Shodná struktura jako OSS):**
    - **UI & Tlačítka v rozcestnících:**
      - V komponentě `DynamicSubjectHub.tsx` aktivována akční tlačítka **„Tematický plán a ŠVP předmětu“** pro všechny 4 ročníky programování (`prg1`, `prg2`, `prg3`, `prg4`) se zobrazením dynamické hodinové dotace v pilulce (`99 h` pro PRG 1 a 3, `66 h` pro PRG 2, `50 h` pro PRG 4).
      - Do kurikula školy (`registry/curriculum/schools/defaultSchool.ts`) v divizi `specializovana-it` přidány karty a definice předmětů:
        - **PRG 3 (3. ročník):** `route: '/specializovana/programovani-3'`, 99 h, 5 kapitol (3D prostředí v Unity, Fyzika a interakce, Sestavení a HUD, Architektura klient–server, Backend a SQL databáze).
        - **PRG 4 (4. ročník):** `route: '/specializovana/programovani-4'`, 50 h, 4 kapitoly (Webový klient a frontend, Zabezpečení a autentizace, Softwarové inženýrství a Git, Komplexní maturitní projekt).
      - V `registry/curriculum/iconRegistry.ts` doplněny chybějící ikony `Globe`, `Box`, `Gamepad2`.
    - **Tematické plány a ŠVP stránky:**
      - Vytvořen centrální modul `registry/curriculum/prgPlanTopics.ts` obsahující `PlanTopic[]` data pro všechny 4 ročníky v přesném souladu se schválenými dotacemi (99 h, 66 h, 99 h, 50 h).
      - Komponenta `SvpInspisTable.tsx` i `SimplePlanTable.tsx` upraveny pro podporu volitelného `sharedInfo` (`SvpSharedInfo`) a dynamického výpočtu týdenní dotace `weeklyInfo` (99 h ➔ 33 týdnů × 3 h; 50 h ➔ 25 týdnů × 2 h).
      - Vytvořeny plně funkční routy pro všechny ročníky obalené v `CategoryLayout`:
        - `/specializovana/programovani/tematicky-plan`
        - `/specializovana/programovani-2/tematicky-plan`
        - `/specializovana/programovani-3` a `/specializovana/programovani-3/tematicky-plan`
        - `/specializovana/programovani-4` a `/specializovana/programovani-4/tematicky-plan`
    - **Ověření:** Všech 9 souvisejících rout otestováno proti běžícímu vývojovému serveru s návratovým kódem HTTP 200 a ověřením přítomnosti tlačítek i záložek.

26. **Harmonizace ŠVP PRG 1–4 se standardem SŠ Horažďovice (InspIS ČŠI) a didaktická reflexe:**
    - **Uložení originálního ŠVP Horažďovice:** Celé oficiální akreditované PDF kurikulum SŠ Horažďovice (*Vývoj aplikací a her*, 146 stran, 3.6 MB) bylo trvale archivováno v repozitáři v [`doc/curriculum/references/horazdovice_svp_vyvoj_aplikaci_a_her.pdf`](./curriculum/references/horazdovice_svp_vyvoj_aplikaci_a_her.pdf) pro možnost budoucího detailního porovnávání.
    - **Srovnávací analýza větných konstrukcí a technologií:**
      - Zjištěno, že Horažďovice ve svém ŠVP explicitně uvádějí konkrétní jazyky (Lua v 1. roč., PHP, JavaScript, SQL), herní enginy (Unity na 8 místech, Unreal Engine), verzovací nástroje (Git na 11 místech) i frontendové frameworky s možností volby / orientačně (Bootstrap, Tailwind, React, Vue, jQuery).
      - Naše výstupy v PRG 1–4 byly stylisticky sjednoceny s přísným kánonem InspIS ČŠI:
        - Krátké, úderné 1-větné výstupy začínající aktivním slovesem ve 3. os. j. č. přítomného času (`využívá`, `vytváří`, `používá`, `popíše`, `implementuje`, `navrhne`, `spravuje`, `prezentuje a obhájí`).
        - Odstraněna rozvleklá souvětí a akademické kudrlinky.
        - Odstraněno suché trasování proměnných z PRG 1 dle požadavku uživatele.
        - Změny plně propsány do [`doc/curriculum/PRG_SVP_INSPIS.md`](./curriculum/PRG_SVP_INSPIS.md) i do aplikačního registru [`registry/curriculum/svpData.ts`](../registry/curriculum/svpData.ts).
    - **Metodické ukotvení a didaktická reflexe hraničních témat:**
      - **Je toho málo / moc?** Potvrzeno, že model 3-2-3-2 (314 hodin celkem) je přesně na horní hraně reálné kapacity středoškoláka (2 h týdně ve 2. a 4. roč. představují po odečtení svátků, exkurzí a maturit pouze cca 45–55 reálných hodin).
      - **Identifikováno 5 didakticky hraničních témat a navrženo jejich bezpečné zvládnutí:**
        1. *Přechod k OOP a parametr `self` (2. roč.)* – funkční pojetí přes okno Tkinteru / herní postavu namísto abstraktní zoologie.
        2. *Asynchronní událostní smyčka GUI (2. roč.)* – oddělení layoutu od callbacků, analogie recepční.
        3. *Mentální model Klient–Server (3. roč.)* – testování JSONu nejprve přímo v prohlížeči (`localhost:5000/api/...`), teprve pak napojení klienta.
        4. *Kybernetická bezpečnost: Hashování hesel se solí, SQL Injection, XSS (4. roč.)* – pro žáky mimořádně atraktivní praktické téma zvládnutelné za 2–3 hodiny (vyzkoušení útoku `' OR '1'='1` a oprava otazníkem `?`, hashování přes `werkzeug.security` na 2 řádky kódu, automatický auto-escaping šablon).
        5. *Týmový Git a merge konflikty (4. roč.)* – modulární dělení práce (server vs. klient) a využití vizuálního rozhraní (VS Code / GitHub Desktop).
      - **Webový mikrorámec:** Vyjasněna terminologie – odlehčený vývojový server v Pythonu (Flask/FastAPI) o 5 řádcích kódu se zabudovaným HTTP serverem a směrováním.


27. **Přepnutí kontextu na předmět Programování a vývoj aplikací 2 (PVH 2 / PRG 2):**
    - Kontext aktivního vývoje byl přepnut na 2. ročník oboru IT – **Programování a vývoj aplikací 2 (PVH 2 / PRG 2)**.
    - Aktivní plánovací tabule `doc/plan.md` byla aktualizována a nastavena na předmět PRG 2 (66 h / 33 týdnů).
    - Základní témata ročníku: Pokročilé datové struktury a kolekce v Pythonu (16 h), Práce se soubory, perzistence (JSON/CSV) a výjimky (14 h), Základy OOP (16 h), Vývoj aplikací s grafickým rozhraním GUI v Tkinteru (20 h).

28. **Přepnutí kontextu na předmět Operační systémy 1 (OSS 1):**
    - Kontext aktivního vývoje byl přepnut na 1. ročník oboru IT – **Operační systémy 1 (OSS 1)**.
    - Aktivní plánovací tabule `doc/plan.md` byla nastavena na předmět OSS 1 (66 h / 33 týdnů).
    - Výchozí routa: `/specializovana/operacni-systemy-1`.
    - Stav kurikula: Bloky 1–3 (Hardware & architektura, Souborové systémy a boot, Procesy & virtuální paměť) jsou plně hotové; navazují bloky 4–10 (GUI, CLI & BAT, Uživatelé & NTFS, Správa software, Ovladače & Plánovač, Sítě LAN, Závěrečný projekt).

29. **Didaktická a vizuální harmonizace kapitoly PR2 Střídání procesů (Multitasking - OSS 1):**
    - V kapitole **PR2: Střídání procesů (Multitasking)** (`components/specializovana/operacni-systemy/procesy/stridani/ProcessSwitchingTheoryTab.tsx`):
      - Na vrchol teorie nasazena čistá komponenta `DefinitionCard` s etymologií (*multi = mnoho, task = úloha*) a srovnáním s jednoúlohovým MS-DOS.
      - **Blok A (Iluze multitaskingu):** Zobecněn na čisté vysvětlení dělení času (Time-Sharing) a časových kvant (10–30 ms) na jednom procesoru. Odstraněno předčasné označení "Preemptivní multitasking" v tomto bloku i na odznaku schématu, nahrazeno neutrálním *Střídání v čase*.
      - **SVG Schéma střídání úloh:** Vytvořen responzivní SVG diagram bez horizontálního posuvníku s osou $X$ (čas na CPU od $t=0$, šipka doprava) a střídáním úloh Word, Spotify a Prohlížeč přesně podle učebnicového modelu.
      - **Blok B (Kooperativní vs. Preemptivní multitasking):** Vytvořen samostatný blok vysvětlující zásadní rozdíl: dobrovolné vzdávání se CPU (`yield`) u starých systémů (Windows 3.1) vs. nucené odebrání procesoru hardwarovým časovačem (preempce) v moderních OS chránící systém před zamrznutím.
      - **Blok C (Přepnutí kontextu):** Vizuální schéma sjednoceno do **stejného formátu horizontální časové osy jako v Bloku A** (Osa X s časem na CPU, řádky Úloha A a Úloha B). Mezi modrými bloky běhu úloh jsou vloženy žluté přechodové bloky reprezentující okamžik přepnutí kontextu (`1. Uložit do PCB 1 ➔ 2. Načíst z PCB 2`). Tím žák na první pohled vidí přesně ten okamžik na časové ose, kdy se procesor věnuje jádru OS. Doplněny pouze 2 stručné definiční karty pro PCB a Registr PC.
      - Odstraněna zavádějící analogie filmového plátna a veškeré zmínky o vícejádrových CPU pro zachování čistého mentálního modelu 1 CPU pro žáky 1. ročníku SŠ.

30. **Nová interaktivní záložka „Opakovací otázky“ v kapitole PR2 Střídání procesů (OSS 1) & Standardizace TopicReviewQuiz:**
    - Do orchestrátoru kapitoly [`ProcessSwitchingChapter.tsx`](components/specializovana/operacni-systemy/procesy/ProcessSwitchingChapter.tsx) přidána nová třetí záložka:
      `{ id: 'questions', label: 'Opakovací otázky', icon: HelpCircle }`.
    - Vytvořen dedikovaný datový modul [`processSwitchingQuestionsData.ts`](components/specializovana/operacni-systemy/procesy/stridani/processSwitchingQuestionsData.ts) obsahující **20 didakticky propracovaných otázek** rozdělených do 4 tematických bloků:
      1. *Dělení času na CPU* (iluze multitaskingu, výpočet počtu kvant za sekundu $1000/20 = 50$, fronta úloh $4 \times 15 = 60\text{ ms}$, jednoúlohový MS-DOS).
      2. *Principy multitaskingu* (příčiny pádů Windows 3.1, pojem preempce, hardwarový časovač / Timer, příkaz `yield`).
      3. *Střídání úloh* (definice kontextu procesu, registr PC / čítač instrukcí a důsledky jeho ztráty, kroky přepnutí, výpočet čistého CPU času $199{,}6\text{ ms}$).
      4. *Režie & Výpočty* (karta PCB a její obsah, proč kvantum nemůže být $0{,}0001\text{ ms}$ ani $1\,000\text{ ms}$, výpočet procenta režie $1\text{ ms}/20\text{ ms} = 5\,\%$).
    - **Globální šablona `TopicReviewQuiz` ([`components/ui/TopicReviewQuiz.tsx`](components/ui/TopicReviewQuiz.tsx)):**
      - Celá komponenta byla povýšena na univerzální a opakovaně použitelnou šablonu pro jakékoliv budoucí opakovací sekce (zapsáno do pravidla 15 v `AGENTS.md`).
      - Orchestrátor [`ProcessSwitchingQuestionsTab.tsx`](components/specializovana/operacni-systemy/procesy/stridani/ProcessSwitchingQuestionsTab.tsx) byl zredukován na štíhlý ~30řádkový wrapper.
      - **Klíčové vlastnosti šablony:**
        1. *Výhradní čisté krokování:* Žádný matoucí přepínač na „Vše najednou“, žák prochází otázky po jedné. V záhlaví je skoková lišta čísel 1..N.
        2. *Zadání bez spoilerů:* Otázky nemají podnadpisy (`title`), které by prozrazovaly odpověď.
        3. *Dvoutaktní interakční tlačítko:* Po zadání odpovědi je aktivní tlačítko **„Vyhodnotit“** (nebo Enter). Po kliknutí se otázka vyhodnotí, rozbalí se didaktické vysvětlení a tlačítko se změní na zelené **„Další otázka“**. Teprve dalším kliknutím se přechází dál.
        4. *Náhodné míchání odpovědí (Fisher-Yates Shuffle):* Při startu i při každém resetu jsou možnosti otázek (single i multiple choice) náhodně promíchány.
        5. *Závěrečné vyhodnocení s vysokým kontrastem:* Světlá karta s tmavým písmem (`text-slate-900`), celkovým skóre a podrobným rozborem chybně zodpovězených otázek (každá s označením chybné volby žáka ❌, správného řešení ✓ a podrobného vysvětlení 💡). Akce: „Opakovat celé znovu (nové pořadí)“ a „Prohlédnout otázky v testu“.

31. **Didaktická restrukturalizace praktického listu v kapitole Procesy a paměť (OSS 1):**
    - V praktickém laboratorním protokolu [`ProcessIntroWorksheetTab.tsx`](../components/specializovana/operacni-systemy/procesy/intro/ProcessIntroWorksheetTab.tsx) byla provedena zásadní didaktická gradace a úprava úloh dle požadavků z výuky:
      - **Úkol 3 (Zjištění PID v GUI):** Aplikace Poznámkový blok byla nahrazena za **Malování (`mspaint.exe`)** a **Kalkulačku (`calc.exe`)**. Úkol se soustředí výhradně na odečet PID v grafickém rozhraní Správce úloh (záložka *Podrobnosti*). CLI příkaz `tasklist` byl z tohoto úkolu vyčleněn.
      - **Nový Úkol 4 (První seznámení s CLI & tasklist):** Popisuje postup spuštění Příkazového řádku (`Win + R ➔ cmd ➔ tasklist`). Studenti v dlouhém výpisu ručně vyhledají procesy `mspaint.exe` a `CalculatorApp.exe`, zapíší jejich PID a porovnají je s PID z Úkolu 3 v přehledné srovnávací tabulce (samostatné textové otázky 4.1 a 4.2 byly na žádost uživatele vyřazeny, úkol končí přímo vyplněním tabulky).
      - **Nový Úkol 5 (Filtrování podle názvu v CLI - tasklist /FI):** Přidána podrobná nápovědná karta vysvětlující syntaxi přepínače `/FI`, atribut `IMAGENAME`, operátor `eq` a zástupný znak `*`. Studenti filtrují Malování (`tasklist /FI "IMAGENAME eq mspaint.exe"`), zkouší wildcard `m*` a zapisují celkový počet nalezených procesů (nadbytečné pole pro opis příkazu i teoretická otázka na operátor `ne` byly vyřazeny).
      - **Úkol 6 (Samostatné filtrování podle paměti RAM):** Samostatná práce s nápovědou `tasklist /?`. Studenti sami sestaví filtr na procesy nad 300 MB bez napovídajících placeholderů, zapíší top 3 procesy do tabulky a v otázce 6.1 navrhnou příkaz pro procesy pod 10 MB (nápověda operátoru `lt` byla z otázky odstraněna).
      - **Úkol 7* (Dvě instance v RAM — Malování):** Poznámkový blok nahrazen za **Malování (`mspaint.exe`)**. Spuštění 2 oken Malování vedle sebe, ověření jejich samostatných PID přes `tasklist /FI "IMAGENAME eq mspaint.exe"` a didaktické otázky na důvody unikátnosti PID a výhodu paměťové izolace při pádu jedné instance.
      - **Úkol 8* a Úkol 9* (Rozšiřující část pro pokročilé):** Úkoly byly vzájemně prohozeny:
        - **Úkol 8\*** představuje téma *Program na disku vs. Proces v paměti RAM (Instrukce vs. Data)* s měřením velikosti souboru na disku vs. v RAM po čistém spuštění. Nadbytečné stahování 1MB souboru i druhá otázka byly odebrány a otázka 8.1 je přímo položena bez návodné věty v závorce a bez napovídajícího textu v poli pro odpověď.
        - **Úkol 9\*** představuje téma *Rodičovský proces (PPID) a stromová hierarchie v Process Exploreru* s vyhledáním hierarchie rodič–potomek a vysvětlením dědění práv.
      - **100% soulad Word exportu:** Funkce `handleExportWord` byla kompletně synchronizována s novou 9úlohovou strukturou se zpětnou kompatibilitou dříve uložených stavů v `localStorage`.


32. **Přepracování opakovacího kvízu v kapitole Úvod do malwaru a principy nákazy (OSS 2) dle standardu TopicReviewQuiz:**
    - Původní monolitický kvíz [`MalwareQuizTab.tsx`](components/specializovana/operacni-systemy-2/bezpecnost/malware/MalwareQuizTab.tsx) byl kompletně přepracován podle globálního standardu definovaného v pravidle 15 `AGENTS.md`.
    - Vytvořen dedikovaný datový modul [`malwareQuestionsData.ts`](components/specializovana/operacni-systemy-2/bezpecnost/malware/malwareQuestionsData.ts) obsahující **15 didakticky propracovaných otázek** rozdělených do 4 tematických kategorií:
      1. *CPU a princip nákazy* (slepé vykonávání instrukcí procesorem, formát PE a sekce .text/.data, Entry Point a technika Entry Point Hijacking).
      2. *Typy malwaru a šíření* (klíčový rozdíl mezi parazitickým virem a autonomním červem, trojský kůň a jeho charakteristiky, funkce dropperu a payloadu).
      3. *Útoky a techniky* (proč OS nezabrání ransomwaru v šifrování pod právy uživatele, odposlech kláves přes Windows Hook v RAM, neúčinnost maskování tečkami v HTML, role C2 serveru pro botnety).
      4. *Detekce a obrana* (lavinový efekt SHA-256 při změně jediného bajtu, proč Process Explorer vyžaduje administrátorská práva, 2FA ochrana proti odcizení přihlašovacích údajů z keyloggeru, zálohovací pravidlo 3-2-1, princip cloudového multiskeneru VirusTotal).
    - Komponenta [`MalwareQuizTab.tsx`](components/specializovana/operacni-systemy-2/bezpecnost/malware/MalwareQuizTab.tsx) zredukována na štíhlý 28řádkový orchestrátor napojený na `TopicReviewQuiz` s perzistencí do `localStorage` (`intlab_malware_review_quiz_v1`) a ikonami kategorií (`Cpu`, `Network`, `Lock`, `ShieldCheck`).
    - Splňuje všechna kritéria standardu: čisté krokování otázek po jedné se skokovou lištou, zadání bez spoilerů, dvoutaktní tlačítko (Vyhodnotit ➔ Další otázka), Fisher-Yates shuffle možností a závěrečný přehled chyb s vysokým kontrastem.

33. **Didaktická revize a rozšíření praktického laboratorního listu v kapitole Správa procesů a digitální certifikáty (OSS 2):**
    - Praktický list byl reorganizován do čisté posloupnosti 9 základních úloh + 2 v sekci pokročilé/expertní:
      - **Základní část (Úlohy 1–9):**
        - **Úloha 1:** Smart App Control & SmartScreen v GUI Zabezpečení Windows (Fáze 1 před spuštěním).
        - **Úloha 2:** Kontrola antivirového štítu v reálném čase a verze signatur v GUI Zabezpečení Windows (Fáze 2 ochrana).
        - **Úloha 3:** Kontrola ochrany před ransomwarem (Řízený přístup ke složkám – Controlled Folder Access) v GUI Zabezpečení Windows.
        - **Úloha 4 (NOVÉ GUI):** Inspekce digitálního podpisu a certifikátu aplikace v GUI Průzkumníku Windows (Vlastnosti souboru -> Digitální podpisy -> Podrobnosti -> Zobrazit certifikát; prověření staženého instalátoru např. VLC Media Player z videolan.org – Předmět/Subjekt, Vystavitel CA a stav Certifikační cesty).
        - **Úloha 5:** Stopování procesu `explorer.exe` v CLI (PID, RAM, sestavený příkaz bez spoilerů).
        - **Úloha 6:** Filtrování procesů s pamětí nad 100 MB v CLI (největší proces, RAM, sestavený příkaz bez spoilerů).
        - **Úloha 7:** Živý odposlech síťových TCP spojení v `resmon.exe`, zjištění vlastníka vzdálené IP přes Whois/IPinfo.
        - **Úloha 8:** Cloudová reputace a lustrace na VirusTotal.com (představení 70+ multiskeneru, ověření staženého souboru, skóre detekce a zhodnocení).
        - **Úloha 9:** Živá analýza procesů v Sysinternals Process Explorer & VirusTotal (stažení portable `procexp.exe`, zapnutí kontroly VirusTotal a digitálních podpisů v menu Options, analýza běžícího Malování `mspaint.exe` a druhého libovolného procesu dle výběru žáka – PID, Verified Signer a VirusTotal skóre např. 0/76).
      - **Sekce: Pokročilé úlohy & Expertní výzvy:**
        - **Úloha 10\* (Pokročilé):** Mapování systémových služeb pod `svchost.exe` (`tasklist /svc`) a zdůvodnění maskování útočníků.
        - **Úloha 11\*\* (Expertní výzva):** Vytvoření vlastního nepodepsaného programu (Python/utilita) a demonstrace chybějící pečeti Authenticode v Process Exploreru a varování SmartScreenu.
      - **Závěr:** Závěrečná syntéza byla odebrána, list je přímočarý a praktický. Všechny inputy a popisky mají sjednocené výšky a horizontální zarovnání.
    - Aktualizován typový kontrakt `ProcessProtocolState` v [`processTypes.ts`](components/specializovana/operacni-systemy-2/bezpecnost/procesy/processTypes.ts).
    - Export do Wordu (`handleDownloadWord`) i kopírování protokolu do schránky v [`ProcessCertificatesChapter.tsx`](components/specializovana/operacni-systemy-2/bezpecnost/ProcessCertificatesChapter.tsx) jsou 100% synchronizovány s novým 11úlohovým protokolem.


34. **Kompletní architektonický refaktoring, Decoupling a optimalizace výkonu na větvi `refactor2` (Fáze 1–4):**
    - **Fáze 1 (Bundle & Assets):**
      - Sjednoceny animační knihovny: nahrazeny poslední 3 importy `framer-motion` za `motion/react` (`LandingFooter.tsx`, `SubjectSelection.tsx`, `SchoolDivisionCard.tsx`) a odinstalován balíček `framer-motion` z `package.json`.
      - Zkomprimovány 4 největší statické obrázky v `public/` (`disk_geometry.jpg`, `hdd_internals.jpg`, `ssd_internals.jpg`, `isometric_factory.jpg`), úspora **2,6 MB (-81 %)**.
      - Zavedeno dynamické načítání (`next/dynamic`, `ssr: false`) pro 6 těžkých simulátorů a her v `app/` (`ScratchRaycasterProject`, `HuffmanGame`, `VonNeumannGame`, `WindowsInstallGame`, `DefragGame`, `FATGame`).
    - **Fáze 2 (Dekompozice všech 10 UI monolitů nad 1 000 řádků dle Pravidla 13):**
      - `ScratchConditionsChapter.tsx` (1 903 ➔ 43 řádků) + sdílené `ScratchShared.tsx` + 6 modulů v `scratch/conditions/`.
      - `ProcessIntroWorksheetTab.tsx` (1 707 ➔ 105 řádků) + 4 moduly v `procesy/intro/worksheet/`.
      - `OsArchitectureChapter.tsx` (1 633 ➔ 73 řádků) + 5 modulů v `architektura/`.
      - `ProcessLabTab.tsx` (1 430 ➔ 77 řádků) + 3 moduly v `bezpecnost/procesy/lab/`.
      - `WindowsInstallGame.tsx` (1 352 ➔ 128 řádků) + 5 modulů v `instalace/`.
      - `ScratchRaycasterProject.tsx` (1 194 ➔ 64 řádků) + 2 moduly v `raycaster/`.
      - `ScratchListsChapter.tsx` (1 099 ➔ 35 řádků) + 4 moduly v `scratch/lists/`.
      - `OsEvolutionChapter.tsx` (1 091 ➔ 138 řádků) + 3 moduly v `vyvoj/`.
      - `HuffmanGame.tsx` (1 024 ➔ 86 řádků) + 4 moduly v `compression/huffman/`.
      - `FatChapter.tsx` (1 019 ➔ 70 řádků) + 2 moduly v `souborove-systemy/fat/`.
    - **Fáze 3 (Dekompozice 5 středních monolitů 850–1 000 řádků):**
      - `BarChartsChapter.tsx` (921 ➔ 45 řádků) + 3 moduly v `grafy/bar-charts/`.
      - `BackupCobianChapter.tsx` (910 ➔ 47 řádků) + 3 moduly v `zalohovani/cobian/`.
      - `ProcessSimulatorsTab.tsx` (896 ➔ 17 řádků) + 3 izolované simulátory v `bezpecnost/procesy/simulators/`.
      - `VonNeumannGame.tsx` (895 ➔ 81 řádků) + 3 moduly v `von-neumann/`.
      - `PythonLoopChapter.tsx` (892 ➔ 79 řádků) + 3 moduly v `python-loops/`.
    - **Fáze 4 (Centralizace LocalStorage klíčů & TypeScript Audit):**
      - Vytvořen `lib/storageKeys.ts` (`STORAGE_KEYS`) a re-exportován z `hooks/useLocalStorage.ts`.
      - Upraven `tsconfig.json` (vyloučen samostatný podprojekt `analytics`), ověřen nulový počet chyb v `npx tsc --noEmit` i produkční statický export `npm run build`.


35. **Fáze 5–9 refaktoringu (`refactor2`): IntLab UI Stavebnice, nulová duplikace a modularizace registrů:**
    - **Fáze 5 (IntLab UI Stavebnice):** Vytvořeny univerzální stavební bloky `components/ui/ChapterKit.tsx`, `TaskKit.tsx`, `WorksheetKit.tsx`, `SimulatorKit.tsx` a `lib/wordExport.ts`, plus rozšířen typ `Tone` v `FsShared.tsx` na 15 barevných palet.
    - **Fáze 6 (PRG 2 Python & PRG 1 Scratch ➔ `TaskKit`):** Odstraněny lokálně duplikované pomocné komponenty (`TaskCard`, `TeacherNote`, `PythonSnippet`, `CanvasPreview`, `Rect`, `Text`, `PIN`) ze všech 24 Python kapitol a 6 Scratch kapitol a sjednoceny na `TaskKit` a `ScratchShared.tsx`. Dekomponovány `PythonLoopVarChapter.tsx` (534 ➔ 35 řádků) a `ScratchSubprogramsChapter.tsx` (696 ➔ 45 řádků).
    - **Fáze 7 (Pracovní listy & Word exporty ➔ `WorksheetKit` / `lib/wordExport.ts`):** `VirtualizationWorksheetTab.tsx` migrováno na deklarativní `DeclarativeWorksheet` (`WorksheetSchema`) a sjednocen Word export (`downloadWordDoc`) napříč `DiskMediaWorksheetTab`, `FatWorksheetTab`, `OsEvolutionWorksheetTab`, `CobianWorksheetTab`, `DiskPartitionChapter`, `BackupCloudChapter`, `BackupManualChapter`, `BackupSystemChapter` a `ProcessCertificatesChapter` (`procesy/processExport.ts`).
    - **Fáze 8 (Legacy kvízy ➔ `TopicReviewQuiz` & dekompozice 700+ řádků):** `ArchitectureQuizTab.tsx` a `OsIntroQuizTab.tsx` převedeny na standardizovaný `TopicReviewQuiz` (Pravidlo 15). Dekomponovány `OsIntroChapter.tsx` (715 ➔ 35 řádků), `DiskMediaChapter.tsx` (764 ➔ 37 řádků), `OsBootChapter.tsx` (705 ➔ 140 řádků) a `VirtualizationChapter.tsx` (701 ➔ 40 řádků).
    - **Fáze 9 (Modularizace `registry/`):** Rozděleny obří datové soubory `registry/lessons.ts` (3 736 ➔ 33 řádků, 7 modulů v `registry/lessons/`), `registry/curriculum/thematicPlans.ts` (1 206 ➔ 15 řádků, 4 moduly v `registry/curriculum/thematic-plans/`) a `registry/curriculum/svpData.ts` (1 039 ➔ 4 řádky, 3 moduly v `registry/curriculum/svp/`).

36. **Vytvoření a didaktická optimalizace 3. kapitoly bloku Bezpečnost 1 v OSS 2 – BZ3: Persistence škodlivého kódu a systémový registr (`/specializovana/operacni-systemy-2/bezpecnost/registr`):**
    - Kapitola byla povýšena z osnovy na plnohodnotný 4záložkový modul postavený na nových stavebních sadách (`ChapterKit`, `DeclarativeWorksheet`, `TopicReviewQuiz`) a dekomponovaný v podsložce `registr/` (`PersistenceRegistryChapter.tsx`, `persistenceData.ts`, `PersistenceTheoryTab.tsx`, `PersistenceSimulatorsTab.tsx`, `simulators/PersistenceExplorerSim.tsx`).
    - **Didaktická optimalizace na 4 čisté systémové pilíře:**
      - Vyřazena nadbytečná úroveň Zástupců (`.lnk` Hijacking) i podrobné CLI přepínače (`schtasks /query`, `sc query`, `reg query`), aby se žáci neztráceli v syntaxi a soustředili se na čistou podstatu automatického spouštění.
      - **4 klíčová místa v OS:**
        1. *Složka Po spuštění (`shell:startup`)* – souborová úroveň v `%AppData%` po přihlášení (bez UAC).
        2. *Plánovač úloh (`taskschd.msc`)* – spouštění v čase a při událostech (skryté před Správcem úloh).
        3. *Systémové služby (`services.msc`)* – spouštění před přihlášením pod `SYSTEM` (vyžaduje UAC / elevaci).
        4. *Systémový registr (`regedit`)* – hierarchie `HKCU` vs. `HKLM`, klíče `Run` / `RunOnce`.
    - **Interaktivní průvodce / simulátor ([PersistenceExplorerSim.tsx](components/specializovana/operacni-systemy-2/bezpecnost/registr/simulators/PersistenceExplorerSim.tsx)):**
      - Zrušena stará lišta se zabíjením procesů. Místo toho zaveden vizuální průvodce 5 kroky (4 místa v OS + srovnání Správce úloh vs. Sysinternals Autoruns) s tlačítky pro kopírování příkazů do `Win + R`, kontrolním náhledem okna Windows a odškrtáváním splnění na vlastním PC.
    - **Úprava praktického listu (Úkoly 2 a 5 v BZ3):**
      - *Úkol 2 (Plánovač úloh při přihlášení):* Testovací aplikace změněna na `msedge.exe` (úloha `TestEdge`).
      - *Úkol 5 (Registr – Klíč Run):* Vyřazena Část B se zálohou a obnovou přes export do `.reg` souboru. Spouštěným programem v `HKCU\...\Run` je nově **Plánovač úloh (`taskschd.msc`)** (hodnota `TestPlanovac`). Úkol je zjednodušen na čistý zápis do registru, test spuštění po přihlášení a bezpečné smazání hodnoty.
    - **Rozšíření teoretické záložky (Uživatel vs. SYSTEM):** Do `PersistenceTheoryTab.tsx` přidána nová sekce 2 s dvěma velkými přehlednými rámci:
      1. *Účet Uživatele (User)* – běží po přihlášení, interaktivní okna, přístup k vlastním datům (Plocha, Dokumenty), bez systémových zásahů, ochrana přes UAC.
      2. *Účet SYSTEM (LocalSystem)* – běží okamžitě od startu PC před přihlášením na pozadí, neomezená systémová práva, neexistuje UAC blokace; cíl pro stealth a eskalaci malwaru.
    - **Stav před další iterací:** BZ3 kompletně dokončeno včetně Praktického listu (7 úloh), sjednoceného WorksheetLayout/WorksheetKit a commitnuto do větve `dev`.

37. **Přepnutí kontextu na předmět Programování a vývoj her / aplikací 1–4 (PVH / PRG 1–4):**
    - Kontext aktivního vývoje byl přepnut na 4leté kurikulum **Programování a vývoj her / aplikací (PVH / PRG 1–4)** s celkovou dotací 314 hodin (PRG 1: 99 h · PRG 2: 66 h · PRG 3: 99 h · PRG 4: 50 h).
    - Načteny oficiální podklady ŠVP pro Českou školní inspekci (modul InspIS ŠVP) v [`doc/curriculum/PRG_SVP_INSPIS.md`](curriculum/PRG_SVP_INSPIS.md), profily ročníků [`PRG1.md`](curriculum/PRG1.md) a [`PRG2.md`](curriculum/PRG2.md) a dedikované pracovní plány v `doc/plans/` (`PLAN_PRG1.md`, `PLAN_PRG2.md`, `PLAN_PRG3.md`, `PLAN_PRG4.md`).
    - Aktivní plánovací tabule [`doc/plan.md`](plan.md) byla přepnuta na PVH / PRG 1–4 pro další práci na ŠVP a tematických plánech.
    - **Didaktická optimalizace Bloku 3 a 4 v PVH 1 (ŠVP InspIS):**
      - *Blok 3 (Vestavné systémy a hardware):* Z výsledků vzdělávání byly vyřazeny nízkoúrovňové a teoretické koncepty: *„popíše architekturu mikrokontroléru a jeho periferie“*, *„rozliší digitální a analogové vstupy a výstupy (GPIO)“* a *„aplikuje logiku stavového automatu pro řízení chování zařízení“*. Blok byl vyčištěn na ryze algoritmickou práci s periferiemi (tlačítka, senzory, LED matice, zvuk, rádiové pakety).
      - *Blok 4 (Textový Python a Canvas):* Z výsledků vzdělávání byl odebrán bod *„vytvoří ucelenou interaktivní 2D aplikaci na plátně“* a výstup pro cyklus `for` byl zjednodušen na čisté a obecné *„aplikuje cyklus for a proměnnou cyklu pro opakované činnosti“*.
    - **Didaktická přestavba Bloku 1 v PVH 2 (Datové kolekce v jazyce Python – 16 h):**
      - Název změněn z matoucího *„Pokročilé datové struktury...“* na fundamentální **„Datové kolekce v jazyce Python“** (první reálné seznámení žáků s kolekcemi v textovém Pythonu).
      - Odstraněny předčasné syntaktické konstrukce (slicing, list comprehension).
      - Blok byl nově postaven na univerzálních a robustních základech: pojem kolekce, seznamy (`list`), indexace, délka, procházení cyklem, základní operace (`append`, `insert`, `pop`, `remove`, `sort`), vyhledávání a agregace (`in`, `min`, `max`, `sum`) a asociativní slovníky (`dict`), neměnné n-tice (`tuple`) a množiny (`set`).
    - **Optimalizace a zpřehlednění Bloku 2 v PVH 2 (Práce se soubory (JSON) a ošetření chyb v programu – 14 h):**
      - Z názvu i výstupů byl odstraněn akademický balast (*„perzistence dat“*, *„kontextový manažer“*, *„serializuje a deserializuje“*).
      - Vyřazen formát CSV, který přetěžoval časovou dotaci a vnášel syntaktický chaos (oddělovače, český Excel); časová dotace 14 hodin byla soustředěna na praktickou trojici: textové soubory (4 h), strukturovaná data v JSON (6 h) a ošetření běhových chyb `try-except` (4 h).
    - **Didaktická revize Bloku 3 v PVH 2 (Základy OOP v jazyce Python – 16 h):**
      - Vyřazeny složité formální hierarchie dědičnosti (`super()`) a umělé skrývání proměnných; pro 100% pokrytí povinného RVP výstupu však ponechány základy vlastností OOP v praktické a přístupné formě (zapouzdření stavu a metod v objektu, jednoduchý příklad dědičnosti a polymorfní volání společných metod nad seznamem různých objektů) spolu s prací s konstruktorem `__init__`, parametrem `self`, atributy a metodami instance.
    - **Harmonizace Bloku 4 v PVH 2 (Vývoj aplikací s GUI – 20 h) s metodickými materiály (Mgr. Jiří Hejna):**
      - Provedena detailní komparace kurikula ŠVP oproti 6 autorizovaným metodickým listům pro výuku Tkinteru na SŠ (`metodika_1.pdf` až `metodika_6.pdf`).
      - Vyřazeny layout manažery `grid` a `pack`, které v metodikách vůbec nevystupují; rozvržení okna upraveno na souřadnicové pozicování `place(x, y)`.
      - Odstraněn požadavek na objektové zapouzdření GUI do tříd (`class App:`), metodiky pracují čistě procedurálně s obslužnými funkcemi a metodou `.config()`.
      - Odstraněna komponenta `Listbox` a v ŠVP explicitně specifikovány komponenty z metodik: `Label`, `Button`, `Entry`, `Radiobutton`, `Checkbutton` a speciální řídicí proměnné `StringVar` a `BooleanVar`.
      - Závěrečný projekt byl odpojen od ukládání do souboru/JSON i od úzkého označení „kalkulátor“ a byl definován obecně jako **samostatný projekt desktopové aplikace s grafickým uživatelským rozhraním**.
      - Změny plně promítnuty do [`PRG_SVP_INSPIS.md`](curriculum/PRG_SVP_INSPIS.md), [`svpPrgData.ts`](../registry/curriculum/svp/svpPrgData.ts), [`prgPlanTopics.ts`](../registry/curriculum/prgPlanTopics.ts), [`PLAN_PRG2.md`](plans/PLAN_PRG2.md) a [`doc/plan.md`](plan.md).
    - **Didaktické zobecnění Bloku 4 v PVH 3 (Databáze a aplikační rozhraní serveru – 30 h):**
      - Název byl zobecněn z *„Opakování jazyka SQL, integrace databáze s Pythonem a REST API“* na **„Databáze a aplikační rozhraní serveru (API)“**.
      - Odstraněn akademický a mikrodetailní výčet klauzulí SQL (`SELECT, WHERE, ORDER BY, GROUP BY, INSERT, UPDATE, DELETE, transakce`), databázového kurzoru a konkrétních knihoven (SQLite).
      - Blok byl přeformulován na obecné a nadčasové kompetence: provádění základních operací s daty v relační databázi, propojení serverové aplikace s databází, zásady bezpečné komunikace (ochrana před zneužitím vstupů / injekcemi), transformace záznamů do struktur programu a zprostředkování dat klientským aplikacím (web i desktop) přes API.
      - Aktualizováno v ŠVP InspIS, TypeScript datech i tematických plánech.
    - **Didaktická revize Bloku 2 v PVH 4 (Týmová spolupráce a verzování softwaru – 12 h):**
      - Název změněn z akademického *„Softwarové inženýrství, týmová spolupráce a verzovací systémy“* na **„Týmová spolupráce a verzování softwaru“**.
      - Vyřazeny veškeré specifické koncepty a cizí terminologie: `Unit Testing`, `Clean Code`, `refaktoring`, `Kanban`, `Code Review`, `Pull Requesty`.
      - Těžištěm bloku se stala reálná týmová spolupráce žáků v malých týmech (dvojice, trojice) na společné aplikaci: rozdělení rolí a plánování, verzovací repozitář pro sdílení kódu, slučování změn od spolužáků, odhalení a řešení kolizí a dodržování jednotného stylu zápisu kódu.
      - Aktualizováno v ŠVP InspIS, TypeScript strukturách, tematických plánech i v `doc/plan.md`.
    - **Úprava Bloku 3 a Bloku 1 v PVH 4 a Bloku 3 v PVH 3:**
      - Odstraněna svazující vazba na „maturitní projekt / maturitní zkoušku“, blok přejmenován na **„Závěrečný komplexní softwarový projekt a jeho prezentace“**.
      - Výstupy i učivo zobecněny na samostatnou realizaci klientské i serverové části, verzování v Gitu, systematické testování, technickou a uživatelskou dokumentaci a odbornou obhajobu zvolených řešení.
      - V Bloku 3 PVH 3 byl zároveň odstraněn akademický termín `(webový mikrorámec)`.
      - V Bloku 1 PVH 4 byl vyčištěn text od přebytečného žargonu: vyřazen specifický bod *„rozpozná zranitelnosti typu SQL injection a XSS a implementuje obranu“*, závorky `(sanitizace, validace)` i `(sessions, tokeny)` a nahrazeno čistým *„aplikuje zásady bezpečné práce a ošetření uživatelských vstupů“* a *„správa relací a přístupových práv“*.
    - **Celokurikulární audit návaznosti a pokrytí jazyka Python (PVH 1–4 pro ČŠI):**
      - **Sjednocení Kapitoly I (Charakteristika a kompetence):** Z úvodního textu ŠVP a `SVP_PRG_SHARED_INFO` byly odstraněny pozůstatky starých termínů (CSV, perzistence, Clean Code, Code Review, Kanban/Scrum, sokety, maturitní práce) tak, aby úvod plně odpovídal tabulkám osnov pro ČŠI.
      - **Doplnění chybějících pilířů Pythonu:** Do PVH 1 (Blok 4) doplněn podmíněný cyklus **`while`**; do PVH 2 na konec Bloku 1 zařazeny **textové řetězce (`str`)** jako sekvence znaků (`strip`, `split`, `in`) tvořící přirozený můstek k souborům; do PVH 3 (Blok 3) přidáno krátké rozcvičení Pythonu po 1. pololetí s 3D enginem, **instalace externích balíčků (`pip`) a členění projektu do více modulů (`import`)**.
      - **Zobecnění pojmů pro ČŠI:** V PVH 1 přejmenován Blok 1 na **„Vizuální blokové programování“** (bez zmínky konkrétního nástroje Scratch), Blok 2 na **„Základy algoritmizace a vývojové diagramy“**, Blok 3 na **„Programování hardwarových zařízení“** a Blok 4 na **„Základy jazyka Python“**; vyřazena `deduplikace` u seznamů a výstup *„vytváří herní objekty a scény ve 2D prostředí“*; v PVH 2 přejmenován Blok 1 na **„Datové kolekce a zpracování textu v jazyce Python“** a Blok 2 na **„Práce se soubory a ošetření chyb v programu“** (bez pevně svázaného formátu JSON v nadpisu); v PVH 3 (Blok 1–3) přejmenovány bloky na čisté a nadčasové názvy (*„Tvorba prostorové scény ve 3D enginu“*, *„Fyzikální simulace, skriptování a export 3D aplikací“*, *„Architektura klient–server a tvorba serverových aplikací“*) a výsledky zobecněny z *Unity* a C# API (`Rigidbody`, `Colliders`, `Triggers`) na obecný *3D herní a simulační engine*; v PVH 4 přejmenován Blok 1 na **„Webové klientské rozhraní a zabezpečení aplikací“**, sjednoceno `(API)`, zjemněno hashování na *bezpečné jednocestné hashování* a v Bloku 3 nahrazeno nereálné *ladění zátěže*.
      - Kompletně promítnuto do [`PRG_SVP_INSPIS.md`](curriculum/PRG_SVP_INSPIS.md), [`svpPrgData.ts`](../registry/curriculum/svp/svpPrgData.ts), [`prgPlanTopics.ts`](../registry/curriculum/prgPlanTopics.ts), plánů `PLAN_PRG1–4.md` a [`doc/plan.md`](plan.md).

38. **Harmonizace kapitoly Lekce 13: Výrazy v cyklu (`/specializovana/programovani-2/python-vyrazy`) podle oficiálního PDF PRIM:**
    - Routa a registr lekcí (`prg2PythonLessons.ts`) byly přepojeny na komponentu `PythonLoopExpressionsChapter.tsx`, která obsahuje 100% doslovné znění úloh 1 až 9* z tištěného pracovního listu projektu PRIM (`PracL13 - vyrazy v cyklu.pdf`).
    - **Úloha 1 (Druhé mocniny na plátně):** Texty s čísly a mocninami upraveny na korektní středové ukotvení (`align="center"`, `baseline="middle"`), což přesně odpovídá sémantice `canvas.create_text()` v Tkinteru.
    - **Úloha 9* (Vysílač Ještěd):** Geometrický náhled byl opraven z dřívějších 5 pater na všech 6 pater s přesným dosedáním pater na sebe (`y_top = y_bottom - vyska`), tmavým obrysem a šedou výplní přesně podle referenčního obrázku z učebnice.
    - **Oprava Hydration Mismatch (SSR):** V úlohách 4 a 5 (Zlatý poklad) byla nahrazena dynamická generování `Math.random()` deterministickým pseudonáhodným polem velikostí, čímž byl zcela eliminován React hydration error při prvním načtení stránky.

39. **Didaktická optimalizace kapitoly Lekce 6: Seznamy (PVH 1 – Scratch):**
    - **Úloha 6 a 7 (Čtení seznamu):** Změna položek z vět na slova (zprávy se 4 slovy). Úloha 7 byla očištěna od návodných kroků a zjednodušena na čisté zadání zpětného traverzování.
    - **Úloha 8 (TOP 3 skóre):** Odebrán omezující bod 5 pro ořezávání délky seznamu.
    - **Úloha 9 (Analýza seznamu bloky):** V bodu 2 doplněna nápověda pro vyhledání maxima porovnáváním s proměnnou `max`.
    - **Nová syntetická úloha 12 (Anglický slovník):** Zařazen projekt překladače se dvěma paralelními seznamy `cesky` a `anglicky`, vlastními bloky `Naplň český slovník` a `Naplň anglický slovník`, vyhledáním slova přes index a ošetřením neznámého slova. Úloha byla umístěna na samý konec lekce jako úloha 12.

40. **Vytvoření kapitoly Lekce 7: Události a zprávy (PVH 1 – Scratch) s architekturou Klient–Server:**
    - Kapitola byla implementována v plném souladu s Pravidlem 13 (modulární architektura bez monolitů) v podsložce `components/specializovana/programovani/scratch/messages/` (`ScratchMessagesChapter.tsx`, `MessagesTheorySection.tsx`, `MessagesTasks1to3.tsx`, `MessagesTasks4to6.tsx`).
    - **Obsah a gradace úloh:**
      - *Teorie:* Zprávy jako signál 1:1, rozhlas 1:N, synchronizace procesů (`vyšli zprávu` vs. `vyšli zprávu a čekej`).
      - *Úloha 1 (Zvonek u dveří):* Přenos signálu 1:1 z tlačítka (zvonku) do postavy v domě.
      - *Úloha 2 (Hlášení rozhlasu / signál 1:N):* Rozšíření úlohy 1 o druhou postavu (příjem stejné zprávy s reakcí textovou bublinou s čekáním).
      - *Úloha 3 (Řízený dialog na střídačku):* Předávání štafety zprávami (`otazka1`, `otazka2`, `rozlouceni`) v symetrickém 4krokovém rozhovoru bez odhadování časů v bloku `čekej`.
      - *Úloha 4 (Bezpečné vypnutí OS / Graceful Shutdown):* Využití synchronního volání `vyšli zprávu [...] a čekej` pro řízení 3fázového vypnutí systému (ukončení aplikací ➔ zápis cache z RAM na disk ➔ ACPI signál odpojení napájení).
      - *Úloha 5 (Digitální stopky s řízením stavů):* Reakce na zprávy `start`, `stop`, `reset`. Část A: měření celých sekund. Část B: rozšíření na formát minut a sekund.
      - *Úloha 6 (Architektura Klient–Server, API a Databáze):* Rozfázovaný projekt: Fáze 1 (příkaz `vrat cas` ➔ zpráva `vrat cas a čekej` ➔ server nastaví proměnnou `odpoved_serveru`, ošetření chyby „Neznámý příkaz“), Fáze 2 (výpočetní služba `obsah kruhu` s předáním argumentu v proměnné `parametr` ➔ výsledek v `odpoved_serveru`), Fáze 3 (databázová služba `uloz` ➔ uložení proměnné `parametr` do lokálního seznamu `databaze` na serveru a návrat potvrzení do `odpoved_serveru`).
      - *Úloha 7 (Grafická kalkulačka se seznamem):* Komplexní syntetický projekt. Tlačítka číslic (skládání čísla do proměnné `aktualni_vstup`), operátory `+` a `-` (ukládání čísel a znamének do seznamu `vyraz`), tlačítko `=` (vysílá `vyhodnot a čekej`), kocour analyzuje operátor na 2. pozici seznamu a vypočítá výsledek mezi položkami 1 a 3.
    - **Registrace a navigace:** Přidána karta Lekce 7 (`#scr7`) do `app/specializovana/programovani/scratch/page.tsx` a lekce zaregistrována do `registry/lessons/prg1ScratchLessons.ts` s plnou vzdělávací cestou pro SŠ.

41. **Didaktická revize a zjednodušení ŠVP pro Operační systémy 1 (OSS 1 pro ČŠI a InspIS):**
    - Proveden detailní audit kurikula 1. ročníku SŠ (OSS 1 – 66 h, kód oboru 18-20-M/01 Informační technologie) s cílem odstranit příliš akademické, mikro-specifické nebo technologicky zastaralé požadavky a nahradit je nadčasovými, didakticky vhodnými formulacemi.
    - **7 klíčových kurikulárních úprav v OSS 1:**
      1. *Ochranné kruhy a licence (Blok 1):* Odstraněno akademické dělení x86 kruhů `Ring 0` a `Ring 3` a historické licence `OEM / Retail`. Nahrazeno obecným principem *privilegovaného vs. neprivilegovaného režimu procesoru* a *moderními licenčními modely (vázané digitální licence, předplatné, multilicence, open-source)*.
      2. *Správa disků a nevratné mazání (Blok 2):* Odstraněn zastaralý požadavek na přepis sektorů nulami (který je na moderních NVMe/SSD technologicky nevhodný kvůli Wear Leveling) a striktní vazba na GPT. Nahrazeno *bezpečným smazáním metadat vs. bezpečnou skartací dat podle typu média (HDD vs. SSD / ATA Secure Erase)* a *moderními tabulkami oddílů v součinnosti s UEFI*.
      3. *Procesy a správa paměti (Blok 3):* Odstraněn vysokoškolský deskriptor `PCB`, rodičovský `PPID` a teoretické sdílení adresního prostoru vláken. Ponechán srozumitelný koncept *program na disku vs. běžící proces v RAM*, identifikátor *PID* a didaktický *význam vláken pro využití vícejádrových CPU a plynulost uživatelského rozhraní*.
      4. *Příkazový řádek a skriptování (Blok 5):* Vyřazeny archaické a nepřehledné konstrukce dávkových souborů `.bat` (`for`, `goto`, `call`, `errorlevel`). Těžištěm zůstala *správa souborů, roury, filtry a jednoduché přehledné dávkové skripty pro údržbu a zálohování*.
      5. *Správa software a balíčkovače (Blok 7):* Odstraněn zbytečně specifický požadavek na *export a import konfiguračních manifestů JSON*. Nahrazeno praktickou kompetencí *vyhledávání, instalace a hromadného upgradu softwaru z příkazové řádky*.
      6. *Plánovač úloh a systémové účty (Blok 8):* Odstraněna konfigurace spouštění úloh pod speciálním účtem `SYSTEM` (která v 1. ročníku vede k bezpečnostním chybám). Nahrazeno *konfigurací plánovaných akcí a časových/událostních spouštěčů*.
      7. *Lokální sítě a směrovače (Blok 9):* Odstraněn rizikový požadavek na *fyzický tovární reset routeru*. Nahrazeno *praktickou webovou administrací SOHO routeru, zabezpečením Wi-Fi (WPA2/WPA3) a principem oddělené sítě pro hosty (Guest network)*.
    - **Synchronizované soubory:** [`doc/curriculum/OSS1.md`](curriculum/OSS1.md), [`doc/curriculum/SVP_INSPIS.md`](curriculum/SVP_INSPIS.md), [`registry/curriculum/svp/svpOssData.ts`](../registry/curriculum/svp/svpOssData.ts), [`registry/curriculum/thematic-plans/ops1Plan.ts`](../registry/curriculum/thematic-plans/ops1Plan.ts), aktivní tabule [`doc/plan.md`](plan.md) i dedikovaný plán [`doc/plans/PLAN_OSS1.md`](plans/PLAN_OSS1.md).

42. **Didaktická revize a zjednodušení ŠVP pro Operační systémy 2 (OSS 2 pro ČŠI a InspIS):**
    - Proveden detailní audit kurikula 2. ročníku SŠ (OSS 2 – 66 h, kód oboru 18-20-M/01 Informační technologie) se zaměřením na odstranění akademického žargonu, nerealistických forenzních konceptů a zastaralých administrativních nástrojů.
    - **7 klíčových kurikulárních úprav v OSS 2:**
      1. *Terminologie bezpečnosti a auditu (Blok 2):* Akademické výrazy *„forenzní audit procesů“* a *„forenzní vyšetřování / vyčištění“* nahrazeny didakticky přiměřeným **„bezpečnostním auditem a inspekcí procesů“** a **„detekcí a odstraněním nežádoucího softwaru“**.
      2. *Systémový registr a spouštění po startu (Blok 2):* Odstraněny interní akademické pojmy *„persistence útoků“* a *„soubory úlů (Hives), Winlogon klíče“*. Zobecněno na **„mechanismy automatického spouštění aplikací po startu systému a kontrolu klíčů registru“**.
      3. *Správa aktualizací a zranitelnosti (Blok 2):* Vyřazena příliš pokročilá teorie *„0-day zranitelností“* (přesunuta do kybernetické bezpečnosti ve 3. ročníku). Zaměřeno na praktickou **„správu systémových aktualizací, instalaci bezpečnostních záplat a hromadný upgrade aplikací (CLI / správce balíčků)“**.
      4. *Zpráva o incidentu bez korporátního žargonu (Blok 2):* Nahrazen korporátní pojem *„Incident Response Report“* a neformální označení *„Mini-CTF“* oficiální didaktickou formulací **„řešení simulovaného bezpečnostního incidentu na stanici (izolace, odstranění škůdce a sepsání technického protokolu o zásahu)“**.
      5. *Posílení PowerShellu na úkor grafické konzole MMC (Blok 3):* Zredukována detailní teorie zastarávající konzole `mmc.exe` (autorský režim a sestavování snap-inů do `.msc`) a uvolněný časový prostor alokován pro **praktické skriptování v PowerShellu (objektové roury, cmdlety a stavové reporty)**.
      6. *Odstranění archaického `sc.exe` a zápisu do registru (Blok 3):* Vyřazen zastaralý příkaz `sc.exe` ve prospěch moderních nativních cmdletů (`Get-Service`, `Set-Service`, `Restart-Service`). Skriptování zaměřeno na **správu procesů, služeb, souborového systému a generování HTML/CSV reportů**.
      7. *Vyčištění protokolových a síťových detailů (Blok 4):* Odstraněna čísla portů (445 pro SMB, 3389 pro RDP) a hluboké rozbory protokolu Kerberos. Ponechány čisté klientské kompetence: **sdílení složek v LAN (SMB), kombinovaná efektivní práva, vzdálená plocha (RDP), připojení klientské stanice do podnikové domény a centrální uplatňování skupinových politik (GPO – restrikce USB, zásady hesel)**.
    - **Synchronizované soubory:** [`doc/curriculum/OSS2.md`](curriculum/OSS2.md), [`doc/curriculum/SVP_INSPIS.md`](curriculum/SVP_INSPIS.md), [`registry/curriculum/svp/svpOssData.ts`](../registry/curriculum/svp/svpOssData.ts), [`registry/curriculum/thematic-plans/ops2Plan.ts`](../registry/curriculum/thematic-plans/ops2Plan.ts) a [`doc/plans/PLAN_OSS2.md`](plans/PLAN_OSS2.md).

43. **Didaktická revize a zjednodušení ŠVP pro Operační systémy 3 (OSS 3 pro ČŠI a InspIS):**
    - Proveden detailní audit kurikula 3. ročníku SŠ (OSS 3 – 66 h, kód oboru 18-20-M/01 Informační technologie), který završuje tříletou osu výuky operačních systémů přechodem na headless Linux, Bash, Git a týmový infrastrukturní projekt.
    - **5 klíčových kurikulárních úprav v OSS 3:**
      1. *Odstranění vojensko-korporátního žargonu (Blok 3):* Ochranná známka a termín *„Cyber Kill Chain“* nahrazeny srozumitelnou fázovou anatomií **„fáze a principy kybernetického útoku (průzkum, zneužití zranitelnosti, průnik, eskalace oprávnění a zahlazení stop)“**.
      2. *Etický a defenzivní rámec auditu hesel (Blok 3):* Odstraněny formulace evokující ofenzivní útoky a lámání hesel nástroji třetích stran. Nahrazeno **„auditem síly a odolnosti hesel (význam kryptografických solí, odolnost vůči slovníkovým útokům a zásady bezpečné autentizace)“**.
      3. *Harmonizace týmových procesů v Gitu s předmětem Programování (Blok 4):* V souladu s úpravami v PVH 4 byl vyčištěn specifický agilní žargon (*Pull Requesty, Code Review, metodika Kanban*). Nahrazeno **„týmovou spoluprací prostřednictvím vzdálených repozitářů, vzájemnou revizí konfiguračních změn a přehledným plánováním úkolů na týmové nástěnce (sledování stavu, rozdělení rolí v týmu)“**.
      4. *Závěrečný projekt – odstranění zavádějícího pojmu „před odbornou komisí“ (Blok 4):* Změněno z maturitně znějícího *„před odbornou komisí“* na realistické **„představení funkčního řešení a ústní technická obhajoba projektu před vyučujícím a třídou“**.
      5. *Technologická neutralita serverových služeb v ŠVP (Blok 2):* V oficiálním ŠVP pro ČŠI nahrazeny konkrétní produktové názvy nadčasovými formulacemi: **„webový server se šifrovaným protokolem HTTPS“** a **„sdílení souborů v heterogenní síti mezi Linuxem a stanicemi Windows“**.
    - **Synchronizované soubory:** [`doc/curriculum/OSS3.md`](curriculum/OSS3.md), [`doc/curriculum/SVP_INSPIS.md`](curriculum/SVP_INSPIS.md), [`registry/curriculum/svp/svpOssData.ts`](../registry/curriculum/svp/svpOssData.ts), [`registry/curriculum/thematic-plans/ops3Plan.ts`](../registry/curriculum/thematic-plans/ops3Plan.ts) a [`doc/plans/PLAN_OSS3.md`](plans/PLAN_OSS3.md).

44. **Synchronizace webových osnov podkapitol a tematického plánu pro OSS 3 na webu IntLab:**
    - Všechny webové stránky podkapitol OSS 3 (`/specializovana/operacni-systemy-3/*`) a studentská stránka tematického plánu byly plně synchronizovány s novým schváleným zněním ŠVP.
    - **Úpravy v centrálním registru osnov (`registry/curriculum/outlines/oss3Outlines.ts`):**
      - `GT4` (*Týmová práce a vzdálené repozitáře*): Přepracováno z firemního žargonu na *práci se vzdálenými repozitáři, sdílení větví (`push / fetch / merge`), vzájemnou revizi skriptů a koordinaci v týmu*.
      - `KB1` (*Anatomie kybernetického útoku*): Nahrazen proprietární *Cyber Kill Chain* obecnou didaktickou strukturou 5 fází útoku (*průzkum, zneužití zranitelnosti, průnik, eskalace oprávnění a zahlazení stop*).
      - `KB5` (*Audit síly hesel a hashování v Linuxu*): Vyřazeny formulace o lámání hesel cizími utilitami; zaměřeno na *kryptografické haše, význam soli (`salt`), odolnost vůči slovníkovým útokům a bezpečné zásady autentizace*.
      - `KB6` (*Praktické zabezpečení a hardening serveru*): Strukturováno jako komplexní studentský hardening (*firewall UFW / nftables, prevence brute-force přes Fail2ban, SSH klíče, zákaz přímého přihlášení roota a minimální útočná plocha*).
      - `TM1` (*Plánování infrastrukturního projektu*): Vyčištěn specifický Kanban; zaměřeno na *přehlednou týmovou nástěnku, rozdělení rolí v týmu a strukturovaný rozpad systémových požadavků*.
      - `TM3` (*Technická prezentace a obhajoba projektu*): Odstraněna maturitní formulace „před odbornou komisí“; nahrazeno *představením funkční infrastruktury a ústní technickou obhajobou před vyučujícím a spolužáky*.
    - **Synchronizace studentského tematického plánu (`app/specializovana/operacni-systemy-3/tematicky-plan/page.tsx`):**
      - Upraveny odpovídající řádky 33týdenního plánu (týdny 22, 23, 26, 31, 33) tak, aby tabulka na frontendu 1:1 odpovídala kurikulu v `ops3Plan.ts`.

45. **Kurikulární revize OSS 2 a zavedení OpenSSH ve Windows 11 (Varianta B):**
    - Provedena kompletní harmonizace kurikula pro 2. ročník SŠ (OSS 2 – 66 h, obor 18-20-M/01 Informační technologie) a synchronizace webu s novým ŠVP pro ČŠI a InspIS.
    - **Zachování integrity:** Plně zachován obsah celého 1. bloku (Zálohování) i hotových interaktivních kapitol 2. bloku (BZ1 Malware, BZ2 Procesy a certifikáty, BZ3 Registr a persistence).
    - **Revidovaná témata v Bloku 2 (Bezpečnost):**
      - Název bloku sjednocen na *„Bezpečnost koncových zařízení, inspekce a audit“* (odstraněn akademický výraz *forenzní analýza*).
      - `BZ8`: Změněno na *„Správa systémových aktualizací a bezpečnostní záplaty“* (teorie 0-day exploitů vyřazena jako předčasná, zařazena až do 3. ročníku).
      - `BZ9`: Vyčištěn pojem „etický hacker“ a simulace přejmenována na *Detektor phishingu*.
      - `BZ10`: Přejmenováno na *„Řešení bezpečnostního incidentu a protokol o zásahu“*, odstraněn herní a korporátní žargon (*Mini-CTF, Incident Response Report, flagy*).
    - **Časová restrukturalizace Bloku 3 a Bloku 4 (Zavedení OpenSSH ve Windows 11):**
      - V Bloku 3 (Služby a PowerShell) byla dotace konzole MMC (PK2) redukována ze 4 h na 2 h (celkem Blok 3 = 16 h). Z témat PK1 byl vyřazen archaický příkaz `sc.exe` ve prospěch nativních cmdletů PowerShellu.
      - Uvolněné 2 hodiny byly alokovány do Bloku 4 (celkem Blok 4 = 20 h) pro novou samostatnou podkapitolu **AD3: Konzolová vzdálená správa přes OpenSSH ve Windows 11** (nativní `ssh` klient ve Windows Terminalu, aktivace volitelné systémové služby `sshd` ve Windows 11, konfigurace firewallu pro port 22, autorizace účtů a vzdálená práce v PowerShellu). Tím vznikl didaktický most mezi grafickým RDP ve 2. ročníku a Linuxem ve 3. ročníku.
      - Následující podkapitoly v Bloku 4 byly přečíslovány na AD4 až AD7 a z konceptu domény byl vyčištěn protokol Kerberos.
    - **Synchronizované soubory:**
      - Kurikulum a ŠVP: [`doc/curriculum/OSS2.md`](curriculum/OSS2.md), [`doc/curriculum/SVP_INSPIS.md`](curriculum/SVP_INSPIS.md), [`registry/curriculum/svp/svpOssData.ts`](../registry/curriculum/svp/svpOssData.ts), [`registry/curriculum/thematic-plans/ops2Plan.ts`](../registry/curriculum/thematic-plans/ops2Plan.ts), [`doc/plans/PLAN_OSS2.md`](plans/PLAN_OSS2.md) a aktivní tabule [`doc/plan.md`](plan.md).
      - Webové osnovy a routy: [`registry/curriculum/outlines/oss2Outlines.ts`](../registry/curriculum/outlines/oss2Outlines.ts), [`app/specializovana/operacni-systemy-2/tematicky-plan/page.tsx`](../app/specializovana/operacni-systemy-2/tematicky-plan/page.tsx) a nová stránka [`app/specializovana/operacni-systemy-2/active-directory/ssh-windows/page.tsx`](../app/specializovana/operacni-systemy-2/active-directory/ssh-windows/page.tsx).

46. **Synchronizace tematického plánu Zálohování (Blok 1) s reálným obsahem na webu (Řešení A):**
    - Odstraněn zastaralý relikt „Wargame 1“ z 1. týdne tematického plánu a narovnán týdenní rozpis přesně podle 5 plnohodnotných hotových kapitol na webu:
      1. Týden 1: *Úvod do zálohování a oborové pravidlo 3-2-1* (`/zalohovani/uvod`)
      2. Týden 2: *Manuální záloha a skriptování v CLI – robocopy* (`/zalohovani/manualni`)
      3. Týden 3: *Systémové nástroje ve Windows a stínové kopie VSS* (`/zalohovani/system`)
      4. Týden 4: *Cloudová synchronizace vs. nezávislá neměnná záloha* (`/zalohovani/cloud`)
      5. Týden 5: *Automatizované zálohování jako systémová služba s šifrováním – Cobian Reflector* (`/zalohovani/cobian`)
    - Dosažena absolutní 100% shoda všech kapitol 1. bloku (Zálohování) i 2. bloku (Bezpečnost) mezi ŠVP, tematickým plánem a webem portálu IntLab (všech 15 témat sedí 1:1) bez zásahu do funkčního obsahu lekcí.

47. **Harmonizace kurikula a tematického plánu OSS 1 (1. ročník SŠ) na 66 h bez zásahu do funkčního obsahu:**
    - **Nedotknutelnost funkčního obsahu:** Žádná z hotových kapitol 1. semestru (Hardware, Von Neumann, RAM, Úvod, Evoluce, Architektura, Virtualizace, Souborové systémy 1–6, Boot proces, Procesy 1–5, Kvíz rozbor, Test01) nebyla měněna. Všechny existující simulátory a výkladové texty zůstaly 100% zachovány.
    - **Sjednocení hodinové dotace a týdnů:**
      - Datový registr [`registry/curriculum/thematic-plans/ops1Plan.ts`](../registry/curriculum/thematic-plans/ops1Plan.ts) byl přepracován z nekonzistentních 72 h (35 týdnů) na přesných **66 h (33 týdnů)** rozdělených do 10 tematických bloků, čímž vznikla 100% shoda s oficiálním ŠVP InspIS a klientskou tabulkou na [`app/specializovana/operacni-systemy-1/tematicky-plan/page.tsx`](../app/specializovana/operacni-systemy-1/tematicky-plan/page.tsx).
    - **Didaktická kultivace osnov budoucích kapitol (`registry/curriculum/outlines/oss1Outlines.ts`):**
      - `OSS1_DEVICES`: Nahrazen mikrodetail *Ring 0 vs. Ring 3* obecným a srozumitelným konceptem *režimu jádra procesoru (Kernel mode) vs. uživatelského prostoru*.
      - `OSS1_SCHEDULER`: Odstraněno nadbytečné zdůrazňování spouštění pod účtem *SYSTEM*; nahrazeno obecným konceptem *automatického běhu na pozadí nezávisle na přihlášení uživatele*.
      - `OSS1_CLI`: Vyřazen archaický špagetový příkaz `goto` a proměnná `%ERRORLEVEL%`; zaměřeno na *strukturované větvení skriptů, podmínky `if`, cykly `for` a ošetření chyb*.
      - `OSS1_NETWORKS`: Odstraněna zmínka o hardwarovém resetu tlačítkem; podkapitola zaměřena na *uvedení routeru do výchozího stavu, webovou administraci a konfiguraci SOHO Wi-Fi*.
    - **Aktivní správa plánů:** Aktivní plánovací tabule [`doc/plan.md`](plan.md) byla přepnuta na OSS 1 se stavem 100% harmonizace kurikula.

48. **Kompletní nahrání harmonizovaného ŠVP InspIS pro Operační systémy (OSS 1–3) do oficiálního DOCX dokumentu na Google Disku:**
    - Zpracován originální dokument školy `Operační systémy a software V2.docx` (ID: `1H8iovN3GKG0SQGct3fgwuHGboMFQn9Hf`).
    - **Zachování 100% formátování InspIS:** Využit osvědčený OpenXML pipeline zachovávající původní styly, šířky sloupců, barvy ohraničení, odsazení buněk i typografii.
    - **Plné zavedení všech 3 ročníků (3 × 66 h = 198 hodin):**
      - **1. ročník (OSS 1 – 66 h):** Všech 10 tematických bloků rozepsaných do 28 řádků (od Von Neumanna a disků po skriptování a LAN), opravena chybná původní dotace (z 64 na 66 h).
      - **2. ročník (OSS 2 – 66 h):** Všech 4 tematických celků (15 řádků) včetně zařazení nové podkapitoly *OpenSSH ve Windows 11* v Bloku 4 a redukce MMC na 2 h.
      - **3. ročník (OSS 3 – 66 h):** Všech 5 tematických celků (19 řádků) od architektury Linuxu přes sítě/služby až po kybernetickou bezpečnost, Git a týmový projekt.
      - **Vyčištění nepřiřazených RVP:** Z 26 nepřiřazených výstupů byly všechny výstupy pro OS a sítě přiřazeny do odpovídajících ročníků; v tabulce zbylo pouze 7 výstupů, které věcně náleží jiným předmětům (kancelářské balíky, prezentační software apod.).
    - **Ověření a nasazení:** Dokument byl zvalidován a nahrán přímo do Google Dokumentu přes `gdrive mutate update`. Live kontrola struktury (`gdocs readonly structure`) potvrdila 100% shodu tabulek.
    - **Okamžitá kultivace formulací projektu v OSS 3:**
      - Původní strojená formulace *„navrhne a zprovozní komplexní smíšenou infrastrukturu propojující servery a klientské stanice... obhájí technické řešení infrastruktury před vyučujícím a třídou“* byla ve všech souborech i v DOCX na Google Disku zlidštěna a zpřesněna na:
        - *„propojí klientskou stanici Windows se serverem Linux v lokální síti“*
        - *„nakonfiguruje sdílení dat, ověří funkčnost zálohování a předvede funkční řešení vyučujícímu“*.
      - Synchronizováno v [`doc/curriculum/OSS3.md`](curriculum/OSS3.md), [`doc/curriculum/SVP_INSPIS.md`](curriculum/SVP_INSPIS.md), [`registry/curriculum/svp/svpOssData.ts`](../registry/curriculum/svp/svpOssData.ts), [`registry/curriculum/thematic-plans/ops3Plan.ts`](../registry/curriculum/thematic-plans/ops3Plan.ts) i v live dokumentu na Google Disku.

49. **Integrace RVP výstupů pro Webového klienta (BZ9) a Plánovací software do OSS 1–3 a Google DOCX:**
    - **Přiřazení výstupu pro webového klienta:**
      - Výstup RVP *„nakonfiguruje webového klienta podle požadavků a potřeb“* byl začleněn do 2. ročníku (OSS 2 – Blok 2 Bezpečnost koncových zařízení).
      - Téma **BZ9** bylo aktualizováno na **Webový klient, ochrana identity a obrana proti phishingu** (konfigurace a zabezpečení prohlížeče, certifikáty, správci hesel, vícefaktorové ověřování MFA a obrana proti phishingu). Hodinová dotace zůstala 100% zachována (2 h) bez nutnosti cokoliv škrtat.
    - **Přiřazení výstupů pro plánovací software:**
      - Výstupy RVP *„orientuje se v možnostech výběru plánovacího software“* a *„používá pokročilé funkce plánovacího software“* byly přiřazeny k systémovému plánování úloh:
        - V OSS 1 k Bloku 8 (*Správa hardware, ovladače a plánování úloh – Task Scheduler*).
        - V OSS 3 k Bloku 2 (*Linux sítě a automatizace – cron*) a Bloku 4 (*týmová organizace úkolů – Kanban*).
    - **Vyčištění nepřiřazených RVP výstupů:** V tabulce nepřiřazených výstupů zbyly pouze 4 položky, které náleží jiným předmětům (prezentace, chyby v datech / databáze, návrh IS, doporučovací algoritmy).
    - **Export a nasazení:** Všechny kurikulární databáze, klientské stránky i živý Google Dokument `Operační systémy a software V2.docx` (ID: `1H8iovN3GKG0SQGct3fgwuHGboMFQn9Hf`) byly plně synchronizovány.

50. **Přerozdělení hodin v OSS 3: zkrácení kyberbezpečnosti a posílení Linuxu (3 x 66 h beze změny):**
    - **Důvod:** Linux od nuly je pro běžného žáka nejnáročnější část 3. ročníku; samostatný předmět kyberbezpečnosti ve 4. ročníku v podkladech neexistuje, proto nebyla odebrána celá, ale zkrácena.
    - **Blok 3 Kyberbezpečnost: 12 h ➔ 6 h (3 témata):** (1) průzkum sítě Nmap + CVE + zákonné meze, (2) ochrana hesel: hashe, sůl a slovníkové testy (sloučení dvou témat), (3) reakce na incident. Vyřazeno: samostatné téma právní rámec / NIS 2, analýza provozu ve Wiresharku, samostatný audit hesel (routy pravo-a-utok, wireshark, slovnikove-utoky odstraněny).
    - **Uvolněných 6 h pro Linux:** Blok 1 16 ➔ 20 h (FHS a terminál 2 ➔ 4 h, POSIX práva 2 ➔ 4 h), Blok 2 16 ➔ 18 h (Bash podmínky, cykly a zálohování 2 ➔ 4 h). Nové hodiny jsou procvičovací (samostatné úlohy), žádné nové téma.
    - **Nové rozložení OSS 3:** 20 + 18 + 6 + 18 + 4 = 66 h; týdny 1–10, 11–19, 20–22, 23–31, 32–33.
    - **Synchronizováno:** ops3Plan.ts, oss3Outlines.ts, svpOssData.ts, SVP_INSPIS.md, OSS3.md, PLAN_OSS3.md, tematický plán OSS 3 na webu a Google DOCX.


51. **Didaktická optimalizace Gitu a týmového projektu v OSS 3 (66 h zachováno):**
    - **Didaktický kontext:** Studenti již znají Python z programování (PRG 1–3). Git a projekt se v OSS 3 nebudou učit na abstraktní stavbě obří infrastruktury, ale přímo na praktickém správcovském Python nástroji (např. automatický monitoring serveru / zálohovací skript) s nasazením na Linux server přes cron.
    - **Zkrácení Bloku 4 (Git a správa kódu) z 18 h na 12 h:**
      - GT1: Principy verzování, tři zóny Gitu a commit na Python projektu (2 h) s konfigurací .gitignore pro Python.
      - GT2: Běžný pracovní cyklus, historie a bezpečný návrat git restore (2 h).
      - GT3: Větvení, slučování merge a řešení kolizí v Python kódu (2 h).
      - GT4: Vzdálené repozitáře (GitHub přes SSH), feature větve a revize přes Pull Request (2 h).
      - TM1: Plánování úkolů na Kanban nástěnce (GitHub Projects / Issues), vývoj a nasazení správcovského nástroje na Linux server (2 h).
      - TM2: Revize historie commitů, technická dokumentace README.md a ústní obhajoba projektu (2 h).
    - **Alokace uvolněných 6 hodin:**
      - **+2 hodiny do Bloku 2 (Linux sítě a služby, nyní 20 h):** přidána komplexní integrující praktická úloha správy služeb (Apache, Samba, automatizované zálohování s ověřením obnovy dat).
      - **+4 hodiny do Bloku 5 (Rezerva a syntéza, nyní 8 h):** zařazena komplexní praktická maturitní zkouška nanečisto (4 h) simulující reálné maturitní zadání správy OS a sítí na čas, plus komparace Windows vs. Linux (2 h) a rezerva (2 h).
    - **Výsledná struktura OSS 3:** 20 + 20 + 6 + 12 + 8 = **66 h** (týdny 1–10, 11–20, 21–23, 24–29, 30–33).
    - **Synchronizováno napříč celým projektem:**
      - Datové modely a osnovy: ops3Plan.ts, oss3Outlines.ts, svpOssData.ts.
      - Klientské stránky: pp/specializovana/operacni-systemy-3/tematicky-plan/page.tsx.
      - Kurikulární databáze: doc/curriculum/OSS3.md, doc/curriculum/SVP_INSPIS.md.
      - Google Drive: Vygenerován a aktualizován oficiální dokument Operační systémy a software V2.docx (ID: 1H8iovN3GKG0SQGct3fgwuHGboMFQn9Hf).
      - Kód ověřen přes 
px tsc --noEmit.

52. **Úprava názvu Bloku 5 v OSS 3 (obecný komplexní projekt bez zmínky o maturitě):**
    - Název Bloku 5 sjednocen na: **Závěrečná reflexe tříletého kurikula, komplexní projekt a rezerva** (8 h).
    - Z názvů a výstupů byla odstraněna přímá zmínka o maturitě, avšak **plně zachován formát komplexního praktického scénáře** (4 h, samostatné řešení integrovaného klientsko-serverového prostředí, správa služeb a diagnostika).
    - Synchronizováno: ops3Plan.ts, svpOssData.ts, pp/.../tematicky-plan/page.tsx, OSS3.md, SVP_INSPIS.md, oss_curriculum_spec.json a nahrán aktualizovaný DOCX na Google Drive.

53. **Odstranění vývoje správcovského nástroje z Bloku 4 v OSS 3 (66 h zachováno):**
    - V souladu s požadavkem byl z Bloku 4 kompletně vyřazen výstup * společně v týmu vyvine otestuje a nasadí správcovský nástroj...* i učivo o vývoji správcovského nástroje.
    - **Blok 4 (10 h):** Zaměřen čistě na verzovací dovednosti a týmovou organizaci práce (GT1: Tři zóny a commit, GT2: Pracovní cyklus a git restore, GT3: Větve a řešení konfliktů, GT4: Vzdálené repozitáře a Pull Requesty na GitHubu, TM1: Kanban nástěnka v GitHub Projects / Issues).
    - **Blok 5 (10 h):** Uvolněné 2 hodiny posílily závěrečný blok (Syntéza Windows vs. Linux 2 h, Závěrečný komplexní projekt správy systémů a sítí 6 h, Rezerva 2 h).
    - **Výsledná struktura OSS 3:** 20 + 20 + 6 + 10 + 10 = **66 h** (týdny 1–10, 11–20, 21–23, 24–28, 29–33).
    - Synchronizováno napříč všemi soubory (svpOssData.ts, ops3Plan.ts, oss3Outlines.ts, 	ematicky-plan/page.tsx, OSS3.md, SVP_INSPIS.md, oss_curriculum_spec.json) i v oficiálním DOCX na Google Disku.

54. **Přejmenování závěrečného bloku v OSS 3 na Komplexní projekt (bez slova rezerva v názvu):**
    - Název bloku upraven na: **5. Závěrečný komplexní projekt a reflexe tříletého kurikula** (10 h).
    - Z názvu bloku bylo zcela odstraněno slovo rezerva.
    - Synchronizováno: ops3Plan.ts, svpOssData.ts, tematicky-plan/page.tsx, OSS3.md, SVP_INSPIS.md, oss_curriculum_spec.json a nahráno do Google DOCX.

55. **Integrace ŠVP, RVP a tematických plánů pro Robotiku 1 (ROB 3) a Robotiku 2 (ROB 4):**
    - **Předměty:** Robotika 1 (3. ročník SŠ) a Robotika 2 (4. ročník SŠ), dotace 2 × 66 hodin ročně (2 hodiny týdně, 33 týdnů) pro obor 18-20-M/01 Informační technologie.
    - **Kurikulární profily (RVP/ŠVP):** Vytvořeny podrobné znalostní databáze [`doc/curriculum/ROB3.md`](curriculum/ROB3.md) a [`doc/curriculum/ROB4.md`](curriculum/ROB4.md) s napojením na RVP, očekávanými výstupy, klíčovými kompetencemi, mezipředmětovými vazbami a mapováním na IntLab.
    - **InspIS ŠVP datový model:** Vytvořen [`registry/curriculum/svp/svpRobData.ts`](../registry/curriculum/svp/svpRobData.ts) exportující `SVP_ROB_SHARED_INFO`, `SVP_ROB3_DATA` a `SVP_ROB4_DATA` (re-exportováno v `registry/curriculum/svpData.ts`).
    - **Tematické plány:** Vytvořen [`registry/curriculum/thematic-plans/robPlan.ts`](../registry/curriculum/thematic-plans/robPlan.ts) exportující `ROB3_THEMATIC_PLAN` a `ROB4_THEMATIC_PLAN`, registrováno v `registry/curriculum/thematicPlans.ts`.
    - **Webové stránky na portálu IntLab:**
      - Robotika 1 (3. ročník): [`/specializovana/robotika-3/tematicky-plan`](file:///d:/Skola/Vimperk/Aplikace%20Informatika/IntLab/app/specializovana/robotika-3/tematicky-plan/page.tsx) s interaktivním přepínáním mezi tematickým plánem a InspIS ŠVP.
      - Robotika 2 (4. ročník): [`/specializovana/robotika-4/tematicky-plan`](file:///d:/Skola/Vimperk/Aplikace%20Informatika/IntLab/app/specializovana/robotika-4/tematicky-plan/page.tsx) s interaktivním přepínáním mezi tematickým plánem a InspIS ŠVP.
    - **Aktivní plánovací tabule:** `doc/plan.md` přepnut na aktivní vývoj *Robotika a vestavěné systémy (ROB 3 & ROB 4)* v souladu s Pravidlem 12.
    - **Ověření:** TypeScript kompilace `npx tsc --noEmit` úspěšná bez chyb.

56. **Rekalibrace ŠVP a tematických plánů Robotiky podle oficiálního vzorového ŠVP:**
    - **Příčina a podklad:** Uživatel dodal oficiální schválené znění ŠVP pro Robotiku (10 tematických celků, 66 h) a exportovali jsme z Google Disku dokument *„Robotika, AI a IoT v Pythonu“*. Zohledněno softwarové zaměření školy (žáci programují výhradně v textovém Pythonu/MicroPythonu, žádné bloky, žádná abstraktní těžká matematika jako PID, IMU fúze či dead reckoning).
    - **Struktura ROB 3 (3. ročník, 66 h):**
      - 1. Úvod do robotiky (2 h – architektura, senzory, aktuátory, bezpečnost).
      - 2. Mikrokontroléry a programování robotických systémů (12 h – micro:bit v2, GPIO, stavový automat v Pythonu).
      - 3. Senzory a zpracování dat (10 h – digitální/analogové čtení, ultrazvuk, IR linka, filtrace šumu).
      - 4. Řízení motorů a pohyb robotu (8 h – Cutebot, DC motory, PWM, jízda po čáře, manévry).
      - 5. Autonomní robotika (6 h – stavové řízení Cutebota, vyhýbání se překážkám, řešení bludiště).
      - 6. 3D modelování a konstrukce pro robotiku (6 h – návrh v Tinkercadu/Onshape, slicování pro Prusa MINI, tisk držáku či nárazníku).
      - 7. Internet věcí a komunikace robotických zařízení (6 h – IoT sada, senzory prostředí, OLED displej, odesílání telemetrie).
      - 8. Robotika a umělá inteligence (4 h – SmartLens AI kamera, rozpoznávání barev a AprilTags v Pythonu).
      - 9. Závěrečný robotický projekt (10 h – týmový vývoj a integrace podvozku Cutebot s IoT/kamerou/3D dílem).
      - 10. Prezentace a obhajoba projektu (2 h – živá demonstrace jízdy a obhajoba kódu).
    - **Struktura ROB 4 (4. ročník, 66 h):**
      - Blok 1: Pokročilá autonomní mobilní robotika – VEX AIM všesměrová aréna (28 h – 3kolový všesměrový podvozek, Omni kola, VEXcode Python API, senzory vzdálenosti a nárazu, elektromagnet pro sběr puků, herní strategie).
      - Blok 2: Průmyslová robotika a manipulace – 6-osé rameno KUKA (12 h – přesně 6 dvouhodinovek: bezpečnost, nouzové zastavení, pojezd ručně přes smartPAD Jogging, souřadné systémy WORLD a TOOL, Teach-In záznam bodů trajektorie, manipulační cyklus Pick & Place).
      - Blok 3: Závěrečný inženýrský projekt a obhajoba (26 h – volitelná specializace na libovolné školní platformě: Cutebot + IoT + AI, VEX AIM nebo KUKA).
    - **Synchronizace kódu:** Aktualizovány soubory `ROB3.md`, `ROB4.md`, `svpRobData.ts` (bloky `rob3-b1`..`rob3-b10` a `rob4-b1`..`rob4-b3`), `robPlan.ts`, obě stránky `tematicky-plan/page.tsx`, `PLAN_ROB.md` a `doc/plan.md`.
    - **Ověření:** TypeScript kompilace `npx tsc --noEmit` úspěšná bez chyb.

57. **Dokončení sjednoceného ŠVP, tematických plánů a kapitol Robotiky (ROB 3 & ROB 4):**
    - **Pedagogická koncepce a neutralita ŠVP:**
      - ŠVP byl v souladu s akreditačními standardy formulován technologicky neutrálně bez názvů konkrétních stavebnic, bez specifických termínů („vícesměrový“, „elektromagnetický záchyt“), rozdělen do 3 ucelených tematických celků na ročník (ROB 3: Mikrokontroléry a IoT 12 h, Autonomní mobilní podvozky 12 h, Pokročilá mobilní robotika a počítačové vidění 42 h = 66 h; ROB 4: Robotické mechanismy a manipulační technika 28 h, Průmyslová robotika a víceosé manipulátory 12 h, Projekt 26 h = 66 h).
      - Do 3. ročníku zařazen VEX AIM bezprostředně po Cutebotovi (oba jsou hotoví roboti bez nutnosti zdržování mechanickou montáží), VEX IQ přesunut do 4. ročníku k motorizovaným chapadlům v přímé návaznosti na průmyslové 6-osé rameno KUKA.
      - V IoT doplněn přenos telemetrických dat do webového rozhraní.
    - **Sjednocení UI a odebrání didaktického rozboru:**
      - V `registry/curriculum/schools/defaultSchool.ts` byl z konfigurace `rob3` i `rob4` kompletně odebrán didaktický rozbor (`analysis`), čímž stránky Robotiky získaly identický čistý vzhled jako OSS a PVH.
      - V `components/curriculum/DynamicSubjectHub.tsx` povolena podpora pro `rob3` a `rob4` v horní liště i přidána sjednocená spodní akční lišta pro přístup k Tematickému plánu a ŠVP.
    - **Implementace kapitol a placeholderů:**
      - Vytvořeny rozcestníky kapitol `DynamicSubchapterHub` a zavedeny placeholder stránky všech podkapitol s komponentou `LessonPlaceholderShell` pro 3. i 4. ročník.
    - **Synchronizováno:** `defaultSchool.ts`, `svpRobData.ts`, `robPlan.ts`, `tematicky-plan/page.tsx` (ROB 3 i ROB 4), `ROB3.md`, `ROB4.md`, `PLAN_ROB.md`, `plan.md`.
    - **Ověření:** TypeScript kompilace `npx tsc --noEmit` úspěšná bez chyb.

58. **Export oficiálního InspIS ŠVP dokumentu Robotiky do DOCX a synchronizace na Google Drive:**
    - **Cíl a zdrojová šablona:** Uživatel dodal odkaz na Google Drive soubor `Robotika V2.docx` (ID: `1-aAQ_PEVN_nGyEuXgg2Q4KTE410yttVS`). Původní soubor obsahoval pouze prázdný formulář s titulkem `Robotika (začátečník)` a nevyplněnou tabulku hodinové dotace a profilu předmětu bez učebních osnov.
    - **Automatizovaný generátor:** Vytvořen generátor specifikace `tools/curriculum-docx/generate_rob_spec.py` a sestavovač OpenXML `tools/curriculum-docx/build_updated_rob_docx.py`.
    - **Vyplněné součásti:**
      - **Titulek dokumentu:** Opraven z `Robotika (začátečník)` na `Robotika`.
      - **Tabulka 0 (Hodinová dotace):** Nastaveny hodiny 3. ročník: 2 h (volitelný), 4. ročník: 2 h (volitelný), celkem 4 h týdně (2× 66 hodin).
      - **Tabulka 1 (Profil předmětu):** Vyplněny buňky Název předmětu (`Robotika`), Oblast (`Odborné vzdělávání`), Charakteristika předmětu, Obsahové, časové a organizační vymezení, Integrace předmětů a Způsob hodnocení žáků přesně dle `SVP_ROB_SHARED_INFO`.
      - **Tabulka 2 & 3 (Učební osnovy 3. a 4. ročníku):** Přenese 3 schválené technologicky neutrální bloky pro každý ročník (ROB 3: Mikrokontroléry a IoT 12 h, Autonomní mobilní podvozky 12 h, Pokročilá mobilní robotika a počítačové vidění 42 h; ROB 4: Robotické mechanismy a manipulační technika 28 h, Průmyslová robotika a víceosé manipulátory 12 h, Projekt 26 h) se sloupci RVP výstupy, ŠVP výstupy a Učivo se zachováním vertikálního slučování buněk dle InspIS specifikace.
      - **Tabulka 4 (Nepřiřazené RVP výstupy):** Všech 43 zbývajících nepřiřazených RVP výstupů z oboru 18-20-M/01 vygenerováno do závěrečné tabulky.
    - **Aktualizace na Google Disku:** Vygenerovaný soubor `tools/curriculum-docx/Robotika_V2_updated.docx` byl nahrán in-place přímo do souboru na Google Disku pomocí `gdrive mutate update 1-aAQ_PEVN_nGyEuXgg2Q4KTE410yttVS`.
    - **Ověření integrity:** Soubor byl validován pomocí python-docx knihovny (5 tabulek, 6 odstavců, správné počty řádků a sloupců bez narušení XML).

59. **Úprava formulací ŠVP Robotiky (odstranění procent teorie, dokumentace a semestrálního projektu):**
    - **Požadavek uživatele:**
      1. Odstranit explicitní poměr `20 % teorie a rozbor technických principů, 80 % ...` z vymezení předmětu.
      2. Odstranit všechny zmínky o technické dokumentaci z předmětu – ponechat čistě obecné projekty (dokumentace může být jejich součástí, ale není uváděna v kurikulu).
      3. Odstranit formulaci „semestrální projekt“ – nahradit čistě „závěrečný projekt“.
    - **Provedené změny:**
      - Vymezení předmětu (`scope`): zjednodušeno na praktický laboratorní charakter (programování, konstrukce, zapojování a testování) se závěrečným projektem ve 4. ročníku.
      - Hodnocení (`evaluation`) a klíčové kompetence: odebrány zmínky o technické dokumentaci.
      - Učební osnova 4. ročníku (Blok 3 Projekt): výstup ŠVP upraven na *„zdůvodní zvolená technická řešení a postup realizace“*, učivo na *„Příprava praktické demonstrace a ověření funkčnosti celku“*.
      - Tematický plán (`robPlan.ts`): podtéma upraveno na *„Dokončení, optimalizace a příprava demonstrace“*.
    - **DOCX & Google Drive:** Regenerována specifikace `rob_curriculum_spec.json`, sestaven DOCX `Robotika_V2_updated.docx` a proveden in-place update na Google Drive (`1-aAQ_PEVN_nGyEuXgg2Q4KTE410yttVS`).

60. **Implementace hodnoceného testu pro OSS 2 (Malware a správa procesů):**
    - **Zařazení v kurikulu:** Nová testová podkapitola v bloku Bezpečnost 1 zařazená bezprostředně za kapitolu *Správa procesů a digitální certifikáty* (`/specializovana/operacni-systemy-2/bezpecnost/test`).
    - **Komponenta a zabezpečení PINy:** Vytvořena komponenta `MalwareProcessTestWorksheet.tsx` postavená na šabloně `TestWorksheetShell`:
      - **Student PIN:** `ZAK2026` (odemčení zadání, hash `c65f8eccc82462d02bdcaa9dc5bba508baee2951c2a858fd4737b232ed45a04a`).
      - **Učitel PIN:** `OS2026` (odemčení vzorového řešení, hash `1315e5df74ae234ea7d73028d852847e6ef87634f0189016e86e1f23deb5034f`).
    - **Obsah 6 zjednodušených úloh (celkem 20 bodů, 25–30 minut) a sjednocení teorie BZ1/BZ2:**
      - **Úloha 1 (6 b):** Typologie malwaru (Virus, Červ, Trojan – u každého a) hostitelský soubor, b) akce uživatele, c) způsob šíření/maskování).
      - **Úloha 2 (3 b):** Třífázový filtr spuštění `.exe` ve Windows (popsat 3 fáze a co se v každé prověřuje).
      - **Úloha 3 (3 b):** Jak se malware v OS maskuje mezi běžnými procesy (3 znaky: název, cesta, CPU/RAM, síť, podpis).
      - **Úloha 4 (3 b):** Digitální certifikát spustitelného souboru (co je a jaké obsahuje údaje + co znamená, že chybí).
      - **Úloha 5 (2 b):** Nesoulad hashe při spuštění souboru (vypočtený hash nesouhlasí s hashem v digitálním podpisu).
      - **Úloha 6 (3 b):** Kontrola staženého souboru z internetu pomocí zveřejněné sekvence znaků s popiskem `SHA-256`.
      - **Sjednocení teorie (`ProcessTheoryTab.tsx`, `MalwareTheoryTab.tsx`):** Kapitola BZ2 přejmenována na *Správa procesů & Certifikáty*, sekce 4 zjednodušena na *Nástroje*, v Pilíři 2 zavedena čistá vizuální trojice s minimem textu (`Hash + Certifikát = Digitální podpis`) a doplněny vlastnosti Trojana v BZ1.
    - **Registrace:** Zařazeno do `defaultSchool.ts` (`isTest: true`, růžová karta `#TEST`), do `oss2Lessons.ts` a vytvořena routa v `app/specializovana/operacni-systemy-2/bezpecnost/test/page.tsx`.

61. **PVH 1 – Prohození a rozšíření úloh v kapitole Události a zprávy (`ScratchMessagesChapter`):**
    - **Didaktická gradace:** V kapitole *Události a zprávy* byla Grafická kalkulačka se seznamem přesunuta na pozici Úkolu 6.
      - **Úkol 6 (`msg-6`, `Kalkulacka.sb3`):** *Grafická kalkulačka se seznamem* v `MessagesTasks4to6.tsx` – přirozeně navazuje na předchozí práci se seznamy (Lekce 6) a ukazuje obousměrnou komunikaci: tlačítka plní seznam a posílají zprávu `vyhodnot a čekej` kocourovi.
    - **UI zmenšení v simulátoru žákovské knížky:** V `GradebookTasksPanel.tsx` byl kompaktně upraven panel misí (zmenšeno vertikální odsazení, písmo i input formuláře otázky).

62. **PVH 1 – Vytvoření úlohy Analogové hodiny (Úkol 7) a posun Klient – Serveru (Úkol 8):**
    - **Komponenta:** Vytvořen dedikovaný modul `MessagesTask7.tsx` pro *Analogové hodiny* a `MessagesTask8.tsx` pro *Architekturu Klient – Server*.
    - **Úkol 7 (`msg-7`, `AnalogoveHodiny.sb3`):** *Analogové hodiny (Taktování zprávami)*
      - Tři postavy: Vteřinová ručička (červená, tenká), Minutová ručička (modrá), Hodinová ručička (černá, silnější) se středem rotace v `x: 0, y: 0`.
      - **Důležité pravidlo kostýmů:** Kreslení ručičky od středového zaměřovacího křížku směrem doprava (výchozí rotace `90°` ve Scratchi; nastavením směru na `0` míří na 12 hodin).
      - **Zadání pro žáka (stručný a nenávodný základ):**
        - Pouze 3 body: Start (mezerník -> ručičky nahoru), Chod hodin (vteřinová obíhá a po 60 s posílá zprávu minutové; minutová po hodině posílá zprávu hodinové) a Vylepšení (plynulý posun hodinové ručičky po každé minutě).
        - Příprava kostýmů: kreslení od středu doprava, umístění na x: 0, y: 0.
        - Žádné nápovědy kódů, úhlů ani vzorců v zadání; veškeré blokové řešení je výhradně v učitelském režimu.
    - **Úkol 8 (`msg-8`, `KlientServer.sb3`):** *Architektura Klient – Server (API a databáze na pozadí)* v `MessagesTask8.tsx`.
    - **Ověření:** TypeScript kompilace `npx tsc --noEmit` úspěšná bez chyb.

63. **Informatika 9 (ZŠ) – Nová podkapitola Procvičování grafů (`GR4`, tiskový formát A4):**
    - **Zařazení v kurikulu:** Přidána 4. podkapitola `grafy-procvicovani` (`/informatika/grafy/procvicovani`, tag `GR4`, ikona `ClipboardList`, gradient `from-violet-500 to-purple-600`) do `defaultSchool.ts`, registrována v `zs9Lessons.ts` a doplněny ikony `ClipboardList` a `LineChart` do `iconRegistry.ts`.
    - **Koncepce (Print-First A4 bez vzorců – 1 úloha = 1 záložka, opakování pro rozstříhání):**
      - Každá z 10 úloh má vlastní záložku (`#1`–`#10` s barevným odlišením kategorie: zelená = sloupcové, modrá = spojnicové, oranžová = výsečové, fialová = výzva).
      - Na jeden list A4 (`210 mm`, `@media print`) se vybraná úloha automaticky opakuje **2× pod sebou** (s přepínačem **`Na A4: 1× / 2× / 3×`**) a mezi kopiemi je přerušovaná čára `✂ odstřihnout` pro rychlé rozstříhání lístků žákům.
      - Každý lístek je plně soběstačný (vlastní volitelný řádek `Jméno / Třída / Datum`, zadání, volnější úkol, 2 interpretační otázky s linkami a 1řádková připomínka pravidel). Pod PINem (`1234` / `OS2026`) lze zobrazit 1× učitelské řešení s tabulkou, SVG grafem a správnými odpověďmi. Export do Wordu (`.doc`) respektuje zvolený počet opakování.
    - **10 praktických slovních úloh bez vzorců (volnější zadání + interpretace grafů)** (`practiceData.ts`):
      - Místo detailních „kuchařek“ obsahuje každá úloha slovní zadání, 2 stručné cíle pro tabulku a graf (žáci sami volí formátování a vzhled dle Zlatých pravidel v hlavičce) a **2 otázky na interpretaci hotového grafu** s tečkovanými linkami pro dopsání odpovědí (správné odpovědi jsou v učitelském režimu pod PINem).
      - **Sloupcové (1–3):** 1. Školní sběr starého papíru (2D sloupcový), 2. Hospodaření školního klubu (skupinový sloupcový – 2 řady, Měna Kč), 3. Školní sportovní den (skládaný sloupcový – 3 disciplíny).
      - **Spojnicové (4–7):** 4. Vývoj ceny benzínu Natural 95 (jednoduchý, Měna 2 des. místa, poctivá osa Y od 0), 5. Vybíjení baterie mobilu: 3D hra vs. video (dvojitý, Procenta 0–100 %), 6. Souboj dvou YouTube kanálů – Skupina A (rostoucí trendy, křížení v 5. týdnu, virální skok), 7. Souboj dvou herních streamerů – Skupina B (klesající trendy, křížení v 5. týdnu na 880 divácích, strmý propad hypu – symetrická varianta pro dělení třídy na skupiny A/B).
      - **Výsečové (8–9):** 8. Rozpočet třídního výletu (2D výsečový, sestupné seřazení), 9. Energetický mix ČR (neseřazená data v textu, sloučení drobných zdrojů do „Ostatní“, prstencový/výsečový graf).
      - **Mistrovská výzva (10):** Charitativní prodej školního merche – jeden příběh se 3 tabulkami (třídy, denní tržby, velikosti), u nichž si žák sám vybere vhodný typ grafu.
    - **Modulární architektura (Pravidlo 13):** `ChartsPracticeChapter.tsx`, `practiceTypes.ts`, `practiceData.ts`, `PracticeTaskSheetCard.tsx`, `PracticeTeacherPreview.tsx`, `ChartsPracticeWordExport.ts`.

64. **OSS 2 (Bezpečnost 1) – Nová plná interaktivní kapitola BZ4: Systémový žurnál událostí a bezpečnostní audit (`/bezpecnost/udalosti`):**
    - **Orchestrátor a modulární architektura (Pravidlo 13):** `EventLogChapter.tsx` (`FsChapterShell`) + podsložka `udalosti/` (`eventLogTheoryData.ts`, `EventLogTheoryTab.tsx`, `eventLogWorksheetData.ts`, `EventLogLabTab.tsx`) a `udalosti/simulator/` (`eventLogSimTypes.ts`, `eventLogSimData.ts`, `eventLogSimParser.ts`, `EventLogSimulatorTab.tsx`). Routa `app/specializovana/operacni-systemy-2/bezpecnost/udalosti/page.tsx` přepnuta z osnovy na plnou kapitolu.
    - **Záložka 1 (`Teorie & Schémata`):** Vizuální rozložení s minimem textu — dominantní centrální banner *Žurnál událostí (Černá skříňka OS)*, 3 hlavní protokoly (`Aplikace`, `Systém`, `Zabezpečení`), oddělená škála závažnosti (Systém/Aplikace) vs. Audit (Zabezpečení), anatomie záznamu + Logon Types (`2`, `3`, `10`), TOP 5 Event ID (`4624`, `4625`, `1102`, `12`, `7045`), 4 rámečky stopování malwaru a sekce **Korelace událostí** (*Brute-force `50× 4625 ➔ 4624 ➔ 4672`* a *Zadní vrátka `4720 ➔ 4732 ➔ 1102`*).
    - **Záložka 2 (`Simulátor logu`):** Interaktivní CLI simulátor protokolu *Zabezpečení* (`PC-UCETNI-04`, 20 událostí včetně 2 planých poplachů a nočního incidentu) s příkazy `log`, `log id=`, `log ip=`, `log ucet=`, `log cas=`, `detail`, `clear`, klikacím detailem řádku a 4 vyšetřovacími misemi se závěrečnou časovou osou útoku.
    - **Záložka 3 (`Praktický list`):** 9 gradovaných praktických úloh pro reálné Windows 11 (`DeclarativeWorksheet` s `localStorage` a Word exportem) přesně sladěných s českým GUI `eventvwr.msc` (včetně `ID 12`, `ID 1074`, 30denního XML exportu chyb aplikací s AI promptem, GUI experimentu `4625`, `Vlastního zobrazení` a reálného hlídače `C:\Skripty\hlidac.bat` napojeného přes Plánovač úloh). Úloha `ID 7045` odložena do backlogu.

65. **OSS 1 (Procesy a paměť) – Sjednocení terminologie Virtuální paměti a nová Hodnocená práce (`test03`):**
    - **Virtuální paměť (`VirtualMemoryTheoryTab`, `VirtualMemorySimulatorTab`, `VirtualMemoryLabTab`, `VirtualMemoryWordExport`):**
      - Sjednocena terminologie napříč teorií, simulátorem i pracovním listem na **`odkládací soubor (pagefile.sys)`** a **`virtuální paměť (RAM + pagefile.sys)`** (odstraněno matoucí střídání výrazu `swap`).
      - V pracovním listu přesunuta *Příprava plochy před měřením* před Úlohu 2 a Úloha 1 zjednodušena na 3 údaje ze Správce úloh (*Celková RAM*, *Volná RAM*, *Celková virtuální paměť – druhá hodnota za lomítkem u Potvrzeno*).
    - **Nový hodnocený test (`/specializovana/operacni-systemy-1/test03`):**
      - Vytvořena komponenta `ProcessMemoryTestWorksheet.tsx` postavená na `TestWorksheetShell` (PINy shodné s ostatními testy OSS 1: Student `ZAK2026`, Učitel `OS2026`) a vložena jako `#TEST` karta ihned za kapitolu *Procesy a paměť* v `defaultSchool.ts`.
      - Obsahuje **10 otázek (25 bodů, 30–35 minut)** pokrývajících kompletní blok PR1–PR5 (program vs. proces, ochrana paměti, PID, multitasking + kreslicí schéma, přepnutí kontextu, extrémně malé kvantum, 5stavový životní cyklus + kreslicí schéma, 2 důvody vláken, řešení nedostatku RAM přes `pagefile.sys` a princip Page Fault).

66. **OSS 1 (Grafické rozhraní GUI) – Zjednodušení bloku na 2 dvouhodinové kapitoly (GUI1–GUI2) a plná interaktivní kapitola GUI1:**
    - **Harmonizace dotace (4 h = 2×2 h):** Původních 5 osnov GUI1–GUI5 (součtem 10 h) sloučeno do **2 ucelených dvouhodinových kapitol** v `oss1Outlines.ts`, `OSS1.md` a `PLAN_OSS1.md`:
      - `GUI1` (`/specializovana/operacni-systemy-1/gui/prostredi`): *Prostředí OS, konfigurace a ergonomie* (2 h).
      - `GUI2` (`/specializovana/operacni-systemy-1/gui/disk-a-soubory`): *Disk C:, soubory, přípony a atributy* (2 h, osnova připravená pro navazující krok).
      - Smazány staré prázdné routy (`anatomie`, `hierarchie`, `soubory-atributy`, `konfigurace`, `ergonomie`).
    - **Nová modulární kapitola GUI1 (`components/specializovana/operacni-systemy/gui/`):**
      - `GuiEnvironmentChapter.tsx` (`FsChapterShell`) + `guiEnvironmentData.ts`.
      - **Simulátor plochy Win 11 (`GuiDesktopSimulatorTab.tsx`):** Interaktivní plocha Windows 11 v rámu monitoru s **11 klikacími zónami** (plocha, ikony/`.lnk`/Koš, okno aplikace, Start/`Win+X`, Vyhledávání, Zobrazení úloh, připnuté/běžící aplikace, System Tray, Rychlé nastavení, Hodiny/Oznámení, proužek Zobrazit plochu), inspektorem s odpovědným procesem a zkratkou, počítadlem prozkoumání, zvýrazněním zón a **přepínačem „Simulovat pád `explorer.exe`“** (ukazuje, že okno Poznámkového bloku přežije v RAM, zatímco plocha a hlavní panel zmizí).
      - **Teorie (`GuiEnvironmentTheoryTab.tsx`):** `explorer.exe` vs. `dwm.exe`, záchrana zamrzlého rozhraní, Nastavení vs. Ovládací panely a `.cpl` applety (`ncpa.cpl`, `sysdm.cpl`, `appwiz.cpl`, `mmsys.cpl`), ergonomie a desatero zkratek.
      - **Praktický list (`GuiEnvironmentLabTab.tsx` + `GuiEnvironmentWordExport.ts`):** 3 praktické úlohy ve Windows 11 (pitevna `explorer.exe`/`dwm.exe` ve Správci úloh, `Win+X` a `.cpl` applety, Snap Layouts 2×2 + virtuální plochy + `Win+V`) s `localStorage` a exportem do Wordu.
      - **Opakování (`GuiEnvironmentQuizTab.tsx`):** 8 otázek ve standardní šabloně `TopicReviewQuiz`.


67. **OSS 2 (Bezpečnost 1) – Globální Stepper pracovních listů, revize BZ4 a nová plná kapitola BZ5: Antivirus (`/bezpecnost/antivirus`):**
    - **Globální šablona `WorksheetLayout.tsx`, `WorksheetKit.tsx` & `wordExport.ts`:**
      - Přidán krokovací režim (Stepper — 1 aktivní úloha + horní skoková lišta `1..N` se stavovými barvami, tlačítka `Předchozí / Další úloha` a přepínač `Po jednom / Vše`), podpora zkopírovatelných víceřádkových bloků kódu/promptů (`step.code`, `step.codeLabel`), samostatný informační rámeček (`task.note`) a štítek `★ Bonus`. Odstraněny redundantní horní informační a progress bannery.
    - **Revize BZ2 (`ProcessTheoryTab.tsx`) & BZ4 (`eventLogWorksheetData.ts`):**
      - V BZ2 zpřesněn zjednodušený model 3 ochranných vrstev spuštění `.exe` (1. a 2. hlavně stažené/UAC, 3. Antivirový štít vždy před spuštěním i za běhu).
      - V BZ4 doplněna tabulka v Úloze 1, samostatná vstupní pole, zkušební restart v Úloze 3, zkrácená XML+AI bezpečnostní analýza v Úloze 4, ověření `Typ přihlášení: 2` po restartu v Úloze 5, zamčení `Win + L` + 1× špatné heslo v Úloze 6, nová **Úloha 8 (Detektivní analýza 3 výpisů ze žurnálu)** a 2 pokročilé bonusové úlohy (`9*` experiment `runas` pro `4672`, `10*` `hlidac.bat` + Plánovač úloh).
    - **Nová modulární kapitola BZ5: Antivirus (`/bezpecnost/antivirus` — `SandboxAntivirusChapter.tsx` + `izolace/`):**
      - **Záložka 1 (`Teorie & Schémata` — `SandboxTheoryTab.tsx`):** Co je antivirus + 3 ochranné vrstvy navazující na předchozí kapitolu, vertikální krokový diagram (*Kliknutí ➔ 1. Statická analýza ➔ 2. Heuristika & cloud antiviru ➔ Nahrání do RAM ➔ 3. Behaviorální analýza*), 4 karty (*Karanténa ≠ smazání*, *Vyloučení*, *Ochrana před falšováním*, *Řízený přístup ke složkám*), 4 typy antivirových kontrol (*Rychlá, Úplná, Vlastní, Skenování offline proti rootkitům*), 2 karty Sandboxu (*Sandbox ve Windows* vs. *Online Sandbox*), test EICAR a 3 pravidla antiviru v praxi (*Stačí Defender?, Nikdy 2 AV najednou, Zero-day & zálohy*).
      - **Záložka 2 (`Praktický list` — `SandboxLabTab.tsx`, `sandboxWorksheetData.ts`):** Navrženo pro vlastní notebooky žáků (Windows 11 Home i Pro + jakýkoliv antivirus), podpora výběrových zaškrtávacích otázek `type: 'choice'` v `WorksheetKit.tsx` a `wordExport.ts`. 5 základních úloh (audit AV, samostatné vyhledání a vysvětlení EICAR + řízené odebrání z karantény + Event ID 1116/1117 + zaškrtávánka fáze analýzy, experiment „Slepý antivirus“ s vyloučením, porovnání Rychlá vs. Vlastní kontrola + Offline skenování, VirusTotal SHA-256) a 2 bonusy (`6*` živý Windows Sandbox pro Win 11 Pro, `7*` Řízený přístup ke složkám).

68. **PRG 1 (Programování a hry 1) – Nová kapitola `micro:bit` a objevitelská podkapitola `Úvod: Neznámé zařízení` (`/specializovana/programovani/microbit/uvod`):**
    - **Kurikulum & Routy:** Do `defaultSchool.ts` (předmět `prg1`, vedle Scratche) přidána kapitola `micro:bit` (`hasSubchapters: true`) s první podkapitolou `Úvod: Neznámé zařízení` (`#MB1`). Vytvořeny routy `app/specializovana/programovani/microbit/page.tsx` (`DynamicSubchapterHub`) a `app/specializovana/programovani/microbit/uvod/page.tsx`. Lekce zaregistrována v `registry/lessons/prg1ScratchLessons.ts`.
    - **Modulární obsah (`components/specializovana/programovani/microbit/`):** `MicrobitShared.tsx` (`TaskCard` + `TeacherPinToggle`), orchestrátor `MicrobitIntroChapter.tsx` (`FsChapterShell`) a `uvod/MicrobitIntroTasks.tsx` ve stylu Scratch úloh (bez pracovního listu / exportu). Objevitelská mise pro **BBC micro:bit v2** (bez spodních pinů): žáci si sami zjistí programovací prostředí i nahrávání, objeví co nejvíce vstupů/akcí desky (laťka: Základ 6 / Pokročilý 8+ / Expert 10+), každému přiřadí číslo na displeji a zapíší jej na papír dle ukázkové 2sloupcové tabulky (`Číslo na displeji` | `Akce / vstup na micro:bitu`).
    - **Plánování:** Aktivní tabule `doc/plan.md` přepnuta na PRG 1 a zaktualizován `doc/plans/PLAN_PRG1.md`.

69. **PRG 1 (micro:bit) – Nová podkapitola 2: LED displej a vývojové diagramy (`/specializovana/programovani/microbit/led-displej`):**
    - **Kurikulum & Routa:** Přidána podkapitola `LED displej a vývojové diagramy` (`#MB2`) do `defaultSchool.ts`, vytvořena routa `app/specializovana/programovani/microbit/led-displej/page.tsx` a zaregistrována lekce `microbit-led-displej` v `registry/lessons/prg1ScratchLessons.ts`.
    - **Modulární architektura (`components/specializovana/programovani/microbit/`):** `MicrobitLedChapter.tsx`, `led/FlowchartLegend.tsx` (tahák 4 značek), `led/FlowchartLetterL.tsx` (čistý vycentrovaný SVG vývojový diagram se 2 cykly a 1 proměnnou `i`, bez spoileru v zadání) a `led/MicrobitLedTasks.tsx` se 3 úlohami: (1) experiment se souřadnicemi `rozsviť x, y` a úhlopříčka cyklem, (2) analýza a předpověď tvaru z vývojového diagramu (písmeno `L` uvedeno pouze v `teacherNote` pod PINem) + ověření na micro:bitu, (3) vlastní návrh vývojového diagramu tvaru (`T`, `+`, `H`, `C`, `Z`, rámeček) na papír / ve Flowgorithmu a naprogramování.

70. **OSS 2 (Bezpečnost 1) – Nová plná kapitola BZ6: Paketový firewall na koncovém zařízení (`/bezpecnost/firewall`) & doladění BZ5:**
    - **Doladění BZ5 (`sandboxWorksheetData.ts`):** Zpřehledněna Úloha 4 (3 kroky, 4 stručné očíslované otázky) a přepracována Úloha 5 (VirusTotal) na analýzu dvou souborů: rozbalený `openttd.exe` ze ZIP archivu + EICAR se srovnávací tabulkou.
    - **Nový modulární modul BZ6 (`FirewallChapter.tsx` + `firewall/`):** Routa `app/specializovana/operacni-systemy-2/bezpecnost/firewall/page.tsx` přepojena z osnovy na plnou 3záložkovou kapitolu (`Teorie & Schémata`, `Simulátor HTTPS`, `Praktický list`).
      - **Teorie (`FirewallTheoryTab.tsx` + `FirewallDiagrams.tsx`):** Firewall jako součást OS uvnitř počítače („vrátný na síťové kartě“) vs. antivirus, routerový vs. koncový firewall, názorný zápis `192.168.0.1:3389` s vyznačením IP adresy a portu, analogie IP (dům) + Port (dveře) + Protokol (TCP/UDP/ICMP), detailní SVG schéma třídění paketů dle portu (`:443`, `:22` povoleno; `:3389`, `:445` blokováno) + přehled nejznámějších portů (`80, 443, 53, 22, 445, 3389, ICMP`), Příchozí vs. Odchozí výchozí politika, Stavový firewall, zjednodušené 3 síťové profily Windows s vazbou na povolené/zakázané příchozí služby (`Veřejná / Soukromá / Doménová`) a sledování procesů v `resmon.exe` (s CLI zmínkou `netstat -ano`).
      - **Simulátor HTTPS (`FirewallSimulatorTab.tsx`, `HttpsFirewallDiagram.tsx`, `firewallSimulatorData.ts`):** 5kroková interaktivní simulace HTTPS komunikace z pohledu klienta (1. přidělení dočasného portu `:54321`, 2. odchozí paket a zápis do stavové tabulky, 3. server `:443` a prohození adres, 4. návrat odpovědi puštěný stavovým firewallem, 5. blokace nevyžádaného cizího paketu `:3389`) s živou hlavičkou paketu, stavovou tabulkou a krátkými definicemi *Dočasného portu* a *Stavového firewallu*.
      - **Šablona `WorksheetKit.tsx` & `wordExport.ts`:** Přidána zpětně kompatibilní podpora `step.questions` pro vykreslování odpovědních polí, zaškrtávánek a tabulek přímo pod konkrétním krokem (na webu i ve Word exportu, včetně započítání do indikátoru postupu).
      - **Praktický list (`FirewallLabTab.tsx`, `firewallWorksheetData.ts`):** Přímý a čistý přechod ze základního rozhraní do `wf.msc` (6 základních úloh + bonus `7*`, odpovědi zařazené přímo pod jednotlivé kroky): (1) audit profilů v základním `Zabezpečení Windows ➔ Firewall a ochrana sítě` (`Doménová / Privátní / Veřejná síť`), (2) příchozí pravidlo v `wf.msc` (`ping` / `Sdílení souborů a tiskáren (Požadavek na odezvu - ICMPv4-In)`), (3) odchozí blokace druhého prohlížeče v `wf.msc` s povinným úklidem, (4) kontrola spojení v `resmon.exe ➔ Síť` (2 přehledné tabulky přímo pod kroky), (5) bezpečnostní audit povolených příchozích pravidel pomocí AI (`wf.msc ➔ Exportovat seznam…` + zkopírovatelný prompt + ruční lidské ověření 1 pravidla v `wf.msc`), (6) rozhodovací tabulka směru a akce + bonus `7*` (souboj pravidel Povolit vs. Blokovat).

71. **Nezávislý nástroj „Editor vývojových diagramů“ (`/nastroje/vyvojove-diagramy`), sekce Nástroje na homepage & úpravy PVH 1 (micro:bit):**
    - **Nový registr nástrojů & Homepage (`registry/tools.ts`, `SubjectSelection.tsx`):** Přidán nezávislý datový registr `STANDALONE_TOOLS` a nová sekce **`Nástroje`** na hlavní stránce portálu (využívající šablonu `TechnicalCard`), připravená pro budoucí samostatné nástroje.
    - **Plně modulární a konfigurovatelný editor (`components/tools/flowchart/` + `app/nastroje/vyvojove-diagramy/page.tsx`):**
      - Oddělená konfigurace a data: `flowchartTypes.ts`, `flowchartConfig.ts` (mřížka, barvy, rozměry a popisky 5 obecných značek ISO 5807: `Start/Konec`, `Příkaz/výpočet`, `Vstup/Výstup`, `Podmínka`, `Podprogram`), `flowchartTemplates.ts` (3 startovací šablony: prázdný diagram, ukázka cyklu, ukázka s podprogramem).
      - Čistá geometrie a export: `flowchartGeometry.ts` (dynamická šířka bloků, 4 kotevní body na každém bloku, automatické pravoúhlé trasování šipek včetně návratových smyček cyklů a větví `ANO`/`NE`) a `flowchartExport.ts` (export do 2× PNG, vektorového SVG — jak 1 list, tak všechny listy vedle sebe — a ukládání/načítání projektu `.json`).
      - Stav a UI: `useFlowchartState.ts` (záložky `Hlavní program` + neomezené vlastní listy podprogramů s automatickým `název()`/`NÁVRAT` a přejmenováním, Undo/Redo `Ctrl+Z`/`Ctrl+Y`, auto-uložení do `localStorage`), `FlowchartToolbar.tsx`, `FlowchartPalette.tsx` (klik i drag & drop), `FlowchartInspector.tsx` (úprava textu, výběr/přechod/tvorba listu podprogramu, přepínač `ANO`/`NE`), `FlowchartCanvas.tsx` (tažení i 2-klik pro touchpady, dvojklik pro inline text i přepínání popisků šipek) a `FlowchartEditor.tsx`.
    - **PVH 1 micro:bit (`FlowchartLetterL.tsx`, `MicrobitLedTasks.tsx`):** V Úkolu 2 přejmenovány diagramy na `Diagram 1` / `Diagram 2` a kroky sjednoceny na pořadí *Diagram 1 na papír ➔ naprogramovat ➔ Diagram 2 na papír ➔ naprogramovat*; do Úkolu 3 přidáno přímé tlačítko **`Otevřít Editor vývojových diagramů ↗`** v nové kartě a vizuální galerie 9 LED mřížek `LedPatternGallery.tsx` ve 3 reálně odstupňovaných úrovních obtížnosti.

72. **Zjednodušení hlavní stránky a typů škol (`Základní škola`, `Střední škola`, `Specializovaná IT`):**
    - V `registry/curriculum/schools/defaultSchool.ts` přejmenovány hlavní divize na čistou trojici **`Základní škola`** (ročníky sjednoceny na `6.–9. Třída` místo *Prima–Kvarta*), **`Střední škola`** (místo *Všeobecná informatika SŠ*) a **`Specializovaná IT`**.
    - V `registry/curriculum/index.ts` zúžen `AVAILABLE_SCHOOLS` na jediný výchozí profil (`DEFAULT_SCHOOL`), čímž se automaticky skryl horní přepínač škol na homepage při zachování infrastruktury `CurriculumContext`.
    - Sjednoceny nadpisy stránek `app/informatika/page.tsx` (`Základní škola`) a `app/stredni-skola/page.tsx` (`Střední škola`).
    - Přejmenován podtitul na homepage na `Výukový portál informatiky` a přepracovány hlavní karty škol (`SchoolDivisionCard.tsx`) do kompaktnější, výrazně barevné gradientní podoby.

73. **Integrace nezávislé HTML učebnice BBC micro:bit (`/ucebnice/microbit`) a 3zónová hlavní stránka:**
    - **Statický přenos učebnice (`public/ucebnice/microbit/` + `app/ucebnice/microbit/page.tsx`):** Celá 11tématová prezentační HTML učebnice (4 bloky, 72 snímků k promítání 16:9, SVG vykreslovač micro:bitu, tiskové pomůcky `smerova-ruzice.pdf` a `pravitko.html`) přenesena 1:1 do `public/ucebnice/microbit/` se zachováním čistého HTML a všech funkcí.
    - **Zabezpečení učitelské sekce (`teacher-lock.js`):** Přidán synchronní SHA-256 PIN zámek (`OS2026`, bez probliku řešení, blokuje i tisk `Ctrl+P` před odemčením, s tlačítkem `Zamknout`) na `ucitel/index.html` i všech 11 metodických listů `temata/*/ucitel.html` + doplněn návratový odkaz `← IntLab` v horní liště.
    - **Nový registr učebnic a modulární homepage (`registry/textbooks.ts`, `HomepageTextbooksSection.tsx`, `HomepageToolsSection.tsx`, `SubjectSelection.tsx`):** Hlavní stránka rozdělena do 3 čistých zón v jednotné šířce `max-w-5xl` — (1) *Školy podle ročníků*, (2) *Interaktivní učebnice* (responzivní rozvržení: 1 učebnice jako celošířková featured karta, 2+ automaticky jako mřížka), (3) *Nástroje & Laboratoře*.

74. **Vizuální modernizace učebnice BBC micro:bit ve stylu IntLab (`public/ucebnice/microbit/assets/`):**
    - **Typografie a tokeny (`tokens.css`):** Sjednocení písma s IntLabem (`Quicksand` + `Plus Jakarta Sans` pro MakeCode bloky + `JetBrains Mono` pro kód/čísla se spolehlivou offline zálohou) a sjednocení barevných a stínových tokenů (`#f0f4f8`, měkké stíny, zaoblení).
    - **Rozcestník žáků i učitelů (`hub.css`, `hub.js`, `index.html`, `ucitel/index.html`):** Světlé IntLab pozadí s jemnou mřížkou, skleněný sticky topbar, kompaktní zaoblená Hero karta uvnitř kontejneru (`max-width: 1180px`), štíhlý pilulkový filtr kapitol, svislé barevné pilulky u sekcí, čisté bílé zaoblené karty témat bez 3D okrajů (se zachováním 5×5 LED mini-matic) a klávesové čipy v patičce.
    - **Prezentační slajdy 16:9 a MakeCode bloky (`slides.css`, `slides.js`, `makecode.css`):** Minimalistický presenter toolbar bez 3D hran, živý progress bar v liště i na spodní hraně každého snímku (viditelný i ve fullscreenu), barevné pilulky kroků (`.eyebrow`), výraznější Tip boxy (`.hint-p`), čisté čipy kódu, bezpatkové vysoce kontrastní MakeCode bloky a moderní mřížka na tmavých úvodních snímcích.
    - **Metodické listy a PIN zámek (`teacher.css`, `teacher-lock.js`):** Světlý skleněný topbar, zaoblené IntLab karty, barevně odlišené metodické boxy (*Návodné otázky* teal, *Časté chyby žáků* rose, *Navazující/diferenciace* violet) při zachování čistého A4 tisku a sjednocení vizuálu PIN modálu.
    - **Trvalý standard tvorby učebnic (`doc/TEXTBOOK_GUIDE.md` + `AGENTS.md` pravidlo 17):** Všechna architektonická, didaktická, vizuální, projekční i bezpečnostní pravidla odvozená z referenční učebnice micro:bit uložena jako závazný blueprint pro tvorbu všech budoucích učebnic IntLabu.

75. **Oprava GitHub Pages `basePath` u statických učebnic & celoplošné označení `V přípravě` v sekci Specializovaná IT:**
    - **GitHub Pages `basePath` (`registry/textbooks.ts`, `HomepageTextbooksSection.tsx`, `app/ucebnice/microbit/page.tsx`, `public/ucebnice/microbit/{index.html,ucitel/index.html}`):** Přidána pomocná funkce `resolveStaticAssetHref()` pro správné doplnění prefixu `/int-lab` na GitHub Pages při přechodu na statické HTML v `public/` a změněny návratové odkazy `← IntLab` z kořenového `/` na relativní `../../` a `../../../`.
    - **Badge `V přípravě` v `Specializovaná IT` (`TechnicalCard.tsx`, `DynamicDivisionHub.tsx`, `DynamicSubjectHub.tsx`, `DynamicSubchapterHub.tsx`, `types.ts`, `outlineTypes.ts`, `oss1Outlines.ts`, `oss2Outlines.ts`, `defaultSchool.ts`):**
      - Přidány vlastnosti `inPreparation` a `unavailable` do šablony karet a automatický výpočet v `outlineToSubchapters` / `outlineToChapter` (přes příznak `implemented: true` u hotových kapitol `GUI1`, `BZ4`, `BZ5`, `BZ6`) i automatické propisování na nadřazené kapitoly a předměty.
      - Automaticky ověřeny všechny routy pod `Specializovaná IT` (`0` nesrovnalostí): označeno **5 předmětů** (`OSS 3`, `ROB 1`, `PRG 3`, `ROB 2`, `PRG 4`), **29 kapitol** a **86 podkapitol** vedoucích na dočasné osnovy/placeholdery; **9 neexistujících rout** (`PRG 3` a `PRG 4`) navíc bezpečně zneaktivněno proti prokliku na 404.

76. **Produkční stabilizace portálu IntLab (P0 + globální vyhledávání `Ctrl+K`):**
    - **Migrace Tailwind CSS z Play CDN na lokální build (`tailwind.config.cjs`, `postcss.config.cjs`, `app/globals.css`, `app/layout.tsx`):** Odstraněn vývojový skript `cdn.tailwindcss.com` i 40řádkové FOUC záplaty; Tailwind v3 se nyní kompiluje lokálně při buildu (včetně cíleného `safelist` pro dynamické barvy v `EncryptionMenu`, `VectorDrawing`, `PcBuilderGame`, rozšíření `shadow-xs`/`2xs` a lehkých `animate-in` animací).
    - **Produkční stránky a identita (`app/not-found.tsx`, `app/error.tsx`, `app/icon.svg`, `public/manifest.json`, `app/layout.tsx`):** Přidána vlastní skleněná stránka 404 s rychlými odkazy, Error Boundary pro bezpečné zotavení při runtime chybě, vektorová SVG ikona, PWA manifest a aktualizovaná SEO/OpenGraph metadata pro výuku informatiky.
    - **Živé vyhledávání `Ctrl+K` (`components/common/SearchModal.tsx`):** Nově automaticky indexuje interaktivní učebnice (`STANDALONE_TEXTBOOKS`, včetně `basePath`-safe navigace), samostatné nástroje (`STANDALONE_TOOLS`) i celé aktuální kurikulum školy (včetně zobrazení badge `V přípravě` a vynechání nedostupných 404 rout).
    - **Přísný build a CI kontrola (`next.config.mjs`, `scripts/verify-integrity.mjs`, `package.json`, `.github/workflows/deploy.yml`, `.gitignore`):** Zapnuto `ignoreBuildErrors: false`, přidány skripty `npm run typecheck` a `npm run verify` (kontrola 254 aktivních rout, `basePath` bez kořenových `/` cest v učebnicích a přítomnosti `teacher-lock.js` na všech učitelských listech) přímo do GitHub Actions před nasazením; `tsconfig.tsbuildinfo` vyřazen z Gitu. Ověřeno kompletním produkčním buildem (`331/331` statických stránek bez chyb).

77. **Nová modulární HTML učebnice „Tvorba aplikací s AI“ (`/ucebnice/ai-tvorba`) ve stylu IntLab:**
    - **Modulární architektura bez bundleru (`public/ucebnice/ai-tvorba/`):** Čisté HTML/CSS/JS se 100% offline přenositelností (`file://` i GitHub Pages). Oddělený prezentační engine (`assets/css/{tokens,tree}.css`, `assets/js/{registry,icons,engine}.js`) od dat jednotlivých metod v samostatných podsložkách `metody/canvas/`, `metody/studio/` a `metody/antigravity/` (v každé rozděleno na `meta.js`, `sablony.js`, `export.js` — přidání nové metody nevyžaduje úpravu CSS ani enginu). Engine podporuje i více vzorových promptů v jedné šabloně (`samplePrompts[]`) a vlastní dolaďovací tipy (`app.iterateTips`).
    - **Obsah šablon & tvorba her v Gemini Canvas:** V metodě `Gemini Canvas` vedle výukových šablon (*Matematika, Čeština, Fyzika*) přidána 4. tematická karta **`Hry`** (*2D arkáda & akční plošinovka* pro klávesnici/myš s distribucí přes Google Učebnu a síťový disk) se **2 přepínatelnými vzorovými prompty** — (1) top-down závodní arkáda na školním stole ve stylu *Micro Machines* a (2) boční run-and-gun plošinovka ve stylu *Contra* (včetně Web Audio API 8bit zvuků a `deltaTime` fyziky) — plus univerzální šablona pro vlastní hru a herní dolaďovací chipy.
    - **Design IntLab × vertikální rozhodovací strom:** Sladěná typografie (`Quicksand`, `Plus Jakarta Sans`, `JetBrains Mono`), světlé pozadí `#f0f4f8` s jemnou mřížkou a barevnou aurou, skleněná sticky horní lišta s relativním návratem `← IntLab` (`href="../../"`) a synchronizovaným 4krokovým stepperem; 4 patra vertikálního stromu ve skleněných IntLab oknech propojených konektory dolů s živou změnou barevného tématu podle zvolené metody a neutrálními formulacemi pro učitele i studenty.
    - **Integrace do portálu (`registry/textbooks.ts`, `app/ucebnice/ai-tvorba/page.tsx`):** Zaregistrována jako 2. interaktivní učebnice vedle `BBC micro:bit` (Zóna 2 na homepage se automaticky přepnula na 2sloupcovou mřížku; automaticky indexována i v `Ctrl+K` vyhledávání).

78. **Didaktické sjednocení celé učebnice BBC micro:bit (stupňovaná podpora pod tlačítky) & nové 512×512 ikony IntLab:**
    - **Nové ikony portálu (`public/intlab-icon-512.png`, `public/intlab-icon-512-rounded.png`):** Vytvořena moderní světlá ikona `512×512 px` (skleněná baňka s `</> `, jiskrou a vektorovým nápisem `IntLab` v barvách úvodní stránky) ve dvou variantách pro reprezentaci portálu na externích webech.
    - **Sdílená komponenta stupňované podpory (`public/ucebnice/microbit/assets/{css/slides.css,js/slides.js}`):** Zavedeny rozbalovací přepínače **`💡 Zobrazit nápovědu`** a **`🧩 Zobrazit použité bloky`** (`.reveal-stack`, `.reveal-btn`, `.reveal-btn-sm`, `data-reveal-target`), které ve výchozím stavu skrývají návod i rozložené bloky bez spoilerů, uvolňují fokus pro klávesu `Mezerník`, chrání proti nechtěnému swipu a při PDF tisku skrývají ovládací tlačítka.
    - **Citlivé sjednocení všech 11 témat (`01–11`, `catalog.js`, `04` & `09 ucitel.html`, `doc/TEXTBOOK_GUIDE.md`):**
      - *Zachovány viditelné úvodní kroky nových konceptů/senzorů a badatelské snímky:* `01` Krok 1 (první program), `02` Krok 1 (souřadnice), `03` Kroky 1 a 3 (první tlačítko A a nová Hudba), `05` Krok 1 (start hry), `07` Krok 1 (úvodní blok akcelerometru), `08` Krok 1 (úvodní blok náhody), `10` Kroky 1–3 (kalibrace, čtení 0°–359° a růžice), celá badatelská lekce `11` (měření světla).
      - *Samostatné a aplikační kroky převedeny na čisté nenávodné zadání + skryté `💡` / `🧩`:* `01` Kroky 2–4, `02` Kroky 2–4 + rychlíci, `03` Snímek 2 (skryté odpovědi pro třídní diskuzi) + Krok 2 (samostatné B) + Krok 4, `04` rozděleno na 7 snímků (hráč A + samostatně hráč B, výhra, skrytý stavový zámek `konec`), `05` Kroky 2–6, `06` všechny 3 kroky jako skutečně samostatný přenos hry, `07` Kroky 2–4, `08` Kroky 2–3, `09` rozděleno na 7 snímků (A + samostatné B + kroky 3–5), `10` Kroky 4–5 (odečítání úhlů z růžice).

79. **Rozpracovaná přestavba Metody 2 (Google AI Studio – 100 % cloud & 0 Kč) v učebnici `/ucebnice/ai-tvorba` (uložený mezikrok na `dev`):**
    - **Nový koncept Metody 2 (`metody/studio/{meta,sablony,export}.js`, `assets/css/{tokens,tree}.css`, `assets/js/{icons,engine}.js`):**
      - *100 % cloud bez Antigravity a 0 Kč bez karty / Google Cloud Billingu:* Aktualizována metadata (`0 Kč · Cloud · 18+`, React + TypeScript + Tailwind + `lucide-react` + `framer-motion`, *Annotation Mode*, věkový limit 18+ pro IDE vs. neomezený přístup k hotové aplikaci bez Gemini API, varování před Cloud Run Billingem na školních EDU účtech).
      - *Dvoudílná šablona promptu (`STUDIO_BASE_HEADER` + lidské zadání):* V `sablony.js` zavedena jediná sdílená technická hlavička (moderní stack, rozdělení na `src/data/`, `src/components/`, `src/utils/`, 0 API klíčů, `base: "./"` ve `vite.config.ts`, zákaz generování `.github/workflows` v AI Studiu, čistý `@media print`). V `engine.js` a `tree.css` doplněno vizuální zvýraznění nadpisů `=== ... ===` (`.prompt-section-tag`) a podpora 2sloupcových mřížek (`.types-grid.has-2`, `.export-grid.count-2`) i více kopírovatelných bloků v exportu (`snippets[]`).
      - *Hotová Úroveň 1 (`studio-u1` — „Interaktivní aplikace v prohlížeči“):* Odstraněny starší vzorové projekty; ponechána jediná vzorová úloha **Vektorová laboratoř (SVG)** (jednoduché UI s horní lištou, velkým plátnem, zavíratelným pravým panelem obousměrného SVG editoru se zvýrazněním řádků a českými hláškami chyb, bez rastru + 5 výukových misí) a `Vlastní projekt`.
      - *Ostrým nasazením ověřený Krok 4 (`export.js` — 2 karty pro hotovou školní GitHub organizaci, např. `vondanka`):*
        1. **GitHub (školní organizace) → GitHub Pages:** Postup včetně převodu repozitáře přes `Settings → Danger Zone → Transfer`, zapnutí `Settings → Pages → GitHub Actions` *před* přidáním `.github/workflows/deploy.yml` a otestovaného workflow s `node-version: 22` + `npm install --legacy-peer-deps` (řeší reálný konflikt `vite@8` vs. `esbuild@0.25` z AI Studio šablony).
        2. **Offline `.html` na síťový disk (přes GitHub Actions):** Přípravný prompt (`vite-plugin-singlefile` + lokální Tailwind bez CDN) + `.github/workflows/offline.yml` pro stažení 1 klikacího `index.html` z `Actions → Artifacts` bez instalace Node.js + jasné varování, že přímý `Download app (.zip)` na síťovém disku dvojklikem nefunguje.
    - **Rozpracováno / připraveno k pokračování příště:**
      - Doplnit **Úroveň 2** (*Simulátor s živými grafy*) a **Úroveň 3** (*2D/3D hra s editorem úrovní*), případně **Úroveň 4** (*Živá aplikace v reálném čase přes bezplatný Firebase Spark Plan bez karty*).
      - Volitelně vytvořit **Školní Drag & Drop Publikátor (Google Apps Script)** pro organizaci `vondanka`, aby ostatní učitelé mohli publikovat ZIP z AI Studia na GitHub Pages jedním přetažením bez vlastního GitHub účtu a bez ručního nastavování Pages/`deploy.yml`.

80. **Nová nezávislá interaktivní HTML učebnice „Scratch 3.0“ (`/ucebnice/scratch`) a Lekce 01: Kreslící program ve Scratchi:**
    - **Architektura dle `doc/TEXTBOOK_GUIDE.md` (`public/ucebnice/scratch/`):**
      - 100 % offline statická učebnice v oranžovo-jantarové paletě IntLabu se sdílenými styly (`tokens.css`, `hub.css`, `slides.css`, `teacher.css`), 16:9 prezentačním enginem (`1280×720`, klávesy `←/→/Mezerník/F/G`, A4 PDF tisk), centrálním katalogem (`catalog.js` — `ScratchCatalog`), žákovským (`index.html`) i učitelským (`ucitel/index.html`) rozcestníkem s relativními návraty `← IntLab` a synchronním SHA-256 PIN zámkem (`teacher-lock.js`, PIN `OS2026`).
      - **Nová 100% offline knihovna českých Scratch 3.0 bloků (`scratchblocks.css`):** Autentické tvary Hat bloků (zaoblená stříška + výstupek), příkazových bloků, C/E bloků (`opakuj stále` s `↺`, `když–jinak`), bloků rozšíření **Pero** s ikonou pera a svislou dělicí čarou, šestiúhelníkových podmínek (`myš stisknuta?`), reportérů, barevných koleček a kompaktní varianty `.sb-sm` pro metodické listy.
      - **Nová vektorová SVG knihovna scén a kostýmů (`scratch-svg.js`):** 100 % offline generátor Scratch 3.0 scény (`stage-complete`, `stage-draw`, `stage-clear`, `stage-broadcast`, `stage-palette`, `stage-thickness`, `draw-challenge`) i šachovnicového editoru kostýmů se středem kostýmu `⊕` (`costume-pencil`, `costume-eraser`).
    - **Lekce 01 – Kreslící program ve Scratchi (`temata/01-kreslici-program/{index,ucitel}.html`):**
      - *Žákovská 10snímková prezentace bez prozrazení řešení:* Úvodní náhled, 4 fáze projektu a 7 gradovaných kroků podle předlohy (1. rozšíření Pero + hrot tužky na středu kostýmu + sledování myši, 2. kreslení stisknutou myší, 3. tlačítko `SMAŽ`, 4. první barva `Červená` přes zprávy, 5. samostatná paleta 5–6 barev bez bloků, 6. tloušťka pera `+`, `−`, `R`, 7. tlačítko `GUMA` a otočený kostým gumou na střed) + závěrečná kreslicí výzva a 3 bonusy *Pro rychlíky*. Každý krok má nejprve nenávodné zadání a pod tlačítky skrytou `💡 Zobrazit nápovědu` a rozložené `🧩 Zobrazit použité bloky`.
      - *Učitelský metodický list (`ucitel.html`):* Chráněn PIN zámkem `OS2026`, kompletní poskládaná vzorová řešení pro všechny postavy (`Tužka`, `Smaž`, `Červená`, `Plus`/`Minus`/`Reset`, `Guma` + bonusy), časový rozvrh, návodné otázky, časté chyby (včetně tipu pro vrstvy postav) a čistý A4 portrait tisk.
    - **Integrace do IntLabu (`registry/textbooks.ts`, `app/ucebnice/scratch/page.tsx`):** Zaregistrována jako 3. interaktivní učebnice vedle `BBC micro:bit` a `Tvorba aplikací s AI` (homepage Zóna 2 se automaticky rozvrhne do 3 sloupců; automaticky indexováno i v `Ctrl+K`).

81. **Oprava bezšvových Scratch 3.0 bloků a nová Lekce 02: Závody aut ve Scratchi (`/ucebnice/scratch`):**
    - **Bezšvová knihovna bloků (`scratchblocks.css`):** Přepracovány Hat bloky (Události) na autentickou kubickou SVG kopuli Scratch 3.0 bez přeříznuté linky, sjednoceny bezšvové puzzle výstupky v zásobnících, odstraněny vnitřní švy na C/E blocích (`opakuj stále`, `když–jinak`) a odlišeny vnořené logické operátory.
    - **Nový Blok 2 (`hry`) & SVG scény (`catalog.js`, `scratch-svg.js`):** Do katalogu učebnice Scratch přidán 2. blok (*2. Arkádové hry a ovládání postav* — tím se na rozcestníku automaticky aktivoval pilulkový filtr kapitol) a 9 vektorových SVG scén závodní hry (`race-complete`, `race-track`, `race-car-costume`, `race-controls`, `race-grass-finish`, `race-bumper`, `race-boost`, `race-opponent`, `race-podium` + ikona `race-car`).
    - **Lekce 02 – Závody aut ve Scratchi (`temata/02-zavody-aut/{index,ucitel}.html`):**
      - *Žákovská 10snímková 16:9 prezentace bez prozrazení řešení:* Přehled 4 fází + 7 gradovaných kroků (1. okruh + tráva + bílá čára, 2. Fialové auto na středu `⊕` směrem 90° + startovní pozice, 3. řízení šipkami v `opakuj stále`, 4. zpomalení na trávě + cíl `zastav všechno`, 5. červená překážka s odrazem zpět, 6. samostatný žlutý zrychlovač bez bloků, 7. duplikace do Žlutého auta s `W, A, D` a posunutým `y`) + závěrečná hra pro 2 hráče a 3 bonusy *Pro rychlíky* (stopky `Čas`, ohlášení vítěze, závod na 3 kola s kontrolním bodem).
      - *Učitelský metodický list (`ucitel.html`, PIN `OS2026`):* Kompletní poskládaná vzorová řešení včetně řešení pro stopky a vítěze, didaktické pořadí duplikace a klíčová upozornění na časté chyby (startovní dotyk bílé čáry, kolize barvy Žlutého auta se žlutým zrychlovačem). Aktualizován popis v `registry/textbooks.ts`.

82. **Dokončení 4úrovňové Metody 2 (Google AI Studio – 2D / 3D / Interaktivní učebnice kódu / Živá třídní hra s databází) v učebnici `/ucebnice/ai-tvorba`:**
    - **Úroveň 1 (`studio-u1` — Vektorová laboratoř SVG):** Z šablony i vzorového promptu odstraněny zmínky o výukových misích (čistě kreslení ↔ zavíratelný SVG kód) a doplněn odkaz na živou školní ukázku `https://gvimperk.github.io/Vektorova-laborator/`.
    - **Úroveň 2 · 3D (`studio-u2` — 3D vizualizace a hra v prohlížeči):** Přidána samostatná 3D technická hlavička `STUDIO_3D_BASE_HEADER` (čisté `three` + `OrbitControls` + `RoomEnvironment` + PBR + `CanvasTexture` + Web Audio), vzorový prompt **3D Stavba počítače** pro 9. třídu ZŠ (6 vnitřních komponent + 4 periferie, otáčení scénou, popisy a skóre), univerzální 3D šablona, fialový štítek `.subject-badge.u2` s ikonou 3D krychle a nová znovupoužitelná podpora **`demoUrl`** v `index.html`/`engine.js`/`tree.css` propojená přímo na živou školní ukázku `https://gvimperk.github.io/Stavba-PC/`.
    - **Úroveň 3 · Učebnice kódu (`studio-u3` — Interaktivní učebnice + Sandbox):** Přidána sdílená hlavička `STUDIO_SANDBOX_BASE_HEADER` (skutečný CPython `Pyodide v0.28.2` v inline ES Module Blob Web Workeru s 4s timeoutem a `Stop`, bezproblémové `input()` bez `window.prompt()`, čistý React editor bez konfliktů React 19, české vysvětlení chyb), vzorový prompt **Python Akademie** (2 režimy *Kurz* ↔ *Volný Sandbox*, 6 graduálních kapitol / 18 otestovaných úloh od `print()` po kontejnery a OOP, stupňované nápovědy), univerzální šablona pro jakýkoliv jazyk (Python / SQL / HTML), téma, počet kapitol i obtížnost a napojena živá ukázka `https://gvimperk.github.io/Python-akademie/`.
    - **Úroveň 4 · Živá třída (`studio-u4` — Živá třídní hra s databází):** Přidána 3dílná struktura promptu (`1. Technický základ` → `2. Připojení školní databáze Firebase [firebaseConfig]` vč. 4číselných kódů `1000–9999`, `inputMode="numeric"`, limitů délky a bezpečného mazání místností po jednotlivých kódech → `3. Lidské zadání aplikace`) se vzorem **Třídní Boss Fight (3D Cartoon)** (3 detailní cel-shaded 3D Bossové, QR kód s `?join=XXXX`, odlehčené mobilní UI žáka, 3 typy otázek, Superútok třídy, 3 vestavěné sady + Editor + školní knihovna s PINem `2026` + Demo režim s boty) a napojena živá ukázka `https://gvimperk.github.io/Tridni-Boss-Fight/`. Krok 2 se automaticky přepnul do vyvážené 4sloupcové mřížky `.has-5` s plnošířkovým *Vlastním projektem* dole.
    - **Zjednodušený a ověřený Krok 4 (`export.js` — 2 karty):** Karta 1 (*GitHub školní organizace → GitHub Pages*) zjednodušena na 3 kroky a 1 závěrečný prompt (řeší `base: "./"`, 404 na `/favicon.ico` i generování `.github/workflows/deploy.yml` s `node-version: 22` a `--legacy-peer-deps`) a karta 2 (*Jednorázová školní databáze Firebase Spark* pro Úroveň 4 + kopírovatelná bezpečnostní pravidla `Rules`); odebráno balení do 1 offline souboru.

83. **Přestavba Metody 3 (Google Antigravity – lokální agent na PC) a 2 třípromptové ukázky (`/ucebnice/ai-tvorba`):**
    - **Nová úvodní karta i přehled Metody 3 (`metody/antigravity/meta.js`):** Jasné odlišení od Google AI Studia — lokální agent pro celé portály s pravidly `AGENTS.md`, převod lokálních PDF/Word příprav na offline učebnice pod PINem, nativní jazyky mimo prohlížeč (`Python`, `C#`, `PowerShell`, `Arduino/ESP32`) a autonomní build + testy v prohlížeči.
    - **Rozšíření enginu pro vícekrokové prompty a diagram přípravy (`index.html`, `assets/css/tree.css`, `assets/js/engine.js`):** Přidán grafický pruh **Krok 0 (`prepSteps`)** jako 4 bílé rámečky propojené kruhovými šipkami `→` (responzivně `↓`), plná podpora přepínání více kroků i v záložce **Šablona (`templatePrompts[]`)** se synchronizovaným indexem kroku a podpora `.types-grid.has-1`.
    - **Ukázka 1 (`antigravity-portal` v `metody/antigravity/sablony.js`):** 3promptová sada pro tvorbu celé modulární předmětové učebnice (`Vite + React + TS + Tailwind + HashRouter`, sdílené `SubjectHub`, `ChapterShell` se 3 záložkami *Teorie | Interaktivní ukázka | Procvičování* bez PINu, `ReviewQuiz` + `AGENTS.md` + `doc/history.md`): **Prompt 1** (100 % univerzální technický základ nezávislý na předmětu) → **Prompt 2** (nastavení předmětu — vzor *DějepisLab*) → **Prompt 3** (opakovatelné přidávání kapitol — vzor *Kapitola 1: Karel IV. a Zlatý věk Koruny české* s interaktivní SVG mapou 1344–1378).
    - **Ukázka 2 (`antigravity-game` v `metody/antigravity/sablony.js`):** 3promptová sada pro tvorbu moderní **2.5D akční Indie hry bez externího herního enginu** (`Three.js` PBR + `UnrealBloomPass` post-processing, kloubový 3D hrdina bez pixel-artu, poolované 3D částice, nábojnice, déšť, blesky, *screen shake*, *hit-stop* a *slow-motion* exploze): **Prompt 1** (univerzální 2.5D engine v `src/engine/` + testovací aréna + `AGENTS.md`) → **Prompt 2** (vzor *Neo-Contra 2.5D*: kapsle `S/M/L/F/B`, 3 úrovně vč. vybuchujícího mostu a 3 vícefázových Bossů) → **Prompt 3** (procedurální synth-rock audio přes Web Audio API, lokální Co-op pro 2 hráče + Gamepad a návod na přidávání dalších úrovní), plus plná šablona pro vlastní 2.5D hru.
    - **Zjednodušený Krok 4 (`metody/antigravity/export.js` — 2 karty):** Odebrána karta balení do 1 offline `.html` souboru; ponecháno automatické nasazení na *GitHub Pages* (1 pokyn agentovi) a *Průběžné aktualizace / týmová práce* pro publikování dalších kapitol.

84. **Zabezpečení učitelských PINů (SHA-256), oprava CI/metadat a úklid portálu (P1 + P3):**
    - **Sjednocení učitelských PINů přes SHA-256 (`lib/crypto.ts`, `TaskKit.tsx`, `ScratchShared.tsx`, `MicrobitShared.tsx`, `ChartsPracticeChapter.tsx`, `isTestData.ts`, `InformationSystemsTestTab.tsx`, `GuiPresentationsTab.tsx`):** Zaveden společný `DEFAULT_TEACHER_PIN_HASH` a synchronní `verifyPinHash()`, odstraněn triviální PIN `1234`, plaintext heslo v `isTestData.ts` i zastaralé `alert('Nesprávný PIN')` v `TaskKit` (nahrazeno inline chybou a zavřením klávesou `Esc`).
    - **CI, skripty a ikony (`package.json`, `.github/workflows/deploy.yml`, `app/manifest.json`, `app/layout.tsx`):** Nahrazen nefunkční Next 16 skript `next lint` příkazem `npm run check`, CI upgradováno na **Node 22**, manifest přesunut do App Routeru (`app/manifest.json` s ikonami `intlab-icon-512.png` a `intlab-icon-512-rounded.png`) a v `app/layout.tsx` doplněno `metadataBase`, `openGraph.images` i `twitter` karta; smazán nepoužívaný `public/icon.jpg` (474 KB).
    - **Rozšíření kontroly integrity (`scripts/verify-integrity.mjs`):** Nově ověřuje routy obou škol (`defaultSchool.ts` + `zsSchool.ts`), validitu `app/manifest.json` a existenci ikon v `public/` i absenci triviálních plaintext PINů v klíčových modulech.

85. **Sjednocení zbývajících kvízů na `TopicReviewQuiz` a odstranění všech prohlížečových `alert()` / `confirm()` oken:**
    - **Migrace starších kvízů (Pravidlo 15):** Převedeny `TestReviewQuiz.tsx` (`388 ➔ 41` řádků + čistá data bez spoilerových nadpisů v `testReviewData.ts`) a `ProcessQuizTab.tsx` (OSS 2 – Procesy a certifikáty, doplněna podrobná didaktická vysvětlení ke všem 5 otázkám) na jednotnou šablonu `TopicReviewQuiz`. *(Interaktivní vizuální RGB minihra `colors/Quiz.tsx` záměrně zachována jako barevná hra s dlaždicemi.)*
    - **Nový skleněný `ConfirmDialog` (`components/ui/ConfirmDialog.tsx`):** Nahrazeno všech zbývajících **13 nativních prohlížečových oken `alert()` / `confirm()`** napříč celým portálem (`WorksheetLayout`, `WorksheetKit`, `TopicReviewQuiz`, `JpegSimGame`, `GradebookSimulator`, `FlowchartToolbar`, `GuiEnvironmentLabTab`, `ProcessIntroWorksheetTab`, `VirtualMemoryLabTab`, `ProcessStatesLabTab`, `ProcessSwitchingLabTab`, `ProcessThreadsLabTab`) — v celém Next.js kódu portálu tak zůstává **0 nativních `alert()` / `confirm()` / `prompt()`**.

86. **Dekompozice 3 největších zbývajících monolitů (Pravidlo 13 — Priorita 2):**
    - **`registry/curriculum/schools/defaultSchool.ts` (`1 449 ➔ 12` řádků):** Rozděleno podle divizí a ročníků do `registry/curriculum/schools/divisions/` (`zsDivision.ts`, `generalSsDivision.ts`, `ssGrade1.ts`, `ssGrade2.ts`, `ssGrades3to4.ts`, `ssDivision.ts`) — každý modul má pod 435 řádků.
    - **`components/specializovana/operacni-systemy/procesy/CpuSwitchingSimulator.tsx` (`1 134 ➔ 188` řádků):** Vyčleněna datová logika kroků a 3 samostatné SVG pohledy do `procesy/cpu-switching/` (`cpuSwitchingData.ts`, `CpuRamDiagramSvg.tsx`, `CpuStateDiagramSvg.tsx`, `CpuTimelineSvg.tsx`).
    - **`components/ui/TopicReviewQuiz.tsx` (`797 ➔ 249` řádků):** Rozděleno do `components/ui/topic-review-quiz/` (`quizTypes.ts`, `TopicReviewQuestionCard.tsx`, `TopicReviewResultsView.tsx`) při 100 % zpětné kompatibilitě všech exportů.

87. **Zabezpečení Word exportů, automatický `<title>` ze zdroje pravdy a odstranění mrtvého `registry/lessons/`:**
    - **Bezpečné HTML escapování ve všech 5 vlastních Word exportech (`ProcessIntroWordExport.ts`, `VirtualMemoryWordExport.ts`, `ProcessStatesWordExport.ts`, `ProcessSwitchingWordExport.ts`, `ProcessThreadsWordExport.ts`):** Všechny žákovské vstupy (`studentName`, odpovědi v úkolech) nyní procházejí přes `escapeHtml()` a ukládají se jednotně přes `downloadWordDoc()` z `lib/wordExport.ts`, takže znaky `<`, `>`, `&` či `"` nemohou rozbít strukturu exportovaného `.doc` dokumentu ani vložit surové HTML.
    - **Automatický per-page `<title>` ze Single Source of Truth (`components/ui/GlobalPageTitle.tsx`, `app/layout.tsx`):** Přidána odlehčená komponenta `GlobalPageTitle`, která z aktivního kurikula, všech dostupných profilů škol, tematických plánů, nástrojů (`STANDALONE_TOOLS`) a učebnic (`STANDALONE_TEXTBOOKS`) — s bezpečným fallbackem na `<h1>` nebo nadřazenou sekci — automaticky nastavuje titulek záložky prohlížeče `<Název> | IntLab` napříč všemi 330+ stránkami.
    - **Odstranění mrtvého duplicitního registru (`registry/lessons/`, `registry/lessons.ts`, `registry/index.ts`, `registry/types.ts`, `outlineToLessons`) a CI hlídač `src="/..."` (`scripts/verify-integrity.mjs`, `AGENTS.md`):** Smazáno ~4 000 řádků nepoužívaného legacy registru (jediným zdrojem pravdy je `registry/curriculum/`), aktualizována Pravidla 10–11 v `AGENTS.md` a do `verify-integrity.mjs` přidána kontrola pevných kořenových `src="/..."` cest v `.tsx` souborech jako ochrana proti rozbitým obrázkům na GitHub Pages (`basePath: '/int-lab'`).

88. **Nahrazení 138 ručních placeholder/osnovových `page.tsx` jednou dynamickou routou `app/specializovana/[...slug]/page.tsx` (`generateStaticParams`):**
    - **Jediný datový zdroj pro chystané stránky (`registry/curriculum/placeholders.ts`, `registry/curriculum/dynamicSpecializovanaRoutes.ts`, `registry/curriculum/outlines/outlineTypes.ts`, `oss1Outlines.ts`):** Sjednoceny všechny neimplementované osnovy `ChapterOutlinePage` (60 podkapitol + 2 přímé lekce OSS 1 `zarizeni` a `planovac` přes `directParent`) i všech 26 chystaných lekcí Robotiky 1 a 2 (`LessonPlaceholderShell` s metadaty hardwaru napojenými na `ssGrades3to4.ts`).
    - **Jediná dynamická SSG routa (`app/specializovana/[...slug]/page.tsx`):** Server Component s `dynamicParams = false`, `generateStaticParams()` a `generateMetadata()` vygeneruje všech **88** aktivních chystaných stránek včetně statického `<title>` v HTML bez jediného kopírovaného souboru; při budoucí implementaci plné lekce stačí přidat vlastní `page.tsx` a označit položku jako hotovou.
    - **Úklid `app/specializovana/` a odstranění 50 osiřelých rout:** Smazáno **138 ručních `page.tsx` souborů** (70 `ChapterOutlinePage`, 62 `LessonPlaceholderShell` a 6 osiřelých `DynamicSubchapterHub` ze starších verzí kurikula OSS 2 a Robotiky) — počet `page.tsx` v `app/` klesl z `330` na **`193` (−42 %)**, počet generovaných statických stránek z `334` na **`284`** (odstraněno 50 nedosažitelných mrtvých stránek) a výstup `out/` se zmenšil z ~35 MB na **30,6 MB**.
    - **CI ochrana kolizí (`scripts/verify-integrity.mjs`):** Rozšířena kontrola integrity kurikula — ověřuje pokrytí všech 310 aktivních rout buď statickým `page.tsx`, nebo dynamickým `[...slug]` záznamem, hlídá absenci kolizí (stejná routa staticky i dynamicky) a zakazuje osiřelé dynamické routy mimo aktivní kurikulum.

89. **Rozšíření sekce Google Antigravity (Ukázka 3 · Nativní Python → `.exe`) a kompletní UX audit přehlednosti učebnice `/ucebnice/ai-tvorba`:**
    - **Očištění a zjednodušení Ukázky 1 (*Celá webová učebnice*) a benefitů Antigravity (`metody/antigravity/{meta,sablony,export}.js`):** Z Promptu 1–3 i z benefitů „Kdy se hodí“ odstraněny všechny vazby na IntLab, Prompt 1 zkrácen na třetinu s volnější strukturou záložek a explicitně jištěným návratem zpět na rozcestník; doplněn živý odkaz na ukázkovou učebnici `https://gvimperk.github.io/Dejepis-Lab/`.
    - **Nová Ukázka 3 (*Výukový desktopový program · Síťový radar*, Python + PySide6 → `.exe`):** 3krokový prompt pro 1.–2. ročník SŠ IT — 100 % Read-Only, čisté světlé UI bez překombinování, živé grafy dat dovnitř (Download) a ven (Upload) kreslené přes `QPainter`, 5 základních sloupců odchozích spojení se zjištěním firmy a státu zdarma (`ip-api.com/batch` + `ipwho.is` fallback + JSON cache), přehled otevřených portů dovnitř (`127.0.0.1` vs. `0.0.0.0`), překlady DNS (`doména ↔ IP`) a místní sítě (`IP ↔ MAC`), kompletní slovníček pojmů s nápovědami `?`, export HTML/CSV protokolu a samostatný exportní postup pro zabalení do `.exe` (`PyInstaller`).
    - **Nová Ukázka 4 (*Sketch-to-3D Studio · USB kamera → 3D model → `.STL`*):** 2krokový prompt (*1. Univerzální technický základ Python + OpenCV ArUco + lehký 3D QPainter prohlížeč + režim myší bez kamery* → *2. Aplikace Sketch-to-3D Studio*): tisk A5 šablony se 4 ArUco rohy a osou, 360° vytočení dutého tvaru (uzavřený U-řez stěny 2–5 mm + dno + pohled v řezu) i plného tvaru (*Vase Mode*), 4 povrchy, fasetování/zkroucení, hlídač převisů `> 50°` a export vodotěsného `.STL` pro 3D tiskárnu; v Kroku 2 tak Antigravity tvoří symetrický 2×2 přehled (2 webové + 2 nativní `.exe`).
    - **Kompletní UX a přehlednostní úprava celé učebnice (`index.html`, `tree.css`, `engine.js`, `metody/{canvas,studio,antigravity}/*`):**
      - Sjednocen úvod pro webové i desktopové (`.exe`) aplikace, přidán modální **`? Slovníček pojmů`** do horní lišty a dokončené kroky stepperu označeny fajfkou `✓` se zkrácenými štítky.
      - Doplněn vizuální **Krok 0** (rámečky se šipkami) i přímá tlačítka **„Otevřít Gemini ↗“** / **„Otevřít AI Studio ↗“** do hlaviček Kroku 2 a 3.
      - Zvětšeno okno promptu (`300–330 px`) + tlačítko **„Rozbalit celý / Sbalit“**, vždy viditelný proužek s upozorněním u šablon s `[závorkami]`, šipky `→` + popis kroku + tlačítko **„Další krok“** u 3promptových postupů a jasné kopírovací ikonky v liště „Rychlé doladění“.
      - Odstraněny duplicitní karty **Vlastní projekt** z Gemini Canvasu i Google AI Studia (čisté 2×2 přehledy 4 karet, každá má vlastní záložku Šablona), opraven chybný bod v limitech Canvasu, zlidštěny odborné pojmy na kartách a v Kroku 4 se automaticky předvybírá a rozbaluje relevantní exportní postup (včetně karty `.exe` u *Síťového radaru*).
    - **Nová Část 1 · Příprava projektu (4 čisté kroky) + 4. volba v Části 2 · Dialog s AI (`priprava/data.js`, `metody/dialog-ai.js`, `assets/css/prep.css`, `assets/js/prep.js`, `index.html`, `engine.js`, `registry/textbooks.ts`):**
      - Přidána čistá **úvodní rozcestníková stránka** se dvěma dominantními akčními kartami/tlačítky (**1. Příprava projektu** ↔ **2. Tvorba aplikace**, podpora hashů `#uvod` / `#priprava` / `#tvorba`), kontextovou horní navigací a rychlým přepínačem druhé části.
      - Obě části převedeny z nekonečného vertikálního scrollu na **jednostránkový krokový průvodce (1 krok = 1 přehledná obrazovka)** s jednotným orientačním záhlavím, sbaleným blokem *Kdy se hodí / Na co pamatovat* v Kroku 2 Části 2 a přísným vizuálním odlišením **klikatelných 3D tlačítek** od plochých **neklikatelných štítků a informačních rámečků**.
      - **Část 1 · 4 čisté kroky bez zbytečných formulářů a bez Kroku 5:** Horní lišta `Přehled → 1 Rozbor → 2 Rešerše → 3 Návrh → 4 Konečný prompt`; každá stránka zobrazuje 1řádkový recept `1 → 2 → 3`, 1 klíčové pravidlo, ihned viditelnou kartu **statického šablonového promptu** se zvýrazněnými `[závorkami]` a sbalitelnou podrobnější nápovědu pod ním. Krok 4 využívá přímo adaptivní **Dialog s AI** (`metody/dialog-ai.js` — jediný zdroj pravdy), kde AI z Výstupu Kroku 3 vybere platformu (*web vs. `.exe`*) a vygeneruje konečný technicko-funkční prompt + 3 přímé zkratky na spuštění (`Krok 0`) a export v Části 2.
      - **Část 2 · Nová 4. možnost `Dialog s AI · Výběr nástroje a technický návrh` (`metody/dialog-ai.js`) + 3bodová připomínka testování na konci Exportu:** Nad 3 stávajícími kartami nástrojů (`Gemini Canvas`, `Google AI Studio`, `Google Antigravity`) přidána výrazná volba spouštějící univerzální adaptivní dialogový prompt (zjistí zkušenosti žáka, po 1 otázce s vysvětlením projde *web vs. `.exe`*, vybere 1 ze 3 bezplatných nástrojů a vygeneruje kompletní zadávací prompt rozdělený na Technickou architekturu a Konkrétní zadání) + 3 přímé zkratky na `Krok 0` a exporty vybraného nástroje + kompaktní 3bodová kontrola prototypu (test na 2–3 lidech, opravy, 1min ukázka) na konci stránky Export.
90. **Učebnice BBC micro:bit (`/ucebnice/microbit`) – Nový Blok 5 „Síť a rádio“ a Lekce 12 „Rádiové spojení dvou micro:bitů“:**
    - **Sdílené styly a vektorové SVG (`assets/css/{tokens,makecode,slides}.css`, `assets/js/microbit-svg.js`, `assets/js/catalog.js`):**
      - Přidán tematický blok **5. Síť a rádiová komunikace** (`#db2777`, `.eyebrow-pink`, `.step-num-pink`) a autentická barva MakeCode kategorie **Rádio** (`--mc-radio: #d6007d`, `.mc-radio`, `.mc-pill-radio`).
      - Do `microbit-svg.js` doplněno 7 offline vektorových síťových diagramů (`radio-hero`, `radio-oneway`, `radio-twoway`, `radio-ab-num`, `radio-ab-letter`, `radio-string`, `radio-channel0`) s pomocníkem `miniBoard()`.
      - Zaregistrována lekce `12-radio-zaklady` v `catalog.js` a aktualizována karta učebnice v `registry/textbooks.ts` (`12 lekcí · MakeCode`, `Síť & rádio`).
    - **Žákovská 16:9 prezentace (`temata/12-radio-zaklady/index.html`, 8 snímků):**
      - Postupná gradace dle standardu `TEXTBOOK_GUIDE.md`: Snímek 1 (úvod), Krok 1 (jednosměrné spojení Vysílač `A → 0` → Přijímač `"A"`, viditelné rozložené bloky pro novou kategorii Rádio), Krok 2 (obousměrná komunikace + smazání displeje zatřesením), Krok 3 (tlačítko `B → 1` a objevení proměnné `receivedNumber`), Krok 4 (výzva `A → "A"`, `B → "B"` bez spoilerů), Krok 5 (badatelská výzva `A+B` pro přenos celého textu bez háčků/čárek do 19 znaků — bloky skryté pod `💡`/`🧩`), Snímek 7 (třídní experiment na společném kanálu `0` – odposlech + reflexe *Čísla × Text*), Snímek 8 (Pro rychlíky: potvrzení doručení ACK `99`, ikony/náklony `2`/`3`, test dosahu a vysílacího výkonu `0–7`).
    - **Učitelský metodický list (`temata/12-radio-zaklady/ucitel.html`):**
      - Chráněn synchronním SHA-256 PIN zámkem (`teacher-lock.js`, `OS2026`), obsahuje časový rozvrh, tipy pro práci s dvojitým simulátorem MakeCode, kompletní poskládaná vzorová řešení `.mc-sm` ke všem krokům (včetně srovnání `když–jinak` vs. `když / jinak když`, přenosu řetězce `A+B` a prevence nekonečné smyčky u potvrzení ACK `99`), návodné otázky, časté chyby a čistý A4 portrait tisk.
91. **Učebnice BBC micro:bit (`/ucebnice/microbit`) – Nová Lekce 13 „Vzdálené počítadlo (dálkový ovladač)“ v Bloku 5:**
    - **Vektorové SVG diagramy & katalog (`assets/js/microbit-svg.js`, `assets/js/catalog.js`, `registry/textbooks.ts`):**
      - Doplněno 6 nových síťových diagramů (`radio-counter-hero`, `radio-counter-plus`, `radio-counter-ab`, `radio-counter-protocol`, `radio-counter-guard`, `radio-counter-feedback`).
      - Zaregistrováno téma `13-vzdalene-pocitadlo` do Bloku 5 (`Síť a rádio`) a aktualizován badge v `registry/textbooks.ts` (`13 lekcí · MakeCode`).
    - **Žákovská 16:9 prezentace (`temata/13-vzdalene-pocitadlo/index.html`, 7 snímků):**
      - Rozdělení rolí **Ovladač (vysílač)** × **Tabule (přijímač)**: Krok 1 (přičítání `+1` tlačítkem `A`, inspirováno PDF Úkolem 3), Krok 2 (rozšíření o odečítání `−1` tlačítkem `B`), Krok 3 (srovnání dvou protokolů: kódy `0/1` + podmínka vs. přímá změna `+1/−1` jedním blokem `změň počet o receivedNumber`), Krok 4 (zákaz záporných čísel `počet < 0` + reset na dálku `A+B`), Krok 5 (vizuální bliknutí `+`/`−` na ovladači + tóny na tabuli), Snímek 7 (Pro rychlíky: dvoje dveře `2→1` s limitem kapacity, bodový bonus `+5`, zrcadlení celkového stavu zpět na ovladač přes řetězec).
    - **Učitelský metodický list (`temata/13-vzdalene-pocitadlo/ucitel.html`):**
      - Chráněn `teacher-lock.js` (`OS2026`), obsahuje obě vzorová řešení pro příjem (`0/1` vs. `+1/−1`), kompletní řešení Ovladače i Tabule s resetem `0` / `"RESET"` a ochranou nad nulou, vysvětlení oddělení datových typů při zpětném zrcadlení stavu a tip na testování dvou rozdílných programů v `makecode.microbit.org/--multi`.
92. **Učebnice BBC micro:bit (`/ucebnice/microbit`) – Nová Lekce 14 „Morseova abeceda přes rádio“ + tisková A4 pomůcka `pomucky/morseovka.html`:**
    - **Nová tisková A4 pomůcka (`pomucky/morseovka.html`, zaregistrována v `catalog.js` `AIDS` i u tématu `14`):**
      - 2 čisté tiskové strany A4: Strana 1 obsahuje 2× kontrastní tabulku Morseovy abecedy `A–Z` a `0–9` s přehledem kódů `0–3` k rozstřižení do dvojic; Strana 2 přináší 12 tajných šifrovacích kartiček ve 3 úrovních obtížnosti (včetně záludných testů `D`, `U`, `S`, `O`, `TIE`, `TEN` i dvouslovných zpráv `KOD BIT`, `PES SPI`, `JDE TO`, `AHOJ TY`).
    - **Vektorové SVG diagramy (`assets/js/microbit-svg.js`, `catalog.js`, `registry/textbooks.ts`):**
      - Doplněno 6 nových síťových diagramů (`radio-morse-hero`, `radio-morse-basic`, `radio-morse-bug1`, `radio-morse-bug2`, `radio-morse-mission`, `radio-morse-layers`), zaregistrováno téma `14-morseova-abeceda` a aktualizován badge v `registry/textbooks.ts` (`14 lekcí · MakeCode`).
    - **Žákovská 16:9 prezentace (`temata/14-morseova-abeceda/index.html`, 7 snímků) a metodický list (`ucitel.html` pod PINem `OS2026`):**
      - Iterativní ladění vlastního protokolu: Krok 1 (základní telegraf `A → 0` tečka / `B → 1` čárka s 5×5 LED), Krok 2 (odhalení splývání na `D`/`U`, oprava zhasínáním a řízením tempa `500 ms` přijímač × `700 ms` vysílač se zobrazením odeslaného tvaru + krátký/dlouhý tón micro:bitu v2), Krok 3 (odhalení ztráty hranic písmen na `TIE`/`TEN`, řídicí kódy `A+B → 2 → "/"` a `zatřesení → 3 → "✓"`), Krok 4 (tajná víceslovná mise bez mluvení s mezerou `//` přes dvojité `A+B`), Snímek 6 (reflexe 3 vrstev síťového protokolu), Snímek 7 (Pro rychlíky: obousměrná stanice, telegraf poslepu a digitální záznamník písmene přes `spoj`).
93. **Základní škola (Informatika 6) – Nová kapitola „Práce s daty“ (`/informatika/prace-s-daty`) a podkapitola 1 „Porovnáváme a prezentujeme data“ (`/informatika/prace-s-daty/porovnavame`):**
    - **Kurikulum & Routy (`registry/curriculum/schools/divisions/zsDivision.ts`, `app/informatika/prace-s-daty/page.tsx`, `app/informatika/prace-s-daty/porovnavame/page.tsx`, `doc/curriculum/INF_ZS.md`):**
      - Přidána kapitola `Práce s daty` (`tag: 'dat'`, `hasSubchapters: true`, ikona `BarChart3`) s rozcestníkem `DynamicSubchapterHub` a 1. podkapitolou `Porovnáváme a prezentujeme data` (`#PD1`) připravenou na přidávání dalších úloh.
    - **Modulární interaktivní trénink 15 příkladů (`components/informatika/prace-s-daty/`):**
      - Štíhlý orchestrátor `DataPresentationChapter.tsx` (`FsChapterShell`, stepper `1–15`, `useLocalStorage`, nápověda, kontrola shody, závěrečný přehled) + datový model `dataMatchTypes.ts` a `dataMatchPuzzles.ts`.
      - **15 postupně gradovaných příkladů ve 4 úrovních obtížnosti:** od jedné chybějící hodnoty v tabulce či grafu (Úroveň 1: příklady 1–4) přes dvojice úprav (Úroveň 2: 5–8) a kombinované úlohy se 2 datovými řadami (Úroveň 3: 9–12) až po mistrovské úlohy s 5 souběžnými úpravami v tabulce i v grafu včetně opravy posunutých pruhů (Úroveň 4: 13–15).
      - **5 interaktivních typů SVG grafů (`DataMatchChart.tsx` + `charts/`):** svislý sloupcový a sdružený 2řadý (`BarAndGroupedChart.tsx`), vodorovný pruhový (`HorizontalBarChart.tsx`), spojnicový (`LineInteractiveChart.tsx`) a výsečový koláčový (`PieInteractiveChart.tsx`) s přímým klikáním na mřížku i krokovými tlačítky `−`/`+`.
      - **3 rozložení tabulek (`DataMatchTable.tsx`):** svislá, vodorovná a dvourozměrná matice (v obou orientacích) se střídáním barevných palet i levého/pravého pořadí modelů.
94. **Učebnice Scratch (`/ucebnice/scratch`) – Sloučení projektů do kapitoly „1. Projekty“, nová kapitola „2. Události, vstupy“ a Lekce 03 „Chytání jablka“:**
    - **Katalog, filtrovací tlačítka a vektorové SVG scény (`assets/js/catalog.js`, `assets/js/scratch-svg.js`, `registry/textbooks.ts`):**
      - Sloučeny původní bloky *Grafika, pero a interaktivní nástroje* a *Arkádové hry a ovládání postav* do jedné kapitoly **1. Projekty** (`id: 'projekty'`, lekce `01-kreslici-program` a `02-zavody-aut`), a přidána kapitola **2. Události, vstupy** (`id: 'udalosti'`, tyrkysový akcent `#0d9488`, automaticky v horní pilulkové liště na rozcestníku učebnice) s lekcí `03-chytani-jablka` (9 snímků, 1 vyučovací hodina).
      - Do `scratch-svg.js` doplněno 7 vektorových herních scén (`catch-complete`, `catch-bowl`, `catch-fall`, `catch-random`, `catch-touch`, `catch-score`, `catch-hazard`) a tematická ikona `apple-bowl`; aktualizována karta učebnice v `registry/textbooks.ts` (`3 lekce · Scratch 3.0`, `Chytání jablka`, `Události & vstupy`).
    - **Žákovská 16:9 prezentace (`temata/03-chytani-jablka/index.html`, 9 snímků) a metodický list (`ucitel.html` pod PINem `OS2026`):**
      - Stručná a jednoznačná gradace bez zmínky o ročníku: Snímek 1–2 (úvod a 4 fáze), Krok 1 (miska `Bowl` ovládaná událostmi `po stisku klávesy` se zobrazenými rozloženými bloky pro jednu stranu), Krok 2 (jablko `Apple` padající shora a vracející se po dotyku okraje — bez spoileru pasti s horním okrajem, žáci si ji objeví a opraví sami), Krok 3 (náhodné `x`), Krok 4 (dotek s `Bowl`), Krok 5 (proměnná `skóre` `+1` / `−1`), Krok 6 (bonusová nebezpečná padající postava ukončující hru přes `zastav všechno`) a Snímek 9 (*Pro rychlíky*: plynulé ovládání misky v `opakuj stále`, zvuky + zlaté jablko za `+3`, zrychlování / 3 životy).
      - Metodický list `ucitel.html` obsahuje časový rozvrh, obě varianty ovládání misky, kompletní vzorové řešení pro `Apple` (včetně obou oprav pasti `dotýkáš se okraj?`: bezpečné `y: 145` vs. `souřadnice y < -165`), vzorové řešení překážky se zpožděním startu (`skryj se → čekej 2 s → ukaž se`), návodné otázky a časté chyby.
95. **SEO příprava portálu pro vyhledávače (Google & Seznam) a profesionální sdílení (`https://mloud.github.io/int-lab/`):**
    - **Ochrana učitelských řešení před indexací (`public/ucebnice/**/ucitel*.html`, `scripts/verify-integrity.mjs`, `doc/TEXTBOOK_GUIDE.md`):** Do všech 19 učitelských HTML souborů doplněno `<meta name="robots" content="noindex, nofollow">` a zavedena automatická CI kontrola v `verify-integrity.mjs` (spolu s kontrolou `teacher-lock.js` a `public/og-banner.png`).
    - **Automatický `sitemap.xml` a `robots.txt` (`app/sitemap.ts`, `app/robots.ts`):** Při každém statickém buildu (`force-static`) se z jediného zdroje pravdy vygeneruje kompletní mapa všech veřejných stránek kurikula, nástrojů i žákovských lekcí učebnic (s vyloučením `ucitel*`, `hidden`, `unavailable` a testů `isTest`) + `robots.txt` s odkazem na sitemapu.
    - **Sémantické odkazy `<Link>` / `<a>` v celé navigaci (`SchoolDivisionCard.tsx`, `SubjectSelection.tsx`, `HomepageTextbooksSection.tsx`, `HomepageToolsSection.tsx`, `TechnicalCard.tsx`, `DynamicDivisionHub.tsx`, `DynamicSubjectHub.tsx`, `DynamicSubchapterHub.tsx`):** Všechny navigační karty od hlavní stránky až po podkapitoly, tematické plány a procvičovací hry nyní vykreslují skutečné HTML odkazy `<a href>` (plná procházitelnost pro Googlebot/SeznamBot + otevírání v nové kartě prostředním tlačítkem myši).
    - **OpenGraph banner `1200×630` + JSON-LD + meta tagy učebnic (`public/og-banner.png`, `app/layout.tsx`, `public/ucebnice/{microbit,ai-tvorba,scratch}/index.html`):** Vygenerován široký náhledový banner pro sdílení na sítích (`summary_large_image`), doplněna strukturovaná data `Schema.org` (`WebSite` + `CollectionPage`), `canonical`, `robots` a vlastní popisky/OG tagy všech 3 samostatných učebnic.
