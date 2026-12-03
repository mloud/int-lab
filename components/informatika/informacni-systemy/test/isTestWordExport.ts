import {
  CopiesPerPage,
  IS_TEST_META,
  IS_TEST_QUESTIONS,
  IS_TEST_GRADING_SCALE,
} from './isTestData';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function exportIsTestToWord(
  copiesPerPage: CopiesPerPage,
  showHeaderMeta: boolean,
  showSolutions: boolean
) {
  const effectiveCopies: CopiesPerPage = showSolutions ? 1 : copiesPerPage;

  const fontSize =
    effectiveCopies === 4
      ? '7.5pt'
      : effectiveCopies === 3
      ? '8pt'
      : effectiveCopies === 2
      ? '9pt'
      : '10pt';

  const titleSize =
    effectiveCopies === 4
      ? '8.5pt'
      : effectiveCopies === 3
      ? '9pt'
      : effectiveCopies === 2
      ? '10pt'
      : '11pt';

  const rowHeight =
    effectiveCopies === 4
      ? '11pt'
      : effectiveCopies === 3
      ? '13pt'
      : effectiveCopies === 2
      ? '16pt'
      : '19pt';

  const qMarginBottom =
    effectiveCopies === 4
      ? '1.5pt'
      : effectiveCopies === 3
      ? '2.5pt'
      : effectiveCopies === 2
      ? '5pt'
      : '9pt';

  const cardPadding =
    effectiveCopies === 4
      ? '3pt 6pt'
      : effectiveCopies === 3
      ? '4pt 7pt'
      : effectiveCopies === 2
      ? '6pt 9pt'
      : '8pt 10pt';

  const buildSingleCopyHtml = () => {
    const metaRow =
      showHeaderMeta && !showSolutions
        ? `<p style="font-size:${effectiveCopies >= 3 ? '7.5pt' : '8.5pt'};margin:0 0 3pt 0;padding-bottom:2pt;border-bottom:1px solid #cbd5e1;line-height:1.1;">
             <b>Jméno:</b> _____________________________ &nbsp;&nbsp;
             <b>Třída:</b> _______ &nbsp;&nbsp;
             <b>Datum:</b> ____________ &nbsp;&nbsp;
             <b>Body:</b> ____ / ${IS_TEST_META.totalPoints}
           </p>`
        : '';

    const questionsHtml = IS_TEST_QUESTIONS.map((q) => {
      const lineCount = q.lines[effectiveCopies];

      const diagGapHeight =
        effectiveCopies === 4
          ? '14pt'
          : effectiveCopies === 3
          ? '20pt'
          : effectiveCopies === 2
          ? '30pt'
          : '46pt';

      const diagBoxPad =
        effectiveCopies === 4
          ? '2pt 8pt'
          : effectiveCopies === 3
          ? '3pt 10pt'
          : effectiveCopies === 2
          ? '4pt 14pt'
          : '6pt 18pt';

      // MS Word respektuje výšku řádků tabulky pouze s cellpadding="0", padding:0 a mso-line-height-rule:exactly
      const answerBlock = showSolutions
        ? `<div style="margin:2pt 0 0 10pt;padding:3pt 6pt;background:#fff1f2;border-left:2px solid #e11d48;color:#9f1239;font-size:8.5pt;">
             ${q.solution.map((s) => `<p style="margin:1pt 0;">• ${escapeHtml(s)}</p>`).join('')}
           </div>`
        : q.diagramBlocks
        ? `<table cellpadding="0" cellspacing="0" align="center" style="width:62%;border-collapse:collapse;margin:3pt auto 0 auto;border:0.75pt dashed #94a3b8;">
             <tr>
               <td style="width:40%;text-align:center;padding:5pt 4pt 2pt 4pt;">
                 <span style="display:inline-block;border:1.5pt solid #0f172a;background:#f8fafc;padding:${diagBoxPad};font-weight:bold;">${escapeHtml(q.diagramBlocks[0])}</span>
               </td>
               <td style="width:20%;">&nbsp;</td>
               <td style="width:40%;text-align:center;padding:5pt 4pt 2pt 4pt;">
                 <span style="display:inline-block;border:1.5pt solid #0f172a;background:#f8fafc;padding:${diagBoxPad};font-weight:bold;">${escapeHtml(q.diagramBlocks[1])}</span>
               </td>
             </tr>
             <tr style="height:${diagGapHeight};mso-height-rule:exactly;">
               <td colspan="3" style="padding:0;height:${diagGapHeight};font-size:1pt;line-height:${diagGapHeight};mso-line-height-rule:exactly;">&nbsp;</td>
             </tr>
             <tr>
               <td style="width:40%;text-align:center;padding:2pt 4pt 5pt 4pt;">
                 <span style="display:inline-block;border:1.5pt solid #0f172a;background:#f8fafc;padding:${diagBoxPad};font-weight:bold;">${escapeHtml(q.diagramBlocks[2])}</span>
               </td>
               <td style="width:20%;">&nbsp;</td>
               <td style="width:40%;text-align:center;padding:2pt 4pt 5pt 4pt;">
                 <span style="display:inline-block;border:1.5pt solid #0f172a;background:#f8fafc;padding:${diagBoxPad};font-weight:bold;">${escapeHtml(q.diagramBlocks[3])}</span>
               </td>
             </tr>
           </table>`
        : `<table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:0;padding:0;">
             ${Array.from({ length: lineCount })
               .map(
                 () =>
                   `<tr style="height:${rowHeight};mso-height-rule:exactly;"><td style="padding:0;height:${rowHeight};border-bottom:0.75pt dotted #64748b;font-size:1pt;line-height:${rowHeight};mso-line-height-rule:exactly;">&nbsp;</td></tr>`
               )
               .join('')}
           </table>`;

      return `
        <div style="margin:0 0 ${qMarginBottom} 0;">
          <p style="margin:0;padding:0;font-weight:bold;line-height:1.15;">
            ${q.number}. ${escapeHtml(q.text)}
            <span style="font-weight:normal;color:#475569;font-size:${effectiveCopies >= 3 ? '7pt' : '8pt'};">(${q.points} b.)</span>
          </p>
          ${answerBlock}
        </div>
      `;
    }).join('');

    const gradingHtml = showSolutions
      ? `<div style="margin-top:8pt;padding:5pt;border:1px dashed #b45309;background:#fffbeb;font-size:8.5pt;">
           <b style="color:#92400e;">Návrh hodnocení (${IS_TEST_META.totalPoints} bodů):</b>
           ${IS_TEST_GRADING_SCALE.map((g) => `<b>${g.grade}:</b> ${g.range}`).join(' &nbsp;|&nbsp; ')}
         </div>`
      : '';

    return `
      <table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;border:1.25pt solid #0f172a;page-break-inside:avoid;">
        <tr>
          <td style="padding:${cardPadding};">
            <table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;border-bottom:1.25pt solid #0f172a;margin-bottom:3pt;">
              <tr>
                <td style="padding:0 0 2pt 0;font-weight:bold;font-size:${titleSize};text-transform:uppercase;">
                  ${escapeHtml(IS_TEST_META.title)}${showSolutions ? ' — ŘEŠENÍ' : ''}
                </td>
                <td style="padding:0 0 2pt 0;text-align:right;font-size:${effectiveCopies >= 3 ? '7pt' : '8pt'};color:#475569;">
                  ${escapeHtml(IS_TEST_META.subtitle)} • Max. ${IS_TEST_META.totalPoints} b.
                </td>
              </tr>
            </table>
            ${metaRow}
            ${questionsHtml}
            ${gradingHtml}
          </td>
        </tr>
      </table>
    `;
  };

  const cutMargin = effectiveCopies === 4 ? '2pt 0' : effectiveCopies === 3 ? '3pt 0' : '5pt 0';
  const cutLine = `
    <p style="margin:${cutMargin};padding:0;border-top:0.75pt dashed #94a3b8;text-align:center;font-size:6.5pt;color:#64748b;line-height:8pt;">
      ✂ odstřihnout
    </p>
  `;

  const bodyCopies = Array.from({ length: effectiveCopies })
    .map(() => buildSingleCopyHtml())
    .join(cutLine);

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:w="urn:schemas-microsoft-com:office:word"
          xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8" />
      <title>${escapeHtml(IS_TEST_META.title)}</title>
      <style>
        @page Section1 {
          size: 21.0cm 29.7cm;
          margin: 0.6cm 0.9cm 0.6cm 0.9cm;
          mso-header-margin: 0cm;
          mso-footer-margin: 0cm;
        }
        div.Section1 { page: Section1; }
        body {
          font-family: Calibri, Arial, sans-serif;
          font-size: ${fontSize};
          color: #0f172a;
          margin: 0;
          padding: 0;
        }
      </style>
    </head>
    <body>
      <div class="Section1">
        ${bodyCopies}
      </div>
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const suffix = showSolutions ? '_RESENI' : `_${effectiveCopies}xA4`;
  link.download = `Test_Informacni_systemy${suffix}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
