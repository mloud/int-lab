import { DivisionConfig } from '../../types';

export const GENERAL_SS_DIVISION: DivisionConfig = {
  id: 'stredni-skola',
  title: 'Střední škola',
  subtitle: 'Všeobecná informatika SŠ',
  description: 'Pokročilé matematické a algoritmické principy kódování, stromové struktury a teorie informací.',
  icon: 'BoxSelect',
  watermarkIcon: 'Cpu',
  colorScheme: 'emerald',
  route: '/stredni-skola',
  grades: [
    {
      grade: 1,
      gradeLabel: '1. Ročník SŠ',
      pillColor: 'bg-emerald-600',
      subjects: [
        {
          id: 'inf-ss',
          title: 'Informatika pro SŠ',
          tag: 'inss',
          description: 'Matematické algoritmy kódování dat, Huffmanův strom a optimální prefixové kódy.',
          icon: 'BoxSelect',
          gradient: 'from-emerald-600 to-teal-600',
          route: '/stredni-skola/1',
          chapters: [
            {
              id: 'komprese-algoritmy',
              title: 'Komprese algoritmy',
              description: 'Matematické a stromové algoritmy kódování dat, Huffmanův optimální strom.',
              tag: 'cpa',
              icon: 'BoxSelect',
              gradient: 'from-emerald-600 to-teal-600',
              route: '/informatika/komprese/algoritmy',
              hasSubchapters: true,
              subchapters: [
                { id: 'huffman', title: 'Huffmanův algoritmus', description: 'Stavba optimálního prefixového binárního stromu', tag: 'huf', icon: 'BoxSelect', gradient: 'from-emerald-600 to-teal-600', route: '/informatika/komprese/algoritmy/huffman' },
                { id: 'kontrolni-soucet', title: 'Kontrolní součet', description: 'Detekce chyb a hashování dat', tag: 'chk', icon: 'ShieldCheck', gradient: 'from-teal-600 to-emerald-700', route: '/informatika/komprese/kontrolni-soucet' }
              ]
            }
          ]
        }
      ]
    }
  ]
};
