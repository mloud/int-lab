export type ActiveCpuEntity = 'CALC' | 'KERNEL' | 'WORD';
export type SimpleProcessState = 'RUNNING' | 'READY' | 'BLOCKED';

export interface CpuStepInfo {
  activeEntity: ActiveCpuEntity;
  pcValue: string;
  badgeTitle: string;
  badgeDesc: string;
  timelineTimeMs: number;
  timelineX: number;
  calcActiveInst: number;
  wordActiveInst: number;
  calcCompletedInsts: number[];
  wordCompletedInsts: number[];
  isInterrupt: boolean;
  interruptReason?: string;
}

export function getCpuSwitchingStepInfo(step: number, isWithIo: boolean): CpuStepInfo {
  switch (step) {
    case 1:
      return {
        activeEntity: 'CALC',
        pcValue: '5000',
        badgeTitle: 'Kalkulačka: Instrukce 1 (Start)',
        badgeDesc: 'CPU vykonává instrukci 5000. Začíná časové kvantum 20 ms.',
        timelineTimeMs: 0,
        timelineX: 100,
        calcActiveInst: 5000,
        wordActiveInst: 0,
        calcCompletedInsts: [],
        wordCompletedInsts: [],
        isInterrupt: false,
      };
    case 2:
      return {
        activeEntity: 'CALC',
        pcValue: '5004',
        badgeTitle: 'Kalkulačka: Instrukce 2',
        badgeDesc: 'Instrukce 5000 hotova. Čítač PC se posunul na 5004.',
        timelineTimeMs: 10,
        timelineX: 190,
        calcActiveInst: 5004,
        wordActiveInst: 0,
        calcCompletedInsts: [5000],
        wordCompletedInsts: [],
        isInterrupt: false,
      };
    case 3:
      return {
        activeEntity: 'CALC',
        pcValue: '5008',
        badgeTitle: 'Kalkulačka: Vypršel časovač (20 ms)',
        badgeDesc: 'Vypršel časovač kvanta! Řízení přebírá jádro OS.',
        timelineTimeMs: 20,
        timelineX: 280,
        calcActiveInst: 5008,
        wordActiveInst: 0,
        calcCompletedInsts: [5000, 5004],
        wordCompletedInsts: [],
        isInterrupt: true,
        interruptReason: '⏱️ Timer (20 ms)',
      };
    case 4:
      return {
        activeEntity: 'KERNEL',
        pcValue: '5012 ➔ 1000',
        badgeTitle: 'Jádro OS: Přepnutí kontextu',
        badgeDesc: 'Uložení PC = 5012 do PCB 1 ➔ Načtení PC = 1000 z PCB 2.',
        timelineTimeMs: 21.5,
        timelineX: 305,
        calcActiveInst: 0,
        wordActiveInst: 0,
        calcCompletedInsts: [5000, 5004, 5008],
        wordCompletedInsts: [],
        isInterrupt: false,
      };
    case 5:
      return {
        activeEntity: 'WORD',
        pcValue: '1000',
        badgeTitle: 'Word: Instrukce 1 (Start)',
        badgeDesc: 'Word běží na CPU: Provádí instrukci 1000.',
        timelineTimeMs: 23,
        timelineX: 335,
        calcActiveInst: 0,
        wordActiveInst: 1000,
        calcCompletedInsts: [5000, 5004, 5008],
        wordCompletedInsts: [],
        isInterrupt: false,
      };
    case 6:
      return {
        activeEntity: 'WORD',
        pcValue: '1004',
        badgeTitle: isWithIo
          ? 'Word volá I/O: Čtení z disku!'
          : 'Word: Instrukce 2',
        badgeDesc: isWithIo
          ? 'Čekání na disk: Word se dobrovolně vzdává CPU (BLOCKED).'
          : 'Instrukce 1000 hotova. Čítač PC se posunul na 1004.',
        timelineTimeMs: isWithIo ? 30 : 33,
        timelineX: isWithIo ? 415 : 420,
        calcActiveInst: 0,
        wordActiveInst: 1004,
        calcCompletedInsts: [5000, 5004, 5008],
        wordCompletedInsts: [1000],
        isInterrupt: isWithIo,
        interruptReason: isWithIo ? '💾 Čekání na I/O disk' : undefined,
      };
    case 7:
      if (isWithIo) {
        return {
          activeEntity: 'KERNEL',
          pcValue: '1008 ➔ 5012',
          badgeTitle: 'Jádro OS: Uspání Wordu do BLOCKED',
          badgeDesc: 'Word čeká na disk. Do CPU se vrací uložená Kalkulačka.',
          timelineTimeMs: 31.5,
          timelineX: 445,
          calcActiveInst: 0,
          wordActiveInst: 0,
          calcCompletedInsts: [5000, 5004, 5008],
          wordCompletedInsts: [1000, 1004],
          isInterrupt: false,
        };
      }
      return {
        activeEntity: 'WORD',
        pcValue: '1008',
        badgeTitle: 'Word: Vypršel časovač (20 ms)',
        badgeDesc: 'Vypršel časovač Wordu. Řízení přebírá jádro OS.',
        timelineTimeMs: 43,
        timelineX: 510,
        calcActiveInst: 0,
        wordActiveInst: 1008,
        calcCompletedInsts: [5000, 5004, 5008],
        wordCompletedInsts: [1000, 1004],
        isInterrupt: true,
        interruptReason: '⏱️ Timer (20 ms)',
      };
    case 8:
      if (isWithIo) {
        return {
          activeEntity: 'CALC',
          pcValue: '5012',
          badgeTitle: 'Kalkulačka: Pokračování na CPU',
          badgeDesc: 'Kalkulačka navazuje od PC = 5012 přesně tam, kde skončila.',
          timelineTimeMs: 35,
          timelineX: 510,
          calcActiveInst: 5012,
          wordActiveInst: 0,
          calcCompletedInsts: [5000, 5004, 5008],
          wordCompletedInsts: [1000, 1004],
          isInterrupt: false,
        };
      }
      return {
        activeEntity: 'KERNEL',
        pcValue: '1012 ➔ 5012',
        badgeTitle: 'Jádro OS: Přepnutí kontextu',
        badgeDesc: 'Uložení Wordu do PCB 2 ➔ Obnova Kalkulačky z PCB 1.',
        timelineTimeMs: 44.5,
        timelineX: 535,
        calcActiveInst: 0,
        wordActiveInst: 0,
        calcCompletedInsts: [5000, 5004, 5008],
        wordCompletedInsts: [1000, 1004, 1008],
        isInterrupt: false,
      };
    case 9:
    default:
      return {
        activeEntity: 'CALC',
        pcValue: '5012',
        badgeTitle: 'Kalkulačka: Instrukce 5012',
        badgeDesc: 'Kalkulačka plynule pokračuje ve výpočtu od adresy 5012.',
        timelineTimeMs: isWithIo ? 45 : 48,
        timelineX: isWithIo ? 570 : 600,
        calcActiveInst: 5012,
        wordActiveInst: 0,
        calcCompletedInsts: [5000, 5004, 5008],
        wordCompletedInsts: [1000, 1004, 1008],
        isInterrupt: false,
      };
  }
}

export function getCpuProcessStates(
  step: number,
  isWithIo: boolean
): { calcState: SimpleProcessState; wordState: SimpleProcessState } {
  const calcState: SimpleProcessState =
    step <= 3 || (isWithIo && step >= 8) || (!isWithIo && step >= 8) ? 'RUNNING' : 'READY';
  const wordState: SimpleProcessState = isWithIo
    ? step >= 6
      ? 'BLOCKED'
      : step === 5
      ? 'RUNNING'
      : 'READY'
    : step >= 5 && step <= 7
    ? 'RUNNING'
    : 'READY';
  return { calcState, wordState };
}
