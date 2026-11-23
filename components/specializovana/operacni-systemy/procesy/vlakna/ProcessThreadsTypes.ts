export type ProcessThreadsTabId = 'theory' | 'demo' | 'lab';

export interface ProcessThreadsChapterProps {
  onBack: () => void;
}

export type ProcessThreadsWorksheetAnswers = Record<string, string>;
