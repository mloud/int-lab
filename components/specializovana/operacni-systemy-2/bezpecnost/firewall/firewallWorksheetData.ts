import { WorksheetSchema } from '@/components/ui/WorksheetKit';

export const FIREWALL_WORKSHEET_SCHEMA: WorksheetSchema = {
  storageKey: 'oss2_bz6_firewall_v3',
  title: 'Praktický list: Paketový firewall na koncovém zařízení',
  subject: 'Operační systémy 2 – Bezpečnost 1',
  fileName: 'Protokol_Firewall',
  tasks: [
    {
      id: 'fw-task-1-audit',
      number: '1',
      title: 'Audit firewallu v základním nástroji (Zabezpečení Windows)',
      subtitle: 'Zjištění aktivního síťového profilu a stavu brány firewall v základním rozhraní Windows 11',
      steps: [
        {
          id: 'fw1-s1',
          text: 'Otevřete **`Zabezpečení Windows ➔ Firewall a ochrana sítě`**.',
        },
        {
          id: 'fw1-s2',
          text: 'Prohlédněte si tři síťové profily (**`Doménová síť`**, **`Privátní síť`**, **`Veřejná síť`**) a zjistěte, který z nich má popisek **`(aktivní)`** a zda je u všech firewall zapnutý.',
          questions: [
            {
              id: 'q1-fw-audit',
              type: 'table',
              label: '',
              columns: ['Kontrolovaná položka', 'Stav na vašem PC'],
              rows: [
                'Aktivní síťový profil (Doménová / Privátní / Veřejná síť)',
                'Stav firewallu u aktivního profilu (Zapnutý / Vypnutý)',
                'Jsou zapnuté i ostatní dva profily? (Ano / Ne)',
              ],
            },
            {
              id: 'q1-public-why',
              type: 'text',
              label: 'Který síťový profil by měl být na notebooku nastavený na školní nebo kavárenské Wi-Fi a proč?',
              placeholder: 'Název profilu + 1 věta…',
            },
          ],
        },
      ],
    },
    {
      id: 'fw-task-2-wf-ping',
      number: '2',
      title: 'Příchozí pravidlo v wf.msc (test příkazem ping)',
      subtitle: 'Nastavení příchozího spojení v pokročilé správě firewallu ve dvojici',
      steps: [
        {
          id: 'fw2-s1',
          text: 'V **`Zabezpečení Windows ➔ Firewall a ochrana sítě`** klikněte na odkaz **`Upřesnit nastavení`** (otevře se pokročilá konzole **`wf.msc`**) a v přehledu zkontrolujte nastavení pro **Příchozí** a **Odchozí** připojení u vašeho aktivního profilu.',
          questions: [
            {
              id: 'q2-wf-defaults',
              type: 'table',
              label: 'Jak má `wf.msc` nastavená připojení u vašeho profilu?',
              columns: ['Směr', 'Nastavení (Povoleno / Blokováno)'],
              rows: [
                'Příchozí',
                'Odchozí',
              ],
            },
          ],
        },
        {
          id: 'fw2-s2',
          text: 'V terminálu zjistěte příkazem `ipconfig` svou **IPv4 adresu** a dejte ji sousedovi. Soused zkusí ze svého notebooku spustit `ping <vaše_IP>`.',
          questions: [
            {
              id: 'q2-ping-before',
              type: 'choice',
              label: 'Prošel sousedovi první `ping` na váš notebook ještě před změnou pravidla?',
              options: ['Ano, notebook odpověděl', 'Ne, vypršel časový limit (blokováno)'],
            },
          ],
        },
        {
          id: 'fw2-s3',
          text: 'V `wf.msc` rozklikněte **`Příchozí pravidla`** a najděte pravidlo **`Sdílení souborů a tiskáren (Požadavek na odezvu - ICMPv4-In)`** pro váš aktivní profil. Pravým tlačítkem ho **přepněte** (Povolit / Zakázat pravidlo) a nechte souseda znovu spustit `ping <vaše_IP>`.',
        },
        {
          id: 'fw2-s4',
          text: '**Úklid:** Po ověření vraťte pravidlo do **zakázaného stavu**, aby notebook na síti neodpovídal cizím zařízením.',
        },
      ],
    },
    {
      id: 'fw-task-3-block-browser',
      number: '3',
      title: 'Odchozí pravidlo v wf.msc (blokace prohlížeče)',
      subtitle: 'Zablokování jednoho programu při zachování internetu pro zbytek počítače',
      steps: [
        {
          id: 'fw3-s1',
          text: 'Vyberte **druhý webový prohlížeč** (ne ten, ve kterém právě čtete tento list — např. **Microsoft Edge**, pokud pracujete v Chrome, nebo naopak). Ověřte, že v něm web normálně funguje.',
        },
        {
          id: 'fw3-s2',
          text: 'V `wf.msc ➔ Odchozí pravidla ➔ Nové pravidlo…` zvolte **`Program`** ➔ vyberte cestu k `.exe` druhého prohlížeče (např. `C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe`) ➔ **`Blokovat připojení`** ➔ ponechte všechny profily ➔ pojmenujte ho **`Test_Blok_Prohlizec`**.',
          explanation: 'Tip: Přesnou cestu k `.exe` zjistíte kliknutím pravým tlačítkem na zástupce prohlížeče ➔ Vlastnosti ➔ Cíl.',
        },
        {
          id: 'fw3-s3',
          text: 'V zablokovaném prohlížeči otevřete **Anonymní okno (`Ctrl + Shift + N`)** (kvůli vynechání mezipaměti) a zkuste načíst např. `seznam.cz`. Zároveň ověřte, že váš **hlavní prohlížeč** normálně funguje.',
          questions: [
            {
              id: 'q3-blocked-result',
              type: 'text',
              label: 'Který prohlížeč jste zablokovali a jakou chybu zobrazil v anonymním okně?',
              placeholder: 'Např. msedge.exe — ERR_NETWORK_ACCESS_DENIED…',
            },
            {
              id: 'q3-other-works',
              type: 'choice',
              label: 'Fungoval během blokování internet ve vašem druhém (hlavním) prohlížeči?',
              options: ['Ano, fungoval bez problémů', 'Ne, přestal fungovat i ten'],
            },
          ],
        },
        {
          id: 'fw3-s4',
          text: '**Povinný úklid:** V `wf.msc ➔ Odchozí pravidla` pravidlo **`Test_Blok_Prohlizec` ihned smažte** a ověřte, že druhý prohlížeč znovu načítá stránky.',
          questions: [
            {
              id: 'q3-cleanup',
              type: 'text',
              label: 'Potvrďte: Je testovací pravidlo `Test_Blok_Prohlizec` smazané a druhý prohlížeč zase funguje?',
              placeholder: 'Ano, smazáno a ověřeno…',
            },
          ],
        },
      ],
      note: '**Bezpečnostní pravidlo:** Právě takto může správce při podezření na škodlivý program okamžitě odříznout konkrétní `.exe` od odesílání dat ven (na C2 server), aniž by odpojil celý počítač.',
    },
    {
      id: 'fw-task-4-resmon',
      number: '4',
      title: 'Kontrola spojení v Sledování prostředků (resmon.exe)',
      subtitle: 'Zobrazení aktivních spojení, portů a stavu firewallu u běžících programů',
      steps: [
        {
          id: 'fw4-s1',
          text: 'Spusťte `Win + R ➔ resmon.exe` a přepněte na záložku **`Síť`**.',
        },
        {
          id: 'fw4-s2',
          text: 'Rozbalte **`Připojení TCP`**, vyberte 1 řádek svého prohlížeče (`chrome.exe` nebo `msedge.exe`) a zapište jeho hodnoty:',
          questions: [
            {
              id: 'q4-tcp-table',
              type: 'table',
              label: '',
              columns: ['Položka', 'Hodnota z resmon.exe'],
              rows: [
                'Název procesu (.exe)',
                'Místní port (dočasný)',
                'Vzdálená adresa (IP / web)',
                'Vzdálený port (např. 443)',
              ],
            },
          ],
        },
        {
          id: 'fw4-s3',
          text: 'Rozbalte **`Naslouchající porty`**, vyberte 1 libovolný běžící proces a zapište jeho hodnoty:',
          questions: [
            {
              id: 'q4-listen-table',
              type: 'table',
              label: '',
              columns: ['Položka', 'Hodnota z resmon.exe'],
              rows: [
                'Název procesu (.exe)',
                'Číslo portu',
                'Stav brány firewall',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'fw-task-5-ai-rules-audit',
      number: '5',
      title: 'Bezpečnostní audit příchozích pravidel pomocí AI (wf.msc)',
      subtitle: 'Export povolených příchozích pravidel z wf.msc, AI analýza rizik a ruční ověření nálezu',
      steps: [
        {
          id: 'fw5-s1',
          text: 'V `wf.msc ➔ Příchozí pravidla` v pravém panelu `Akce` vyfiltrujte pouze aktivní pravidla: **`Filtrovat podle stavu ➔ Filtrovat podle povolených`**.',
        },
        {
          id: 'fw5-s2',
          text: 'V pravém panelu `Akce` klikněte na **`Exportovat seznam…`** a uložte soubor na Plochu jako **`pravidla_firewall.txt`** (nebo `.csv`).',
          explanation: 'Pozor: Nepoužívejte „Exportovat zásady…“ (.wfw) — to je nečitelný binární soubor. Použijte přímo „Exportovat seznam…“ v sekci Příchozí pravidla.',
        },
        {
          id: 'fw5-s3',
          text: 'Nahrajte `pravidla_firewall.txt` do AI asistenta (ChatGPT / Gemini / Copilot) a použijte tento prompt:',
          codeLabel: 'Prompt pro AI — bezpečnostní audit příchozích pravidel',
          code: 'Přikládám export povolených příchozích pravidel z Windows Firewallu (wf.msc). Proveď stručný bezpečnostní audit česky v bodech:\n1) Vyber 2–3 nejrizikovější nebo nejzajímavější povolená pravidla (hlavně na veřejném profilu — např. sdílení souborů SMB 445, RDP 3389, SSH 22, ping, staré hry, lokální servery nebo programy ze složek AppData/Downloads) a stručně vysvětli riziko.\n2) Zhodnoť celkově, zda je notebook bezpečně nastavený pro školní / kavárenskou Wi-Fi.\n3) Navrhni max. 3 konkrétní doporučení, co zkontrolovat nebo zakázat.',
          questions: [
            {
              id: 'q5-ai-findings',
              type: 'textarea',
              label: '2–3 nejrizikovější nebo nejzajímavější nálezy z AI auditu (název pravidla + proč na něj AI upozornila):',
              placeholder: '1) ...\n2) ...\n3) ...',
            },
            {
              id: 'q5-ai-verdict',
              type: 'choice',
              label: 'Celkový verdikt AI: Je váš notebook bezpečně nastavený pro veřejnou Wi-Fi?',
              options: [
                'Ano, bezpečně nastavený',
                'S výhradami (něco stojí za úpravu)',
                'Ne, obsahuje riziková pravidla',
              ],
            },
          ],
        },
        {
          id: 'fw5-s4',
          text: '**Lidská kontrola AI:** Vyberte **1 konkrétní pravidlo**, na které AI upozornila, a sami ho ručně dohledejte zpět v `wf.msc ➔ Příchozí pravidla` (ověřte, že tam opravdu existuje a pro jaký profil platí).',
          questions: [
            {
              id: 'q5-human-check',
              type: 'textarea',
              label: 'Které 1 pravidlo jste ručně ověřili v `wf.msc`? Existovalo opravdu a necháte ho zapnuté, nebo ho na veřejné Wi-Fi zakážete a proč?',
              placeholder: 'Název pravidla + ověření + vaše rozhodnutí…',
            },
          ],
        },
      ],
      note: '**Bezpečnostní pravidlo:** Export pravidel vlastního notebooku pro školní cvičení je v pořádku, ale kompletní firemní konfiguraci firewallu (s interními IP rozsahy a servery) do veřejné AI bez anonymizace nenahráváme.',
    },
    {
      id: 'fw-task-6-scenarios',
      number: '6',
      title: 'Rozhodovací tabulka: Jak nastavit správné pravidlo?',
      subtitle: 'Volba správného směru (Příchozí / Odchozí) a akce (Povolit / Blokovat) v reálných situacích',
      questions: [
        {
          id: 'q6-rules-table',
          type: 'table',
          label: 'Pro každou situaci určete směr pravidla a akci firewallu:',
          columns: ['Situace z praxe', 'Směr (Příchozí / Odchozí)', 'Akce (Povolit / Blokovat)'],
          rows: [
            'Podezřelý stažený program se snaží posílat data na cizí server v internetu',
            'Správce se chce z jiného PC připojit na vaši vzdálenou plochu (RDP)',
            'Chcete, aby kolega v učebně mohl otestovat spojení na váš NB příkazem ping',
            'Nechcete, aby neznámá offline hra sama posílala telemetrii ven na internet',
          ],
        },
      ],
    },
    {
      id: 'fw-task-7-priority',
      number: '7*',
      bonus: true,
      title: 'Souboj pravidel v wf.msc: Povolit vs. Blokovat',
      subtitle: 'Úloha pro pokročilé: praktický důkaz priority pravidel ve Windows Firewallu',
      steps: [
        {
          id: 'fw7-s1',
          text: 'V `wf.msc ➔ Odchozí pravidla` vytvořte pro druhý prohlížeč **dvě protichůdná pravidla současně**: jedno **`Test_Povolit`** (akce `Povolit připojení`) a druhé **`Test_Blokovat`** (akce `Blokovat připojení`).',
        },
        {
          id: 'fw7-s2',
          text: 'Otestujte druhý prohlížeč v anonymním okně (`Ctrl + Shift + N`) — zjistěte, které ze dvou pravidel zvítězilo.',
          questions: [
            {
              id: 'q7-winner',
              type: 'choice',
              label: 'Které pravidlo mělo při konfliktu ve Windows Firewallu přednost?',
              options: ['Pravidlo POVOLIT', 'Pravidlo BLOKOVAT'],
              reasonLabel: 'Proč je toto chování z hlediska bezpečnosti správné?',
              reasonPlaceholder: 'Stručně 1 věta…',
            },
          ],
        },
        {
          id: 'fw7-s3',
          text: '**Úklid:** Obě testovací pravidla (`Test_Povolit` i `Test_Blokovat`) smažte.',
        },
      ],
    },
  ],
};
