import { WorksheetSchema } from '@/components/ui/WorksheetKit';

export const SANDBOX_WORKSHEET_SCHEMA: WorksheetSchema = {
  storageKey: 'oss2_bz5_sandbox_antivirus_v1',
  title: 'Praktický list: Antivirus (Defender / EICAR) & Izolovaný Sandbox',
  subject: 'Operační systémy 2 – Bezpečnost 1',
  fileName: 'Protokol_Sandbox_a_Antivirus',
  tasks: [
    {
      id: 'task-1-av-audit',
      number: '1',
      title: 'Zdravotní prohlídka antiviru na vlastním notebooku',
      subtitle: 'Ověření aktivní ochrany, aktualizací signatur a seznamu vyloučení',
      steps: [
        {
          id: 'sb1-s1',
          text: 'Otevřete `Zabezpečení Windows` (`Start ➔ Zabezpečení Windows`) ➔ `Ochrana před viry a hrozbami`.',
          explanation: 'Pokud na vlastním notebooku používáte jiný antivirus (např. ESET, Avast), otevřete jeho hlavní rozhraní — kontrolované položky jsou obdobné.',
        },
        {
          id: 'sb1-s2',
          text: 'Klikněte na `Spravovat nastavení` (v sekci `Nastavení ochrany před viry a hrozbami`) a zkontrolujte: **Ochrana v reálném čase**, **Cloudová ochrana**, **Ochrana před falšováním (Tamper Protection)** a sekci **Vyloučení**.',
        },
        {
          id: 'sb1-s3',
          text: 'V sekci `Aktualizace ochrany před viry a hrozbami` zkontrolujte **datum a čas poslední aktualizace signatur** (případně klikněte na `Vyhledat aktualizace`).',
        },
      ],
      questions: [
        {
          id: 'q1-av-table',
          type: 'table',
          label: 'Zapište aktuální stav ochrany vašeho notebooku:',
          columns: ['Kontrolovaná položka', 'Stav na vašem PC'],
          rows: [
            'Používaný antivirus (např. Microsoft Defender)',
            'Ochrana v reálném čase (ZAP / VYP)',
            'Cloudová ochrana (ZAP / VYP)',
            'Ochrana před falšováním / Tamper Protection',
            'Poslední aktualizace signatur (datum a čas)',
            'Počet nastavených vyloučení (Exclusions)',
          ],
        },
      ],
    },
    {
      id: 'task-2-eicar-test',
      number: '2',
      title: 'Bezpečný test antiviru: Soubor EICAR & stopa v Prohlížeči událostí',
      subtitle: 'Ověření signaturové detekce, karantény a propojení na žurnál událostí',
      steps: [
        {
          id: 'sb2-s1',
          text: 'Najděte si na internetu (např. na oficiálních stránkách `eicar.org`) **68znakový testovací řetězec EICAR** a zjistěte, co to přesně je.',
          explanation: 'Pozor: na webu stáhněte/zkopírujte pouze textový řetězec — některé prohlížeče nebo antivirus mohou přímé stažení testovacího souboru hned zablokovat.',
        },
        {
          id: 'sb2-s2',
          text: 'Otevřete `Poznámkový blok`, vložte zkopírovaný EICAR řetězec (`Ctrl + V`) a soubor uložte na Plochu (nebo do `Dokumenty`) jako `eicar_test.txt`.',
          explanation: 'Sledujte reakci během pár sekund (oznámení antiviru / zmizení souboru). Pokud antivirus nezareaguje hned: ověřte ve Vlastnostech velikost (**přesně 68 B** bez mezer navíc), zavřete Poznámkový blok a klikněte na soubor pravým tlačítkem ➔ `Prohledat pomocí programu Microsoft Defender` (příp. přejmenujte na `eicar.com`).',
        },
        {
          id: 'sb2-s3',
          text: 'Otevřete `Zabezpečení Windows ➔ Ochrana před viry a hrozbami ➔ Historie ochrany` a rozklikněte záznam o zachycené hrozbě.',
          explanation: 'Rozklikněte u zachycené hrozby tlačítko `Akce` a prohlédněte si nabízené možnosti (obvykle **Odebrat** a **Obnovit**). Poté testovací soubor z karantény řízeně **odeberte**.',
        },
        {
          id: 'sb2-s4',
          text: 'Propojení se žurnálem událostí (pokud používáte Defender): Otevřete `eventvwr.msc` ➔ `Protokoly aplikací a služeb ➔ Microsoft ➔ Windows ➔ Windows Defender ➔ Operational` a najděte nejnovější události **`Event ID 1116`** (detekce) a **`1117`** (zásah/karanténa).',
        },
      ],
      questions: [
        {
          id: 'q2-what-is-eicar',
          type: 'textarea',
          label: 'Co je testovací soubor EICAR a proč ho lze bezpečně použít k otestování antiviru?',
          placeholder: 'Stručně 1–2 věty…',
        },
        {
          id: 'q2-threat-name',
          type: 'text',
          label: 'Přesný název hrozby a provedená akce (např. Karanténa) z Historie ochrany:',
          placeholder: 'Např. Virus:DOS/EICAR_Test_File — V karanténě',
        },
        {
          id: 'q2-event-log',
          type: 'text',
          label: 'Čas a popis záznamu Event ID 1116 / 1117 z Prohlížeče událostí (u jiného AV uveďte název AV a čas ze záznamu):',
          placeholder: 'Čas a krátký popis události…',
        },
        {
          id: 'q2-why-layer',
          type: 'choice',
          label: 'Která ze 3 fází analýzy antiviru EICAR zachytila a proč soubor nebylo nutné spouštět?',
          options: [
            '1. Statická analýza',
            '2. Heuristika',
            '3. Behaviorální analýza',
          ],
          reasonLabel: 'Proč soubor nebylo nutné spouštět?',
          reasonPlaceholder: 'Stručně 1 věta vysvětlení…',
        },
      ],
    },
    {
      id: 'task-3-exclusions-trap',
      number: '3',
      title: 'Experiment „Slepý antivirus“: Riziko vyloučení (Exclusions)',
      subtitle: 'Ukázka, jak jediné špatně nastavené vyloučení vyřadí antivirus z provozu',
      steps: [
        {
          id: 'sb3-s1',
          text: 'Vytvořte prázdnou složku `C:\\Test_Vylouceni`.',
        },
        {
          id: 'sb3-s2',
          text: 'V `Zabezpečení Windows ➔ Ochrana před viry a hrozbami ➔ Spravovat nastavení ➔ Vyloučení ➔ Přidat nebo odebrat vyloučení` přidejte složku `C:\\Test_Vylouceni`.',
        },
        {
          id: 'sb3-s3',
          text: 'Znovu uložte v Poznámkovém bloku EICAR řetězec přímo do `C:\\Test_Vylouceni\\eicar_test.txt` a sledujte reakci antiviru.',
          explanation: 'Všimněte si, že soubor v klidu zůstane na disku — antivirus ve vyloučené složce vůbec nezasáhne!',
        },
        {
          id: 'sb3-s4',
          text: '**Odebrání vyloučení:** Vraťte se do nastavení `Vyloučení` a složku `C:\\Test_Vylouceni` **okamžitě odeberte**. Samotný soubor `eicar_test.txt` ale **zatím ručně nemažte** — otestujeme na něm typy kontrol v další úloze.',
        },
      ],
      note: '**Bezpečnostní pravidlo:** Nikdy nepřidávejte do vyloučení celé disky (`C:\\`) ani složku `Stažené soubory` podle návodů z internetu u neoficiálního softwaru — vytvoříte tím útočníkům zcela nehlídanou zónu.',
      questions: [
        {
          id: 'q3-behavior',
          type: 'textarea',
          label: 'Jak se antivirus choval k souboru EICAR ve vyloučené složce a co se stalo po odebrání vyloučení?',
          placeholder: 'Popište chování antiviru…',
        },
        {
          id: 'q3-cleanup',
          type: 'text',
          label: 'Potvrďte: Je vyloučení `C:\\Test_Vylouceni` ze systému opravdu odstraněno?',
          placeholder: 'Ano, vyloučení je odstraněno…',
        },
      ],
    },
    {
      id: 'task-4-scan-types',
      number: '4',
      title: 'Typy antivirových kontrol: Rychlá vs. Vlastní kontrola',
      subtitle: 'Proč Rychlá kontrola nemusí stačit a kdy použít Úplnou, Vlastní nebo Offline kontrolu',
      steps: [
        {
          id: 'sb4-scan-s1',
          text: 'Otevřete `Zabezpečení Windows ➔ Ochrana před viry a hrozbami ➔ Možnosti kontroly`.',
        },
        {
          id: 'sb4-scan-s2',
          text: 'Zvolte **`Rychlá kontrola`**, klikněte na `Zkontrolovat hned` a počkejte na dokončení (~15–60 s). Poté ověřte, zda soubor `C:\\Test_Vylouceni\\eicar_test.txt` na disku stále leží.',
          explanation: 'Rychlá kontrola prověřuje jen typická místa výskytu malwaru (RAM, běžící procesy, registr po startu, systémové složky) — vlastní složky na disku obvykle neprochází.',
        },
        {
          id: 'sb4-scan-s3',
          text: 'V `Možnosti kontroly` nyní zvolte **`Vlastní kontrola`**, klikněte na `Zkontrolovat hned` a vyberte přímo složku `C:\\Test_Vylouceni`. Sledujte výsledek.',
        },
        {
          id: 'sb4-scan-s4',
          text: '**Úklid:** Po zachycení testovacího souboru smažte prázdnou složku `C:\\Test_Vylouceni`.',
          explanation: 'Používáte-li jiný antivirus, který soubor smazal už při odebrání vyloučení, vyzkoušejte Vlastní kontrolu na složce `Stažené soubory`.',
        },
      ],
      questions: [
        {
          id: 'q4-quick-scan',
          type: 'choice',
          label: 'Našla Rychlá kontrola testovací soubor `eicar_test.txt` ve složce `C:\\Test_Vylouceni`?',
          options: ['Ano, našla', 'Ne, nenašla'],
          reasonLabel: 'Kolik souborů a jak dlouho Rychlá kontrola běžela — a proč soubor nenašla (příp. našla)?',
          reasonPlaceholder: 'Např. 22 000 souborů za 20 s — nenašla ho, protože…',
        },
        {
          id: 'q4-custom-scan',
          type: 'choice',
          label: 'Našla Vlastní kontrola zaměřená na složku `C:\\Test_Vylouceni` testovací soubor EICAR?',
          options: ['Ano, našla', 'Ne, nenašla'],
          reasonLabel: 'Jak dlouho Vlastní kontrola trvala a jakou akci antivirus provedl?',
          reasonPlaceholder: 'Např. ~1 s — okamžitá detekce a přesun do karantény…',
        },
        {
          id: 'q4-scan-match',
          type: 'table',
          label: 'Přiřaďte nejvhodnější typ kontroly (`Rychlá` / `Úplná` / `Vlastní` / `Skenování offline`):',
          columns: ['Situace z praxe', 'Vhodný typ kontroly'],
          rows: [
            'Kamarád přinesl cizí USB flashku a chcete rychle prověřit jen ji',
            'Rychlá preventivní kontrola běžících procesů a položek po startu',
            'Důkladná kontrola úplně všech souborů a archivů na disku přes noc',
            'Podezření na odolný rootkit, který se schovává v běžících Windows',
          ],
        },
        {
          id: 'q4-offline-why',
          type: 'text',
          label: 'Proč se při „Skenování offline“ (Microsoft Defender Offline) musí počítač restartovat ještě před spuštěním Windows?',
          placeholder: 'Stručně 1 věta…',
        },
      ],
    },
    {
      id: 'task-4-wsb-and-virustotal',
      number: '5',
      title: 'Analýza neznámého souboru v online sandboxu (VirusTotal)',
      subtitle: 'Funguje na Windows 11 Home i Pro — bezpečné ověření bez stahování souboru na vlastní NB',
      steps: [
        {
          id: 'sb4-s1',
          text: 'Otevřete v prohlížeči `virustotal.com`, přepněte nahoře na záložku **`SEARCH`** a vyhledejte tento SHA-256 otisk (hash) souboru EICAR:',
          codeLabel: 'SHA-256 hash (EICAR)',
          code: '275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f',
        },
        {
          id: 'sb4-s2',
          text: 'Prohlédněte si záložky **`DETECTION`** (výsledky desítek antivirů) a **`DETAILS`** (hashe, typ souboru, datum prvního výskytu — u běžných `.exe` programů zde bývá navíc záložka **`BEHAVIOR`** s jejich chováním v online sandboxu).',
        },
      ],
      questions: [
        {
          id: 'q4-vt-score',
          type: 'text',
          label: 'Kolik antivirových enginů na VirusTotalu označilo zadaný hash a o jaký soubor jde?',
          placeholder: 'Např. 65 / 70 — EICAR test file…',
        },
        {
          id: 'q4-online-limit',
          type: 'textarea',
          label: 'Jaký typ souborů bys NIKDY neměl(a) nahrávat do veřejného online sandboxu (VirusTotal / ANY.RUN) a proč?',
          placeholder: '1–2 věty (firemní smlouvy, osobní data…)…',
        },
      ],
    },
    {
      id: 'task-5-live-sandbox',
      number: '6*',
      bonus: true,
      title: 'Živé spuštění Windows Sandboxu (pouze Windows 11 Pro / Enterprise)',
      subtitle: 'Úloha pro pokročilé: ostrý test jednorázového izolovaného prostředí Windows',
      steps: [
        {
          id: 'sb5-s1',
          text: 'Ověřte edici Windows (`Win + R ➔ winver`). Pokud máte **Windows 11 Pro / Enterprise**, otevřete `Win + R ➔ optionalfeatures.exe`, zaškrtněte **`Windows Sandbox`** a po restartu funkci aktivujte.',
          explanation: 'Na edici Windows 11 Home tato funkce není přítomna — v takovém případě tuto bonusovou úlohu přeskočte.',
        },
        {
          id: 'sb5-s2',
          text: 'Spusťte `Windows Sandbox` přímo z nabídky Start a počkejte ~10 sekund, až naběhne čistá plocha.',
        },
        {
          id: 'sb5-s3',
          text: 'Uvnitř běžícího Sandboxu vytvořte na ploše nový soubor `pokus.txt` (a napište do něj libovolný text). Zkuste se také podívat, zda uvnitř Sandboxu vidíte své osobní soubory z hostitelského PC.',
        },
        {
          id: 'sb5-s4',
          text: 'Zavřete okno Windows Sandboxu (potvrďte varování o trvalé ztrátě obsahu) a spusťte Sandbox znovu — zkontrolujte, zda soubor `pokus.txt` zmizel.',
        },
      ],
      questions: [
        {
          id: 'q5-isolation',
          type: 'text',
          label: 'Bylo z prostředí Sandboxu vidět vaše osobní soubory z hostitelského notebooku?',
          placeholder: 'Ano / Ne — krátké vysvětlení…',
        },
        {
          id: 'q5-wipe',
          type: 'text',
          label: 'Zůstal soubor `pokus.txt` po zavření a novém spuštění Sandboxu? Co to znamená pro případný malware?',
          placeholder: 'Stručná odpověď…',
        },
      ],
    },
    {
      id: 'task-6-cfa',
      number: '7*',
      bonus: true,
      title: 'Ochrana osobních složek před ransomwarem (Řízený přístup ke složkám)',
      subtitle: 'Úloha pro pokročilé: kontrola nastavení ochrany složek v Zabezpečení Windows',
      steps: [
        {
          id: 'sb6-s1',
          text: 'Otevřete `Zabezpečení Windows ➔ Ochrana před viry a hrozbami ➔ Ochrana před ransomwarem ➔ Spravovat ochranu před ransomwarem` (vyžaduje aktivní Microsoft Defender).',
        },
        {
          id: 'sb6-s2',
          text: 'Prozkoumejte volbu **`Řízený přístup ke složkám`** (Controlled Folder Access) — zjistěte, které složky jsou chráněné ve výchozím nastavení a jak lze přidat důvěryhodnou aplikaci.',
          explanation: 'Funkci nemusíte na svém NB nechávat trvale zapnutou, pokud vám blokuje vlastní programy (např. z Pythonu / her) — stačí pochopit, jak funguje a jak povolit výjimku pro konkrétní důvěryhodnou aplikaci.',
        },
      ],
      questions: [
        {
          id: 'q6-folders',
          type: 'text',
          label: 'Které hlavní uživatelské složky chrání Řízený přístup ke složkám proti zašifrování ransomwarem?',
          placeholder: 'Např. Dokumenty, Obrázky, Videa…',
        },
        {
          id: 'q6-tradeoff',
          type: 'textarea',
          label: 'Jaký praktický dopad (nepohodlí) může mít zapnutý Řízený přístup pro běžného uživatele nebo programátora a jak se řeší?',
          placeholder: '1–2 věty…',
        },
      ],
    },
  ],
};
