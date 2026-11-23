import { ProcessThreadsWorksheetAnswers } from './ProcessThreadsTypes';

export const exportProcessThreadsWord = (
  studentName: string,
  answers: ProcessThreadsWorksheetAnswers
) => {
  const date = new Date().toLocaleDateString('cs-CZ');
  const detectedCores = answers['t1_logical_cores']?.trim() || 'počet logických jader z Úlohy 1';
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
        body { font-family: Calibri, 'Segoe UI', Arial, sans-serif; font-size: 11pt; line-height: 1.5; color: #1e293b; margin: 20mm; }
        h1 { color: #1e1b4b; font-size: 18pt; border-bottom: 2pt solid #4338ca; padding-bottom: 4px; margin-bottom: 10px; }
        h2 { color: #3730a3; font-size: 12pt; margin-top: 14px; margin-bottom: 6px; border-bottom: 1pt solid #cbd5e1; padding-bottom: 2px; }
        .meta { font-size: 10pt; margin-bottom: 14px; color: #475569; background: #f8fafc; padding: 8px 12px; border: 1pt solid #e2e8f0; }
        .task { margin-bottom: 12px; padding: 8px 12px; background: #fafafa; border-left: 3pt solid #6366f1; }
        .field-label { font-weight: bold; font-size: 10pt; color: #334155; margin-top: 6px; }
        .field-value { font-size: 10.5pt; color: #0f172a; background: #ffffff; padding: 4px 8px; border: 1pt solid #cbd5e1; margin-bottom: 6px; min-height: 20px; }
        .chart-placeholder { font-size: 10pt; color: #64748b; background: #ffffff; padding: 24px 12px; border: 1pt dashed #94a3b8; text-align: center; margin-top: 6px; margin-bottom: 8px; }
        table { width: 100%; border-collapse: collapse; margin-top: 6px; margin-bottom: 8px; }
        th, td { border: 1pt solid #cbd5e1; padding: 6px 8px; text-align: left; font-size: 10pt; }
        th { background-color: #e0e7ff; color: #1e1b4b; font-weight: bold; }
        .note { font-size: 10pt; background: #fef3c7; border: 1pt solid #f59e0b; padding: 8px 12px; margin-top: 14px; }
      </style>
    </head>
    <body>
      <h1>Praktický list: Vlákna (Threads) a výpočetní zátěž CPU</h1>
      <div class="meta">
        <strong>Jméno a příjmení studenta:</strong> ${studentName || '........................................'}<br/>
        <strong>Datum:</strong> ${date} | <strong>Předmět:</strong> Operační systémy 1 — Procesy a vlákna
      </div>

      <!-- ÚLOHA 1 -->
      <h2>1. Úloha: Zjištění počtu logických jader procesoru</h2>
      <div class="task">
        <div class="field-label">Počet logických jader (logických procesorů) vašeho CPU:</div>
        <div class="field-value">${answers['t1_logical_cores'] || 'Nevyplněno'}</div>
      </div>

      <!-- ÚLOHA 2 -->
      <h2>2. Úloha: Výpočet s 1 vláknem (Počet vláken = 1)</h2>
      <div class="task">
        <table border="1">
          <tr>
            <th style="width: 60%;">Sledovaný parametr</th>
            <th style="width: 40%;">Naměřená hodnota</th>
          </tr>
          <tr>
            <td>Počet vytížených logických procesorů</td>
            <td>${answers['t1_loaded_graphs'] || 'Nevyplněno'}</td>
          </tr>
          <tr>
            <td>Celkové vytížení CPU (%)</td>
            <td>${answers['t1_total_cpu'] || 'Nevyplněno'}</td>
          </tr>
          <tr>
            <td>Celkový čas výpočtu (s / ms)</td>
            <td>${answers['t1_time'] || 'Nevyplněno'}</td>
          </tr>
        </table>
      </div>

      <!-- ÚLOHA 3 -->
      <h2>3. Úloha: Výpočet se 6 vlákny (Počet vláken = 6)</h2>
      <div class="task">
        <table border="1">
          <tr>
            <th style="width: 60%;">Sledovaný parametr</th>
            <th style="width: 40%;">Naměřená hodnota</th>
          </tr>
          <tr>
            <td>Počet vytížených logických procesorů</td>
            <td>${answers['t2_loaded_graphs'] || 'Nevyplněno'}</td>
          </tr>
          <tr>
            <td>Celkové vytížení CPU (%)</td>
            <td>${answers['t2_total_cpu'] || 'Nevyplněno'}</td>
          </tr>
          <tr>
            <td>Celkový čas výpočtu (s / ms)</td>
            <td>${answers['t2_time'] || 'Nevyplněno'}</td>
          </tr>
        </table>
      </div>

      <!-- ÚLOHA 4 -->
      <h2>4. Úloha: Výpočet s plným počtem logických jader (Počet vláken = ${detectedCores})</h2>
      <div class="task">
        <table border="1">
          <tr>
            <th style="width: 60%;">Sledovaný parametr</th>
            <th style="width: 40%;">Naměřená hodnota</th>
          </tr>
          <tr>
            <td>Počet vytížených logických procesorů</td>
            <td>${answers['t3_loaded_graphs'] || 'Nevyplněno'}</td>
          </tr>
          <tr>
            <td>Celkové vytížení CPU (%)</td>
            <td>${answers['t3_total_cpu'] || 'Nevyplněno'}</td>
          </tr>
          <tr>
            <td>Celkový čas výpočtu (s / ms)</td>
            <td>${answers['t3_time'] || 'Nevyplněno'}</td>
          </tr>
        </table>
      </div>

      <!-- ÚLOHA 5 -->
      <h2>5. Úloha: Graf délky výpočtu v tabulkovém editoru (od 1 do ${chartUpperBoundLabel} vláken)</h2>
      <div class="task">
        <div class="chart-placeholder">
          [ Zde vložte zkopírovaný graf z tabulkového editoru (Ctrl + V) ]
        </div>
        <div class="field-label">Zhodnocení grafu (vývoj času od 1 vlákna až po počet logických jader + 5):</div>
        <div class="field-value">${answers['t5_chart_conclusion'] || 'Nevyplněno'}</div>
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
