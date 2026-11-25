export const exportPieChartsWord = () => {
  const htmlContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset='utf-8'>
      <title>Pracovní list: Výsečové grafy – Doba u obrazovky</title>
      <style>
        @page { size: A4 portrait; margin: 12mm 15mm; }
        body { font-family: Calibri, 'Segoe UI', Arial, sans-serif; font-size: 9.5pt; line-height: 1.35; color: #1e293b; }
        .header { border-bottom: 2pt solid #d97706; padding-bottom: 4px; margin-bottom: 8px; }
        .meta-table { width: 100%; border-collapse: collapse; margin-bottom: 8px; font-size: 9pt; }
        .meta-table td { padding: 3px 0; border: none; }
        .section-box { border: 1pt solid #cbd5e1; background: #f8fafc; padding: 6px 10px; margin-bottom: 8px; border-radius: 4px; }
        .section-title { font-weight: bold; font-size: 10pt; color: #92400e; text-transform: uppercase; margin-bottom: 3px; }
        .req-table { width: 100%; border-collapse: collapse; margin-top: 4px; margin-bottom: 4px; }
        .req-table td { border: 1pt solid #cbd5e1; padding: 5px 8px; vertical-align: top; font-size: 9pt; background: #ffffff; }
        .q-list { margin: 0; padding-left: 18px; }
        .q-list li { margin-bottom: 6px; font-size: 9pt; }
        .dotted-line { border-bottom: 1pt dotted #94a3b8; height: 14px; margin-top: 2px; }
      </style>
    </head>
    <body>
      <div class="header">
        <table style="width: 100%;">
          <tr>
            <td>
              <strong style="font-size: 14pt; color: #0f172a;">Analýza času u obrazovky (Screen Time)</strong>
            </td>
            <td style="text-align: right; vertical-align: bottom;">
              <span style="font-size: 8pt; color: #64748b;">Typ: 2D výsečový graf</span>
            </td>
          </tr>
        </table>
      </div>

      <table class="meta-table">
        <tr>
          <td style="width: 50%;"><strong>Jméno a příjmení:</strong> ............................................................</td>
          <td style="width: 25%;"><strong>Třída:</strong> ....................</td>
          <td style="width: 25%;"><strong>Datum:</strong> ....................</td>
        </tr>
      </table>

      <!-- 1. ZADÁNÍ -->
      <div class="section-box" style="border-left: 3pt solid #f59e0b;">
        <div class="section-title">1. Výchozí text se statistickými daty (Lukášův týdenní přehled)</div>
        <p style="margin: 0 0 4px 0;">
          Deváťák Lukáš si v neděli večer otevřel v nastavení svého telefonu týdenní přehled <strong>Doba u obrazovky</strong>, aby zjistil, které aplikace mu za posledních 7 dnů sebraly nejvíce času (průměrně na telefonu strávil 3 hodiny a 20 minut denně).
        </p>
        <p style="margin: 0 0 4px 0;">
          V přehledu našel celkem <strong>10 používaných aplikací</strong> v tomto pořadí: Na <strong>YouTube</strong> sledoval videa <strong>294 minut</strong> a přes <strong>WhatsApp</strong> si psal se spolužáky <strong>154 minut</strong>. Úplně nejvíce času strávil u krátkých videí na <strong>TikToku</strong>, kde mu telefon naměřil <strong>420 minut</strong>. Na sociální síti <strong>Instagram</strong> strávil <strong>210 minut</strong>, hraním mobilní hry <strong>Brawl Stars</strong> <strong>112 minut</strong> a poslechem hudby na <strong>Spotify</strong> <strong>84 minut</strong>.
        </p>
        <p style="margin: 0;">
          Zbylý čas připadl na drobnější aplikace: webový prohlížeč <strong>Chrome</strong> (<strong>49 minut</strong>), školní aplikaci <strong>Bakaláři</strong> (<strong>35 minut</strong>), navigaci <strong>Mapy.cz</strong> (<strong>28 minut</strong>) a <strong>Kalkulačku</strong> (<strong>14 minut</strong>).
        </p>
      </div>

      <!-- 2. ÚKOL V EXCELU -->
      <div class="section-box" style="border-left: 3pt solid #10b981;">
        <div class="section-title" style="color: #065f46;">2. Úkol v tabulkovém procesoru (MS Excel)</div>
        <table class="req-table">
          <tr>
            <td style="width: 33%;">
              <strong>1. Max. 7 položek a „Ostatní“</strong><br/>
              Graf nesmí obsahovat více než 7 výsečí. Méně významné aplikace slučte do souhrnné kategorie <strong>Ostatní</strong>.
            </td>
            <td style="width: 33%;">
              <strong>2. Seřazení a „Ostatní“ na konci</strong><br/>
              Data v tabulce seřaďte sestupně od největší hodnoty po nejmenší. Kategorie <strong>Ostatní</strong> musí zůstat vždy na posledním řádku.
            </td>
            <td style="width: 34%;">
              <strong>3. Formátovaný výsečový graf</strong><br/>
              Vytvořte 2D výsečový graf s výstižným nadpisem a popisky v procentech (%). Největší hodnota začíná <strong>na 12. hodině</strong>, Ostatní graf uzavírá.
            </td>
          </tr>
        </table>
      </div>

      <!-- 3. OTÁZKY -->
      <div class="section-box" style="border-left: 3pt solid #3b82f6; margin-bottom: 4px;">
        <div class="section-title" style="color: #1e40af;">3. Otázky k datům ve vašem grafu (odpovědi zapište do sešitu nebo pod graf)</div>
        <ol class="q-list">
          <li>
            <strong>Celkový čas a vítěz:</strong> Kolik minut (a kolik hodin) celkem strávil Lukáš za celý týden na telefonu a jaký procentuální podíl (%) z tohoto času zabírá samotná nejvyužívanější aplikace?
            <div class="dotted-line"></div>
            <div class="dotted-line"></div>
          </li>
          <li>
            <strong>Hranice 50 % času:</strong> Které konkrétní aplikace (počítáno od 12. hodiny po směru hodinových ručiček) musíte zkombinovat, abyste překročili <strong>polovinu (50 %)</strong> veškerého času na telefonu?
            <div class="dotted-line"></div>
            <div class="dotted-line"></div>
          </li>
          <li>
            <strong>Dominance sociálních sítí a videa:</strong> Kolik procent (%) času a kolik minut dohromady spolkla trojice největších aplikací (<strong>TikTok, YouTube a Instagram</strong>)?
            <div class="dotted-line"></div>
            <div class="dotted-line"></div>
          </li>
          <li>
            <strong>Váha kategorie „Ostatní“:</strong> Kolik minut a kolik procent (%) tvoří souhrnná výseč <strong>Ostatní</strong>? Které jednotlivé aplikace z hlavní šestky v grafu tato souhrnná kategorie svou velikostí překonala?
            <div class="dotted-line"></div>
            <div class="dotted-line"></div>
          </li>
          <li>
            <strong>Digitální detox (úspora 25 %):</strong> Pokud by chtěl Lukáš příští týden snížit svůj celkový čas u obrazovky přesně o <strong>čtvrtinu (25 %)</strong>, kolik minut by musel ušetřit a jakou kombinací aplikací z grafu by toho mohl dosáhnout?
            <div class="dotted-line"></div>
            <div class="dotted-line"></div>
          </li>
        </ol>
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
  link.download = `Pracovni_list_Vysecove_grafy_Screen_Time.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
