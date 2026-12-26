import { DivisionConfig } from '../../types';
import { SS_GRADE_1 } from './ssGrade1';
import { SS_GRADE_2 } from './ssGrade2';
import { SS_GRADES_3_TO_4 } from './ssGrades3to4';

export const SS_DIVISION: DivisionConfig = {
  id: 'specializovana-it',
  title: 'Specializovaná IT',
  subtitle: 'Odborná informatika pro IT obory',
  description: 'Ponořte se do hloubky počítačových věd. Operační systémy, struktury na disku, simulátory paměti, vývoj her a architektura OS.',
  icon: 'Cpu',
  watermarkIcon: 'Database',
  colorScheme: 'purple',
  route: '/specializovana',
  grades: [SS_GRADE_1, SS_GRADE_2, ...SS_GRADES_3_TO_4],
};
