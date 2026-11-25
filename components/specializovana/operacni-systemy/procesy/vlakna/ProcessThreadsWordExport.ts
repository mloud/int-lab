import { ProcessThreadsWorksheetAnswers } from './ProcessThreadsTypes';

export const exportProcessThreadsWord = (
  studentName: string,
  answers: ProcessThreadsWorksheetAnswers
) => {
  const date = new Date().toLocaleDateString('cs-CZ');
  const detectedCores = answers['t1_logical_cores']?.trim() || 'N (z Úlohy 1)';
  const parsedCores = answers['t1_logical_cores'] ? parseInt(answers['t1_logical_cores'].trim(), 10) : NaN;
  const chartUpperBoundLabel =
    !isNaN(parsedCores) && parsedCores > 0
      ? `${parsedCores + 5} (${parsedCores} + 5)`
      : 'počet logických jader + 5';

  const htmlContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset='utf-8'>
      <title>Praktický list: Vlákna a výpočetní zátěž CPU</title>
      <style>
        body { font-family: Calibri, 'Segoe UI', Arial, sans-serif; font-size: 11pt; line-height: 1.45; color: #1e293b; margin: 18mm; }
        h1 { color: #1e1b4b; font-size: 17pt; border-bottom: 2pt solid #4338ca; padding-bottom: 4px; margin-bottom: 10px; }
        h2 { color: #3730a3; font-size: 12pt; margin-top: 14px; margin-bottom: 6px; border-bottom: 1pt solid #cbd5e1; padding-bottom: 2px; }
        .meta { font-size: 10pt; margin-bottom: 12px; color: #475569; background: #f8fafc; padding: 8px 12px; border: 1pt solid #e2e8f0; }
        .task { margin-bottom: 10px; padding: 8px 12px; background: #fafafa; border-left: 3pt solid #6366f1; }
        .field-label { font-weight: bold; font-size: 10pt; color: #334155; margin-top: 6px; }
        .field-value { font-size: 10.5pt; color: #0f172a; background: #ffffff; padding: 5px 8px; border: 1pt solid #cbd5e1; margin-bottom: 6px; min-height: 20px; }
        .chart-placeholder { font-size: 10pt; color: #64748b; background: #ffffff; padding: 22px 12px; border: 1pt dashed #94a3b8; text-align: center; margin-top: 6px; margin-bottom: 8px; }
        table { width: 100%; border-collapse: collapse; margin-top: 6px; margin-bottom: 8px; }
        th, td { border: 1pt solid #cbd5e1; padding: 6px 8px; text-align: left; font-size: 10pt; }
        th { background-color: #e0e7ff; color: #1e1b4b; font-weight: bold; }
        .note { font-size: 9.5pt; background: #fef3c7; border: 1pt solid #f59e0b; padding: 8px 12px; margin-top: 12px; }
      </style>
    </head>
    <body>
      <h1>Praktický list: Vlákna (Threads) a výpočetní zátěž CPU</h1>
      <div class="meta">
        <strong>Jméno a příjmení studenta:</strong> ${studentName || '........................................'}<br/>
        <strong>Datum:</strong> ${date} | <strong>Předmět:</strong> Operační systémy 1 — Procesy a vlákna<br/>
        <strong>Testovací výpočet:</strong> Suma sin(x) * cos(x) v rozsahu 1 .. 500 000 000 (průměr ze 3 měření)
      </div>

      <!-- ÚLOHA 1 -->
      <h2>1. Úloha: Zjištění počtu logických jader procesoru</h2>
      <div class="task">
        <div class="field-label">Počet logických jader (logických procesorů) vašeho CPU:</div>
        <div class="field-value">${answers['t1_logical_cores'] || 'Nevyplněno'}</div>
      </div>

      <!-- ÚLOHA 2 -->
      <h2>2. Úloha: Srovnávací měření (1 vs. 6 vs. ${detectedCores} vláken)</h2>
      <div class="task">
        <table border="1">
          <tr>
            <th style="width: 22%;">Počet vláken</th>
            <th style="width: 28%;">Vytížené logické procesory</th>
            <th style="width: 24%;">Celkové vytížení CPU (%)</th>
            <th style="width: 26%;">Průměrný čas ze 3 měření (s)</th>
          </tr>
          <tr>
            <td><strong>1 vlákno</strong></td>
            <td>${answers['t1_loaded_graphs'] || 'Nevyplněno'}</td>
            <td>${answers['t1_total_cpu'] || 'Nevyplněno'}</td>
            <td>${answers['t1_time'] || 'Nevyplněno'}</td>
          </tr>
          <tr>
            <td><strong>6 vláken</strong></td>
            <td>${answers['t2_loaded_graphs'] || 'Nevyplněno'}</td>
            <td>${answers['t2_total_cpu'] || 'Nevyplněno'}</td>
            <td>${answers['t2_time'] || 'Nevyplněno'}</td>
          </tr>
          <tr>
            <td><strong>${detectedCores} vláken</strong></td>
            <td>${answers['t3_loaded_graphs'] || 'Nevyplněno'}</td>
            <td>${answers['t3_total_cpu'] || 'Nevyplněno'}</td>
            <td>${answers['t3_time'] || 'Nevyplněno'}</td>
          </tr>
        </table>
      </div>

      <!-- ÚLOHA 3 -->
      <h2>3. Úloha: Graf délky výpočtu v tabulkovém editoru (od 1 do ${chartUpperBoundLabel} vláken)</h2>
      <div class="task">
        <div class="chart-placeholder">
          [ Zde vložte zkopírovaný graf z tabulkového editoru (Ctrl + V) ]
        </div>
        <div class="field-label">Vlastní zhodnocení grafu (vývoj času od 1 vlákna až po počet logických jader + 5):</div>
        <div class="field-value">${answers['t5_chart_conclusion'] || 'Nevyplněno'}</div>
      </div>

      <!-- ÚLOHA 4 -->
      <h2>4. Úloha: Analýza výsledků a parametrů CPU pomocí AI</h2>
      <div class="task" style="border-left-color: #7c3aed;">
        <div class="field-label">Shrnutí z rozboru AI (porovnání naměřených dat s parametry CPU ze Správce úloh):</div>
        <div class="field-value">${answers['t6_ai_summary'] || 'Nevyplněno'}</div>
      </div>

      <div class="note">
        <strong>Poznámka k plánovači OS:</strong> I při použití 1 vlákna plánovač Windows během výpočtu střídá (přesouvá) vlákno mezi různými jádry, proto se v grafu Správce úloh může zdát, že je částečně zatíženo více jader.
      </div>
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff', htmlContent], {
    type: 'application/msword',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = studentName
    ? studentName
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/g, '_')
    : 'student';

  link.href = url;
  link.download = `prakticky_list_vlakna_${safeName}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
