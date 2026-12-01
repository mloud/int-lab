import { Gui1LabAnswers } from './guiEnvironmentData';

function esc(val?: string): string {
  return (val || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br/>');
}

export function exportGui1LabWord(studentName: string, answers: Gui1LabAnswers) {
  const dateStr = new Date().toLocaleDateString('cs-CZ');

  const html = `
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>Protokol GUI1 — Prostředí OS, konfigurace a ergonomie</title>
  <style>
    @page Section1 { size: A4; margin: 1.5cm 1.5cm 1.5cm 1.5cm; }
    div.Section1 { page: Section1; }
    body { font-family: Calibri, Arial, sans-serif; font-size: 10.5pt; color: #1e293b; line-height: 1.4; }
    h1 { font-size: 16pt; color: #312e81; margin: 0 0 4pt 0; }
    h2 { font-size: 12pt; color: #4338ca; border-bottom: 1.5pt solid #c7d2fe; padding-bottom: 2pt; margin: 14pt 0 6pt 0; }
    .meta { font-size: 9.5pt; color: #475569; margin-bottom: 12pt; }
    table { width: 100%; border-collapse: collapse; margin: 6pt 0 10pt 0; }
    th, td { border: 1pt solid #cbd5e1; padding: 5pt 7pt; text-align: left; vertical-align: top; font-size: 10pt; }
    th { background: #eef2ff; color: #312e81; font-weight: bold; }
    .ans { background: #f8fafc; border: 1pt solid #cbd5e1; padding: 6pt 8pt; margin: 4pt 0 8pt 0; min-height: 18pt; }
  </style>
</head>
<body>
<div class="Section1">
  <h1>Laboratorní protokol GUI1: Prostředí OS, konfigurace a ergonomie</h1>
  <div class="meta">
    <strong>Předmět:</strong> Operační systémy 1 (OSS 1) &nbsp;|&nbsp;
    <strong>Student:</strong> ${esc(studentName) || '___________________________'} &nbsp;|&nbsp;
    <strong>Datum:</strong> ${dateStr}
  </div>

  <h2>Úloha 1: Pitevna explorer.exe a dwm.exe ve Správci úloh</h2>
  <table>
    <tr>
      <th>Proces</th>
      <th>PID před restartem</th>
      <th>Spotřeba RAM</th>
    </tr>
    <tr>
      <td><strong>explorer.exe</strong> (Průzkumník Windows)</td>
      <td>${esc(answers.u1_exp_pid)}</td>
      <td>${esc(answers.u1_exp_ram)}</td>
    </tr>
    <tr>
      <td><strong>dwm.exe</strong> (Desktop Window Manager)</td>
      <td>${esc(answers.u1_dwm_pid)}</td>
      <td>${esc(answers.u1_dwm_ram)}</td>
    </tr>
  </table>
  <p><strong>1b) Co zmizelo po ukončení explorer.exe a co zůstalo na obrazovce?</strong></p>
  <div class="ans">${esc(answers.u1_crash_obs)}</div>
  <p><strong>1c) Nové PID procesu explorer.exe po znovuspuštění (změnilo se?):</strong></p>
  <div class="ans">${esc(answers.u1_new_pid)}</div>

  <h2>Úloha 2: Rychlá konfigurace přes Win + X a Win + R (.cpl applety)</h2>
  <p><strong>2a) Tři správcovské nástroje nalezené v menu Win + X:</strong></p>
  <div class="ans">${esc(answers.u2_winx)}</div>
  <table>
    <tr>
      <th>Applet (Win + R)</th>
      <th>Zjištěný údaj na tvém PC</th>
    </tr>
    <tr>
      <td><code>sysdm.cpl</code> — Přesný název počítače</td>
      <td>${esc(answers.u2_hostname)}</td>
    </tr>
    <tr>
      <td><code>ncpa.cpl</code> — Název aktivního síťového adaptéru</td>
      <td>${esc(answers.u2_adapter)}</td>
    </tr>
    <tr>
      <td><code>appwiz.cpl</code> — 1 nainstalovaný program + velikost/verze</td>
      <td>${esc(answers.u2_program)}</td>
    </tr>
  </table>

  <h2>Úloha 3: Ergonomie a produktivita v praxi</h2>
  <p><strong>3a) Zkratka pro rozložení oken (Snap Layouts) a zkušenost s mřížkou 2×2:</strong></p>
  <div class="ans">${esc(answers.u3_snap)}</div>
  <p><strong>3b) Zkratky pro virtuální plochy a historie schránky (Win + V) — k čemu se hodí v praxi?</strong></p>
  <div class="ans">${esc(answers.u3_ergo)}</div>
</div>
</body>
</html>`;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = (studentName || 'student').trim().replace(/\s+/g, '_');
  link.href = url;
  link.download = `OSS1_GUI1_Protokol_${safeName}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
