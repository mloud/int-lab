'use client';

import React from 'react';
import { ShieldCheck, Terminal, Cpu } from 'lucide-react';
import TopicReviewQuiz, { ReviewQuestion } from '@/components/ui/TopicReviewQuiz';

const PROCESS_CERT_QUESTIONS: ReviewQuestion[] = [
  {
    id: 1,
    type: 'single',
    category: 'Procesy Windows',
    question: 'Kdo je legitimním rodičovským procesem (Parent Process) pro systémové instance svchost.exe?',
    options: [
      'explorer.exe (Průzkumník plochy)',
      'services.exe (Správce systémových služeb)',
      'cmd.exe (Příkazový řádek)',
      'WINWORD.EXE (Microsoft Word)',
    ],
    correctIndices: [1],
    explanation: 'Systémový proces svchost.exe slouží jako hostitel pro systémové služby Windows a legitimně jej vždy spouští správce služeb services.exe. Pokud je jeho rodičem např. cmd.exe nebo explorer.exe, jde o silný indikátor podezřelé aktivity.',
  },
  {
    id: 2,
    type: 'single',
    category: 'Digitální podpisy',
    question: 'Co se stane s digitálním podpisem Authenticode, pokud útočník v programu změní jediný bajt?',
    options: [
      'Nic, digitální podpis platí dál, dokud nevyprší datum certifikátu.',
      'Systém nově spočte SHA-256 hash, zjistí nesoulad s podpisem a označí integritu za porušenou.',
      'Windows automaticky chybějící bajt opraví ze zálohy.',
      'Podpis se automaticky přelicencuje na útočníka.',
    ],
    correctIndices: [1],
    explanation: 'Digitální podpis Authenticode chrání hash (otisk) celého spustitelného souboru. I změna jediného bitu způsobí zcela jiný SHA-256 hash, takže ověření podpisu okamžitě selže.',
  },
  {
    id: 3,
    type: 'single',
    category: 'Procesy Windows',
    question: 'Co v nástroji Sysinternals Process Explorer indikuje fialová barva řádku (Packed Images)?',
    options: [
      'Proces je zkomprimován nebo zašifrován packerem (častá technika malwaru pro maskování kódu).',
      'Proces běží v grafickém prostředí DirectX.',
      'Proces právě využívá více než 90 % kapacity CPU.',
      'Proces je systémová služba Windows běžící pod účtem SYSTEM.',
    ],
    correctIndices: [0],
    explanation: 'Fialové podbarvení upozorňuje na spustitelný soubor zabalený/zašifrovaný tzv. packerem (např. UPX). I když jej někdy používá legitimní software, malware jej velmi často využívá ke skrytí svého kódu před statickou analýzou.',
  },
  {
    id: 4,
    type: 'single',
    category: 'Příkazová řádka',
    question: 'Jakým nativním příkazem v Příkazovém řádku (cmd.exe) spočítáme SHA-256 hash souboru bez PowerShellu?',
    options: [
      'md5sum soubor.exe',
      'certutil -hashfile soubor.exe SHA256',
      'tasklist /HASH soubor.exe',
      'format /SHA256 soubor.exe',
    ],
    correctIndices: [1],
    explanation: 'Nástroj certutil je vestavěnou součástí Windows a volba -hashfile <soubor> SHA256 vypíše kryptografický otisk souboru pro rychlé ověření integrity nebo vyhledání na VirusTotal.',
  },
  {
    id: 5,
    type: 'single',
    category: 'Digitální podpisy',
    question: 'V čem spočívá hlavní výhoda funkce Smart App Control ve Windows 11 oproti klasickému antiviru?',
    options: [
      'Automaticky restartuje počítač každých 60 minut.',
      'Blokuje neznámé a nepodepsané programy proaktivně ještě před zavedením instrukcí do paměti RAM.',
      'Odpojuje počítač od elektrické sítě při přepětí.',
      'Maže dočasné soubory v koši po každém vypnutí.',
    ],
    correctIndices: [1],
    explanation: 'Smart App Control uplatňuje princip výchozího blokování neznámých a nepodepsaných binárek s pomocí cloudové reputace Microsoftu — zastaví škodlivý soubor dříve, než se vůbec stihne spustit.',
  },
];

export default function ProcessQuizTab() {
  return (
    <TopicReviewQuiz
      storageKey="intlab_oss2_process_cert_quiz_v2"
      title="Ověřovací kvíz: Správa procesů a certifikáty"
      subtitle="Prověřte si znalosti rodičovských procesů, digitálních podpisů Authenticode, nástroje Process Explorer a ověřování hashů."
      badgeText="Procvičování tématu"
      questions={PROCESS_CERT_QUESTIONS}
      categoryIcons={{
        'Procesy Windows': <Cpu className="w-3.5 h-3.5" />,
        'Digitální podpisy': <ShieldCheck className="w-3.5 h-3.5" />,
        'Příkazová řádka': <Terminal className="w-3.5 h-3.5" />,
      }}
    />
  );
}
