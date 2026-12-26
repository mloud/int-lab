import { SchoolConfig } from '../types';
import { ZS_DIVISION } from './divisions/zsDivision';
import { GENERAL_SS_DIVISION } from './divisions/generalSsDivision';
import { SS_DIVISION } from './divisions/ssDivision';

export const DEFAULT_SCHOOL: SchoolConfig = {
  id: 'intlab-default',
  name: 'IntLab – Výukový portál informatiky',
  shortName: 'IntLab',
  description: 'Kompletní výukový portál informatiky pro základní školy, střední školy a specializované IT obory',
  divisions: [ZS_DIVISION, GENERAL_SS_DIVISION, SS_DIVISION],
};
