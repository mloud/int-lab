export type PracticeCategory = 'bar' | 'line' | 'pie' | 'challenge';

export type PracticeFilter = 'all' | PracticeCategory;

export type PracticeDifficulty = 'Lehká' | 'Střední' | 'Pokročilá';

export interface TeacherTableData {
  title: string;
  headers: string[];
  rows: (string | number)[][];
}

export type TeacherChartSpec =
  | {
      kind: 'bar';
      title: string;
      xLabel: string;
      yLabel: string;
      highlightMax?: boolean;
      items: { label: string; value: number }[];
    }
  | {
      kind: 'grouped-bar';
      title: string;
      xLabel: string;
      yLabel: string;
      seriesNames: [string, string];
      items: { label: string; values: [number, number] }[];
    }
  | {
      kind: 'stacked-bar';
      title: string;
      xLabel: string;
      yLabel: string;
      seriesNames: string[];
      items: { label: string; values: number[] }[];
    }
  | {
      kind: 'line';
      title: string;
      xLabel: string;
      yLabel: string;
      yMax?: number;
      items: { label: string; value: number }[];
    }
  | {
      kind: 'multi-line';
      title: string;
      xLabel: string;
      yLabel: string;
      yMax?: number;
      seriesNames: [string, string];
      items: { label: string; values: [number, number] }[];
    }
  | {
      kind: 'pie' | 'donut';
      title: string;
      items: { label: string; value: number; isOther?: boolean }[];
    };

export interface PracticeTask {
  id: string;
  number: number;
  title: string;
  category: PracticeCategory;
  chartTypeLabel: string;
  hideChartTypeForStudent?: boolean;
  difficulty: PracticeDifficulty;
  sheetName: string;
  storyParagraphs: string[];
  taskGoals: string[];
  interpretationQuestions: string[];
  teacherTables: TeacherTableData[];
  teacherCharts: TeacherChartSpec[];
  teacherAnswers: string[];
  teacherNote?: string;
}
