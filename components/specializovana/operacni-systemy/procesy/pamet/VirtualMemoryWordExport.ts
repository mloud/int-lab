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
      <title>Laboratorní protokol: Virtuální paměť a alokace RAM</title>
      <style>
        body { font-family: Calibri, 'Segoe UI', Arial, sans-serif; font-size: 10.5pt; line-height: 1.45; color: #1e293b; margin: 18mm; }
        h1 { color: #0f172a; font-size: 17pt; border-bottom: 2pt solid #0284c7; padding-bottom: 4px; margin-bottom: 10px; }
        h2 { color: #0369a1; font-size: 11.5pt; margin-top: 13px; margin-bottom: 6px; border-bottom: 1pt solid #cbd5e1; padding-bottom: 2px; }
        .meta { font-size: 10pt; margin-bottom: 12px; color: #475569; background: #f8fafc; padding: 8px 12px; border: 1pt solid #e2e8f0; }
        .task { margin-bottom: 10px; padding: 8px 12px; background: #fafafa; border-left: 3pt solid #38bdf8; }
        .field-label { font-weight: bold; font-size: 9.5pt; color: #334155; margin-top: 5px; }
        .field-value { font-size: 10pt; color: #0f172a; background: #ffffff; padding: 4px 8px; border: 1pt solid #cbd5e1; margin-bottom: 5px; min-height: 18px; }
        table { width: 100%; border-collapse: collapse; margin-top: 6px; margin-bottom: 6px; }
        th, td { border: 1pt solid #cbd5e1; padding: 5px 7px; text-align: left; font-size: 9.5pt; }
        th { background-color: #e0f2fe; color: #0369a1; font-weight: bold; }
      </style>
    </head>
    <body>
      <h1>Laboratorní protokol: Virtuální paměť a alokace RAM ve Windows</h1>
      <div class="meta">
        <strong>Jméno a příjmení studenta:</strong> ${studentName || '........................................'}<br/>
        <strong>Datum:</strong> ${date} | <strong>Předmět:</strong> Operační systémy 1 — Virtuální paměť a stránkování
      </div>

      <!-- ÚLOHA 1 -->
      <h2>1. Úloha: Zjištění paměti počítače</h2>
      <div class="task">
        <table border="1">
          <tr>
            <th style="width: 33%;">Celková fyzická RAM</th>
            <th style="width: 33%;">Volná RAM (K dispozici)</th>
            <th style="width: 34%;">Celková virtuální paměť (Potvrzeno – 2. hodnota)</th>
          </tr>
          <tr>
            <td>${answers['t1_physical_ram'] || 'Nevyplněno'}</td>
            <td>${answers['t1_free_ram'] || 'Nevyplněno'}</td>
            <td>${answers['t1_virtual_memory'] || 'Nevyplněno'}</td>
          </tr>
        </table>
      </div>

      <!-- ÚLOHA 2 -->
      <h2>2. Úloha: Kontrolovaná alokace 3 GB (3072 MB za 10 s)</h2>
      <div class="task">
        <table border="1">
          <tr>
            <th style="width: 24%;">Okamžik měření</th>
            <th style="width: 24%;">Proces v RAM (MB)</th>
            <th style="width: 24%;">Proces v pagefile.sys (MB)</th>
            <th style="width: 28%;">PC fyzická RAM (obsazeno / %)</th>
          </tr>
          <tr>
            <td><strong>Před alokací</strong></td>
            <td>${answers['t2_before_proc'] || 'Nevyplněno'}</td>
            <td>${answers['t2_before_pagefile'] || 'Nevyplněno'}</td>
            <td>${answers['t2_before_ram'] || 'Nevyplněno'}</td>
          </tr>
          <tr>
            <td><strong>Po alokaci (3 072 MB)</strong></td>
            <td>${answers['t2_after_proc'] || 'Nevyplněno'}</td>
            <td>${answers['t2_after_pagefile'] || 'Nevyplněno'}</td>
            <td>${answers['t2_after_ram'] || 'Nevyplněno'}</td>
          </tr>
          <tr>
            <td><strong>Po uvolnění (Enter)</strong></td>
            <td colspan="2"><em>Proces skončil (0 MB v RAM i v pagefile.sys)</em></td>
            <td>${answers['t2_free_ram'] || 'Nevyplněno'}</td>
          </tr>
        </table>
      </div>

      <!-- ÚLOHA 3 -->
      <h2>3. Úloha: Překročení volné fyzické RAM (Volná RAM + 2 GB za 12 s)</h2>
      <div class="task" style="border-left-color: #d97706;">
        <table border="1">
          <tr>
            <th style="width: 28%;">a1) Zadaná velikost (MB)</th>
            <th style="width: 36%;">a2) Proces v RAM vs. v pagefile.sys</th>
            <th style="width: 36%;">a3) Co udělala celková virtuální paměť PC?</th>
          </tr>
          <tr>
            <td>${answers['t3_target_mb'] || 'Nevyplněno'}</td>
            <td>${answers['t3_proc_split'] || 'Nevyplněno'}</td>
            <td>${answers['t3_virt_mem'] || 'Nevyplněno'}</td>
          </tr>
        </table>

        <div class="field-label">b) Spadl program, nebo ho Windows zachránil? Jak?</div>
        <div class="field-value">${answers['t3_how_os_saved'] || 'Nevyplněno'}</div>
      </div>

      <!-- ÚLOHA 4 -->
      <h2>4. Úloha: Extrémní test – alokace celé fyzické RAM počítače</h2>
      <div class="task" style="border-left-color: #e11d48;">
        <div class="field-label">a) Podařilo se alokovat celou RAM, nebo došlo k chybě? Kolik MB se stihlo alokovat?</div>
        <div class="field-value">${answers['t4_allocated_result'] || 'Nevyplněno'}</div>

        <div class="field-label">b) Jak reagoval program a systém (OutOfMemoryException, zpomalení, disk)?</div>
        <div class="field-value">${answers['t4_system_reaction'] || 'Nevyplněno'}</div>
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
