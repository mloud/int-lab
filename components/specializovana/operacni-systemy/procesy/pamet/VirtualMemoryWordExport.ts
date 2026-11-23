import { VirtualMemoryWorksheetAnswers } from './VirtualMemoryTypes';

export const exportVirtualMemoryWord = (
  studentName: string,
  answers: VirtualMemoryWorksheetAnswers
) => {
  const date = new Date().toLocaleDateString('cs-CZ');

  const htmlContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset='utf-8'>
      <title>Laboratorní protokol: Virtuální paměť a stránkovací soubor</title>
      <style>
        body { font-family: Calibri, 'Segoe UI', Arial, sans-serif; font-size: 11pt; line-height: 1.5; color: #1e293b; margin: 20mm; }
        h1 { color: #0f172a; font-size: 18pt; border-bottom: 2pt solid #0284c7; padding-bottom: 4px; margin-bottom: 10px; }
        h2 { color: #0369a1; font-size: 12pt; margin-top: 14px; margin-bottom: 6px; border-bottom: 1pt solid #cbd5e1; padding-bottom: 2px; }
        .meta { font-size: 10pt; margin-bottom: 14px; color: #475569; background: #f8fafc; padding: 8px 12px; border: 1pt solid #e2e8f0; }
        .intro-box { font-size: 10pt; background: #f0f9ff; border-left: 3pt solid #0284c7; padding: 8px 12px; margin-bottom: 12px; color: #0369a1; }
        .task { margin-bottom: 12px; padding: 8px 12px; background: #fafafa; border-left: 3pt solid #38bdf8; }
        .field-label { font-weight: bold; font-size: 10pt; color: #334155; margin-top: 6px; }
        .field-value { font-size: 10.5pt; color: #0f172a; background: #ffffff; padding: 5px 8px; border: 1pt solid #cbd5e1; margin-bottom: 6px; min-height: 22px; }
        table { width: 100%; border-collapse: collapse; margin-top: 6px; margin-bottom: 8px; }
        th, td { border: 1pt solid #cbd5e1; padding: 6px 8px; text-align: left; font-size: 10pt; }
        th { background-color: #e0f2fe; color: #0369a1; font-weight: bold; }
        .note { font-size: 9.5pt; background: #fef3c7; border: 1pt solid #f59e0b; padding: 8px 12px; margin-top: 12px; }
      </style>
    </head>
    <body>
      <h1>Laboratorní protokol: Virtuální paměť a stránkovací soubor ve Windows</h1>
      <div class="meta">
        <strong>Jméno a příjmení studenta:</strong> ${studentName || '........................................'}<br/>
        <strong>Datum:</strong> ${date} | <strong>Předmět:</strong> Operační systémy 1 — Blok 3: Virtuální paměť a paging
      </div>

      <div class="intro-box">
        <strong>Klíčový princip virtuální paměti:</strong><br/>
        Položka <em>„Potvrzeno“</em> ve Windows představuje <strong>slib virtuální paměti, který Windows dal běžícím programům:</strong> např. <strong>24,8 GB / 33,9 GB</strong>.<br/>
        První číslo udává celkovou paměť garantovanou procesům (v RAM i na disku). Druhé číslo je celkový možný strop: <code>Fyzická RAM + pagefile.sys</code>.
      </div>

      <!-- ÚLOHA 1 -->
      <h2>1. Úloha: Fyzická RAM vs. Celková virtuální paměť</h2>
      <div class="task">
        <p style="font-size: 10pt; color: #64748b; margin-top: 0;">
          Postup: <code>Ctrl + Shift + Esc</code> (Správce úloh) &rarr; záložka <strong>Výkon</strong> &rarr; <strong>Paměť</strong>.
        </p>

        <div class="field-label">1. Celkové množství fyzické RAM v PC:</div>
        <div class="field-value">${answers['t1_physical_ram'] || 'Nevyplněno'}</div>

        <div class="field-label">2. Celkové množství virtuální paměti (druhé číslo za lomítkem u položky Potvrzeno = RAM + swap):</div>
        <div class="field-value">${answers['t1_virtual_memory'] || 'Nevyplněno'}</div>

        <div class="field-label">Rozdíl (odhadovaná velikost stránkovacího souboru pagefile.sys):</div>
        <div class="field-value">${answers['t1_swap_diff'] || 'Nevyplněno'}</div>
      </div>

      <!-- ÚLOHA 2 -->
      <h2>2. Úloha: Experiment A – Alokace 3 GB za 10 sekund</h2>
      <div class="task">
        <p style="font-size: 10pt; color: #64748b; margin-top: 0;">
          Parametry v aplikaci: Cílová alokace = 3072 MB | Doba náběhu = 10 s.
        </p>

        <div class="field-label">Konečný Working Set procesu (fyzická RAM v MB ze snapshotu):</div>
        <div class="field-value">${answers['t2_workingset'] || 'Nevyplněno'}</div>

        <div class="field-label">Virtual Memory procesu (virtuální prostor v MB):</div>
        <div class="field-value">${answers['t2_virtual'] || 'Nevyplněno'}</div>

        <div class="field-label">O kolik se ve Správci úloh zvedla položka „Potvrzeno“ (první číslo před lomítkem)?</div>
        <div class="field-value">${answers['t2_committed_delta'] || 'Nevyplněno'}</div>

        <div class="field-label">Co se stalo po stisku ENTER pro uvolnění paměti?</div>
        <div class="field-value">${answers['t2_release_effect'] || 'Nevyplněno'}</div>
      </div>

      <!-- ÚLOHA 3 -->
      <h2>3. Úloha: Extrémní test B – Pokus o alokaci maxima 32 GB za 10 sekund</h2>
      <div class="task">
        <p style="font-size: 10pt; color: #64748b; margin-top: 0;">
          Parametry v aplikaci: Cílová alokace = 32768 MB (32 GB) | Doba náběhu = 10 s.
        </p>

        <div class="field-label">Průběh alokace: Podařilo se programu alokovat celých 32 GB? Kolik MB se stihlo alokovat?</div>
        <div class="field-value">${answers['t3_allocated_result'] || 'Nevyplněno'}</div>

        <div class="field-label">Reakce systému: Co přesně se stalo v programu a ve Windows (OutOfMemoryException, varování, zásek)?</div>
        <div class="field-value">${answers['t3_error_behavior'] || 'Nevyplněno'}</div>

        <div class="field-label">Závěrečné vysvětlení: Proč program nemohl alokovat 32 GB, přestože počítač má třeba 32 GB RAM?</div>
        <div class="field-value">${answers['t3_explanation_limit'] || 'Nevyplněno'}</div>
      </div>

      <div class="note">
        <strong>Poznámka učitele / hodnocení:</strong><br/><br/>
        Body: ......... / 10 &nbsp;&nbsp;&nbsp;&nbsp; Známka: ......... &nbsp;&nbsp;&nbsp;&nbsp; Podpis: ........................................
      </div>
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff', htmlContent], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const sanitizedStudent = studentName.trim().replace(/\s+/g, '_') || 'student';
  link.download = `Protokol_Virtualni_Pamet_${sanitizedStudent}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
