# Aktivní plánovací tabule: Operační systémy 1 (OSS 1) – Procesy a paměť

**Aktivní předmět:** Operační systémy 1 (1. ročník SŠ)  
**Obor:** 18-20-M/01 Informační technologie  
**Dotace:** 66 h ročně (33 výukových týdnů × 2 h)  
**Aktivní blok:** Blok 3: Procesy a správa operační paměti (6 h)  
**Výchozí routa:** `/specializovana/operacni-systemy-1/procesy`  
**Kurikulární profil:** `doc/curriculum/OSS1.md` | **Dedikovaný plán:** `doc/plans/PLAN_OSS1.md`

---

## 🎯 Přehled podkapitol Bloku 3 (Procesy a paměť)

| # | Tag | Podkapitola | Routa | Komponenty & Stav |
|---|:---:|---|---|---|
| 1 | `PR1` | **Úvod a vznik procesu** | `/procesy/uvod` | `ProcessIntroChapter.tsx` + `intro/` (Teorie + 9úkolový praktický list: Task Manager, `tasklist`, Process Explorer, Word export) – ✅ Hotovo |
| 2 | `PR2` | **Střídání procesů (Multitasking)** | `/procesy/stridani` | `ProcessSwitchingChapter.tsx` + `stridani/` + `CpuSwitchingSimulator.tsx` (Teorie, SVG simulátor přepnutí kontextu, 20 otázek `TopicReviewQuiz`, lab `perfmon.exe`, Word export) – ✅ Hotovo |
| 3 | `PR3` | **Životní cyklus a stavy** | `/procesy/stavy` | `ProcessStatesChapter.tsx` + `stavy/` (5stavový diagram New/Ready/Running/Blocked/Terminated, interaktivní simulátor 0–75 ms, 9 otázek `TopicReviewQuiz`, 5úkolový lab: `taskkill /F`, Suspend/Resume, afinita/priorita CPU, Word export) – ✅ Hotovo |
| 4 | `PR4` | **Vlákna (Threads)** | `/procesy/vlakna` | `ProcessThreadsChapter.tsx` + `vlakna/` (Teorie A–D s rozšířeným RAM/PCB schématem z PR1, SMT/HT, Race Condition/Mutex/Deadlock, interaktivní demo, 5úkolový laboratorní protokol s `PrvocislaThreads.exe` a exportem do Wordu) – ✅ Hotovo |
| 5 | `PR5` | **Virtuální paměť a stránkování** | `/procesy/virtualni-pamet` | `VirtualMemoryChapter.tsx` + `pamet/` (Teorie A–C s horizontální lištou RAM/disk a 3krokovým schématem zarovnaným vlevo, Simulátor stránkování & Page Fault, 3úkolový laboratorní protokol s C# zátěžovým programem na alokaci paměti a exportem do Wordu) – ✅ Hotovo |
| 6 | `PR-ADV` | **Pokročilá témata** | `/procesy/pokrocile` | `AdvancedProcessTopicsChapter.tsx` (Plánování CPU: FIFO, Round Robin; Alokátor paměti; Krokování instrukcí) – ✅ Hotovo |

---

## 📋 Navazující kontext a otevřené možnosti
- **Didaktická návaznost:** Žáci přicházejí z Bloku 1 (Von Neumannova architektura, CPU, RAM, registry) a Bloku 2 (Souborové systémy, FAT/NTFS, bootování).
- **Konzistence UI & šablon:** PR2 a PR3 již využívají standardní `TopicReviewQuiz` (Pravidlo 15) a modulární praktické listy s exportem do Wordu. PR4 (`ProcessThreadsChapter.tsx` – 19 KB) a PR5 (`VirtualMemoryChapter.tsx`) jsou připraveny pro případné doplnění opakovacích otázek (`TopicReviewQuiz`), laboratorních protokolů nebo hodnoceného testu (`TestWorksheetShell`).
