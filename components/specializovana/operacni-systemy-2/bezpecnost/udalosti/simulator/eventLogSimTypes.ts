export type AuditResult = 'Audit Success' | 'Audit Failure';

export interface SimSecurityEvent {
  /** Pořadové číslo záznamu pro příkaz `detail <číslo>` */
  rowId: number;
  time: string; // HH:MM:SS
  eventId: number;
  audit: AuditResult;
  title: string;
  account: string;
  sourceIp: string;
  logonType?: string;
  targetGroup?: string;
  description: string;
}

export interface SimMission {
  id: string;
  number: number;
  title: string;
  prompt: string;
  hint: string;
  placeholder: string;
  acceptedAnswers: string[];
  successFeedback: string;
}

export interface TerminalBlock {
  id: number;
  command: string;
  kind: 'info' | 'error' | 'events' | 'detail';
  message?: string;
  events?: SimSecurityEvent[];
  detailEvent?: SimSecurityEvent;
}
