import { PracticeTask } from './practiceTypes';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function exportChartsPracticeToWord(
  task: PracticeTask,
  copiesPerPage: 1 | 2 | 3,
  showHeaderMeta: boolean,
  showTeacherSolution: boolean
) {
  const effectiveCopies = showTeacherSolution ? 1 : copiesPerPage;
  const badge = task.hideChartTypeForStudent
    ? 'Typ grafu zvol sám'
    : task.chartTypeLabel;

  const fontSize = effectiveCopies === 3 ? '8.5pt' : effectiveCopies === 2 ? '9.2pt' : '10pt';

  const buildSingleCopyHtml = () => {
    const metaRow =
      showHeaderMeta && !showTeacherSolution
        ? `<p style="font-size:8.5pt;margin:0 0 4pt 0;padding-bottom:3pt;border-bottom:1px solid #cbd5e1;">
             <b>Jméno:</b> _____________________________ &nbsp;&nbsp;
             <b>Třída:</b> _______ &nbsp;&nbsp;
             <b>Datum:</b> ____________
           </p>`
        : '';

    const storyHtml = task.storyParagraphs
      .map(
        (p, i) =>
          `<p style="margin:3pt 0;text-align:justify;">${
            i === 0 ? '<b>ZADÁNÍ:</b> ' : ''
          }${escapeHtml(p)}</p>`
      )
      .join('');

    const goalsHtml = `
      <div style="margin-top:5pt;padding-top:4pt;border-top:1px solid #cbd5e1;">
        <div style="font-weight:bold;text-transform:uppercase;font-size:8.2pt;margin-bottom:2pt;">Tvůj úkol (Tabulka a graf – bez vzorců):</div>
        ${task.taskGoals
          .map((g) => `<div style="margin:1.5pt 0;">&#9744; ${escapeHtml(g)}</div>`)
          .join('')}
      </div>
    `;

    const questionsHtml = `
      <div style="margin-top:5pt;padding-top:4pt;border-top:1px solid #cbd5e1;">
        <div style="font-weight:bold;text-transform:uppercase;font-size:8.2pt;margin-bottom:3pt;">Otázky k interpretaci grafu:</div>
        <ol style="margin:0;padding-left:15pt;">
          ${task.interpretationQuestions
            .map(
              (q) =>
                `<li style="margin-bottom:4pt;">${escapeHtml(q)}${
                  showTeacherSolution
                    ? ''
                    : '<br/><span style="color:#64748b;">..................................................................................................................................</span>'
                }</li>`
            )
            .join('')}
        </ol>
      </div>
    `;

    const rulesFooter = !showTeacherSolution
      ? `<div style="margin-top:4pt;padding-top:3pt;border-top:1px solid #e2e8f0;font-size:7.5pt;color:#475569;">
           <b>Pravidla:</b> Jednotky piš jen do záhlaví / formátu buněk • Nepoužívej 3D koláče • Osa Y začíná na 0 • Každý graf má výstižný název.
         </div>`
      : '';

    const teacherHtml = showTeacherSolution
      ? `<div style="margin-top:8pt;padding:6pt;border:1px dashed #b45309;background:#fffbeb;">
           <div style="font-weight:bold;font-size:9pt;color:#92400e;margin-bottom:4pt;">VZOROVÉ ŘEŠENÍ PRO UČITELE</div>
           ${task.teacherTables
             .map(
               (tbl) => `
                 <div style="font-weight:bold;font-size:8.5pt;margin:4pt 0 2pt 0;">${escapeHtml(tbl.title)}</div>
                 <table style="border-collapse:collapse;font-size:8.5pt;margin-bottom:6pt;">
                   <tr>${tbl.headers
                     .map(
                       (h) =>
                         `<th style="border:1px solid #64748b;padding:2pt 6pt;background:#f1f5f9;">${escapeHtml(
                           h
                         )}</th>`
                     )
                     .join('')}</tr>
                   ${tbl.rows
                     .map(
                       (r) =>
                         `<tr>${r
                           .map(
                             (c, idx) =>
                               `<td style="border:1px solid #94a3b8;padding:2pt 6pt;text-align:${
                                 idx === 0 ? 'left' : 'right'
                               };">${escapeHtml(String(c))}</td>`
                           )
                           .join('')}</tr>`
                     )
                     .join('')}
                 </table>
               `
             )
             .join('')}
           <div style="font-weight:bold;font-size:8.5pt;margin-top:4pt;">Správné odpovědi:</div>
           <ol style="margin:2pt 0 0 0;padding-left:15pt;font-size:8.5pt;">
             ${task.teacherAnswers.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}
           </ol>
         </div>`
      : '';

    return `
      <div style="border:1.5px solid #0f172a;page-break-inside:avoid;">
        <div style="background:#f1f5f9;border-bottom:1px solid #0f172a;padding:4pt 7pt;font-weight:bold;font-size:10pt;">
          ÚLOHA ${task.number}: ${escapeHtml(task.title)}
          <span style="font-weight:normal;font-size:8.5pt;color:#334155;"> | ${escapeHtml(
            badge
          )} | ${escapeHtml(task.difficulty)} | ${escapeHtml(task.sheetName)}</span>
        </div>
        <div style="padding:6pt 7pt;font-size:${fontSize};">
          ${metaRow}
          ${storyHtml}
          ${goalsHtml}
          ${questionsHtml}
          ${rulesFooter}
          ${teacherHtml}
        </div>
      </div>
    `;
  };

  const cutLineHtml = `
    <div style="margin:8pt 0;text-align:center;font-size:8pt;color:#64748b;border-bottom:1px dashed #94a3b8;line-height:0.1em;">
      <span style="background:#ffffff;padding:0 6pt;">&#9986; odstřihnout</span>
    </div>
  `;

  const copiesHtml = Array.from({ length: effectiveCopies })
    .map(() => buildSingleCopyHtml())
    .join(cutLineHtml);

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:w="urn:schemas-microsoft-com:office:word"
          xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8" />
      <title>Úloha ${task.number} – ${escapeHtml(task.title)}</title>
      <style>
        @page { size: A4 portrait; margin: 10mm 13mm; }
        body { font-family: Calibri, Arial, sans-serif; color: #0f172a; line-height: 1.3; }
      </style>
    </head>
    <body>
      ${copiesHtml}
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Uloha_${task.number}_${task.sheetName}_${effectiveCopies}x_A4.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
