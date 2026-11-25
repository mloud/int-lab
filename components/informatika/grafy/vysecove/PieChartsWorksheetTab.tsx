'use client';
import React from 'react';
import {
  FileSpreadsheet,
  HelpCircle,
  Smartphone,
  CheckSquare,
  Printer,
  FileDown,
} from 'lucide-react';
import { exportPieChartsWord } from './PieChartsWordExport';

export const PieChartsWorksheetTab: React.FC = () => {
  return (
    <div className="space-y-4 animate-in fade-in duration-500 max-w-5xl mx-auto">
      {/* =========================================================================
          TISKOVÉ STYLY: Zajišťují 100% tisk výhradně na 1 list A4 bez přetečení
      ========================================================================= */}
      <style>{`
        @page {
          size: A4 portrait;
          margin: 6mm 8mm;
        }
        @media print {
          html, body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
            font-size: 8.5pt !important;
          }
          body * {
            visibility: hidden;
          }
          #printable-a4-sheet, #printable-a4-sheet * {
            visibility: visible;
          }
          #printable-a4-sheet {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
            background: white !important;
          }
          .no-print {
            display: none !important;
          }
          .print-avoid-break {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>

      {/* Ovládací lišta: Netiskne se (tlačítka pro tisk a Word) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 p-3 bg-amber-50/80 rounded-2xl border border-amber-200">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-xs font-bold text-amber-950">
            Kompaktní formát: Celé zadání optimalizováno pro <strong>1 stránku A4</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => exportPieChartsWord()}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded-xl border border-slate-300 text-xs shadow-xs transition-colors cursor-pointer"
            title="Stáhnout pracovní list ve formátu Word (.doc)"
          >
            <FileDown className="w-4 h-4 text-indigo-600" />
            <span>Stáhnout Word</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-black rounded-xl text-xs shadow-sm hover:shadow-md transition-all cursor-pointer"
            title="Vytisknout pracovní list na 1 list A4 (nebo uložit jako PDF)"
          >
            <Printer className="w-4 h-4" />
            <span>Tisk na 1 list A4</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          ARCH PRACOVNÍHO LISTU (NA STRÁNCE NÁHLED A4, PŘI TISKU VLASTNÍ LIST A4)
      ========================================================================= */}
      <article
        id="printable-a4-sheet"
        className="bg-white rounded-2xl border-2 border-slate-300 shadow-md p-5 sm:p-6 text-slate-900 space-y-3 font-sans print:p-0 print:border-none print:shadow-none"
      >
        {/* HLAVIČKA ARCHU S METADATY PRO STUDENTA */}
        <div className="pb-2 border-b-2 border-amber-500 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h1 className="text-[14pt] font-black text-slate-900 uppercase tracking-tight leading-none">
              Analýza času u obrazovky (Screen Time)
            </h1>
          </div>

          <div className="flex items-center gap-4 text-[8pt] font-medium text-slate-700">
            <div>
              Jméno: <span className="inline-block border-b border-slate-500 w-36 h-3" />
            </div>
            <div>
              Třída: <span className="inline-block border-b border-slate-500 w-12 h-3" />
            </div>
            <div>
              Datum: <span className="inline-block border-b border-slate-500 w-16 h-3" />
            </div>
          </div>
        </div>

        {/* 1. SLOVNÍ ZADÁNÍ SE STATISTICKÝMI DATY */}
        <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-[8.2pt] leading-[1.32] text-slate-800 space-y-1.5 print:bg-white print:border-slate-300">
          <div className="flex items-center gap-1.5 font-black uppercase text-amber-950 text-[8.5pt]">
            <Smartphone className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>1. Výchozí text se statistickými daty: Lukášův týdenní přehled „Doba u obrazovky“</span>
          </div>

          <p className="text-justify">
            Deváťák Lukáš si v neděli večer otevřel v nastavení svého telefonu týdenní přehled{' '}
            <strong>Doba u obrazovky</strong>, aby zjistil, které aplikace mu za posledních 7 dnů
            sebraly nejvíce času (průměrně na telefonu strávil 3 hodiny a 20 minut denně).
          </p>
          <p className="text-justify">
            V přehledu našel celkem <strong>10 používaných aplikací</strong> v tomto pořadí: Na{' '}
            <strong>YouTube</strong> sledoval videa <strong>294 minut</strong> a přes{' '}
            <strong>WhatsApp</strong> si psal se spolužáky <strong>154 minut</strong>. Úplně
            nejvíce času strávil u krátkých videí na <strong>TikToku</strong>, kde mu telefon
            naměřil <strong>420 minut</strong>. Na sociální síti <strong>Instagram</strong> strávil{' '}
            <strong>210 minut</strong>, hraním mobilní hry <strong>Brawl Stars</strong>{' '}
            <strong>112 minut</strong> a poslechem hudby na <strong>Spotify</strong>{' '}
            <strong>84 minut</strong>.
          </p>
          <p className="text-justify">
            Zbylý čas připadl na drobnější aplikace: webový prohlížeč <strong>Chrome</strong> (
            <strong>49 minut</strong>), školní aplikaci <strong>Bakaláři</strong> (
            <strong>35 minut</strong>), navigaci <strong>Mapy.cz</strong> (
            <strong>28 minut</strong>) a <strong>Kalkulačku</strong> (<strong>14 minut</strong>).
          </p>
        </div>

        {/* 2. POŽADAVKY NA ZPRACOVÁNÍ V EXCELU (3 ČISTÉ SLOUPCE) */}
        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-300 space-y-1.5 print:bg-white">
          <div className="flex items-center gap-1.5 font-black uppercase text-slate-900 text-[8.5pt]">
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>2. Úkol v tabulkovém procesoru: Zpracování tabulky a tvorba výsečového grafu v MS Excelu</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[7.8pt] leading-[1.28]">
            <div className="flex items-start gap-1.5 p-2 rounded-lg bg-white border border-slate-200">
              <CheckSquare className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block font-black">Max. 7 položek a „Ostatní“</strong>
                Graf nesmí obsahovat více než 7 výsečí. Méně významné aplikace slučte do souhrnné kategorie <strong>Ostatní</strong>.
              </div>
            </div>

            <div className="flex items-start gap-1.5 p-2 rounded-lg bg-white border border-slate-200">
              <CheckSquare className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block font-black">Seřazení dat a „Ostatní“ na konci</strong>
                Data v tabulce seřaďte sestupně od největší hodnoty po nejmenší. Kategorie <strong>Ostatní</strong> však musí zůstat vždy na posledním řádku.
              </div>
            </div>

            <div className="flex items-start gap-1.5 p-2 rounded-lg bg-white border border-slate-200">
              <CheckSquare className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block font-black">Správně naformátovaný výsečový graf</strong>
                Vytvořte 2D výsečový graf s výstižným nadpisem a popisky dat v procentech (%). Nejdůležitější hodnota začíná <strong>na 12. hodině</strong> a výseč <strong>Ostatní</strong> graf uzavírá.
              </div>
            </div>
          </div>
        </div>

        {/* 3. OTÁZKY K DATŮM V GRAFU (VŠECH 5 OTÁZEK S LINKAMI PRO ZÁPIS) */}
        <div className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-200 space-y-1.5 print:bg-white print:border-slate-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-black uppercase text-blue-950 text-[8.5pt]">
              <HelpCircle className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>3. Otázky k datům ve vašem grafu (zapište pod graf v Excelu nebo na lístek):</span>
            </div>
          </div>

          <ol className="space-y-2 text-[8pt] text-slate-900 leading-[1.3]">
            <li className="p-1.5 bg-white rounded-lg border border-blue-200/80">
              <div className="flex items-start gap-1.5">
                <span className="w-4 h-4 rounded-full bg-blue-600 text-white font-black text-[7pt] flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <div className="flex-1">
                  <strong>Celkový čas a vítěz:</strong> Kolik minut (a kolik hodin) celkem strávil Lukáš za celý týden na telefonu a jaký procentuální podíl (%) z tohoto času zabírá samotná nejvyužívanější aplikace?
                  <div className="space-y-1 mt-1">
                    <div className="border-b border-dotted border-slate-400 h-3.5" />
                    <div className="border-b border-dotted border-slate-400 h-3.5" />
                  </div>
                </div>
              </div>
            </li>

            <li className="p-1.5 bg-white rounded-lg border border-blue-200/80">
              <div className="flex items-start gap-1.5">
                <span className="w-4 h-4 rounded-full bg-blue-600 text-white font-black text-[7pt] flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <div className="flex-1">
                  <strong>Hranice 50 % času:</strong> Které konkrétní aplikace (počítáno od 12. hodiny po směru hodinových ručiček) musíte zkombinovat, abyste překročili <strong>polovinu (50 %)</strong> veškerého času na telefonu?
                  <div className="space-y-1 mt-1">
                    <div className="border-b border-dotted border-slate-400 h-3.5" />
                    <div className="border-b border-dotted border-slate-400 h-3.5" />
                  </div>
                </div>
              </div>
            </li>

            <li className="p-1.5 bg-white rounded-lg border border-blue-200/80">
              <div className="flex items-start gap-1.5">
                <span className="w-4 h-4 rounded-full bg-blue-600 text-white font-black text-[7pt] flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <div className="flex-1">
                  <strong>Dominance sociálních sítí a videa:</strong> Kolik procent (%) času a kolik minut dohromady spolkla trojice největších aplikací (<strong>TikTok, YouTube a Instagram</strong>)?
                  <div className="space-y-1 mt-1">
                    <div className="border-b border-dotted border-slate-400 h-3.5" />
                    <div className="border-b border-dotted border-slate-400 h-3.5" />
                  </div>
                </div>
              </div>
            </li>

            <li className="p-1.5 bg-white rounded-lg border border-blue-200/80">
              <div className="flex items-start gap-1.5">
                <span className="w-4 h-4 rounded-full bg-blue-600 text-white font-black text-[7pt] flex items-center justify-center shrink-0 mt-0.5">
                  4
                </span>
                <div className="flex-1">
                  <strong>Váha kategorie „Ostatní“:</strong> Kolik minut a kolik procent (%) tvoří souhrnná výseč <strong>Ostatní</strong>? Které jednotlivé aplikace z hlavní šestky v grafu tato souhrnná kategorie svou velikostí překonala?
                  <div className="space-y-1 mt-1">
                    <div className="border-b border-dotted border-slate-400 h-3.5" />
                    <div className="border-b border-dotted border-slate-400 h-3.5" />
                  </div>
                </div>
              </div>
            </li>

            <li className="p-1.5 bg-white rounded-lg border border-blue-200/80">
              <div className="flex items-start gap-1.5">
                <span className="w-4 h-4 rounded-full bg-blue-600 text-white font-black text-[7pt] flex items-center justify-center shrink-0 mt-0.5">
                  5
                </span>
                <div className="flex-1">
                  <strong>Digitální detox (úspora 25 %):</strong> Pokud by chtěl Lukáš příští týden snížit svůj celkový čas u obrazovky přesně o <strong>čtvrtinu (25 %)</strong>, kolik minut by musel ušetřit a jakou kombinací aplikací z grafu by toho mohl dosáhnout?
                  <div className="space-y-1 mt-1">
                    <div className="border-b border-dotted border-slate-400 h-3.5" />
                    <div className="border-b border-dotted border-slate-400 h-3.5" />
                  </div>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </article>
    </div>
  );
};
