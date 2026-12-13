// South African helplines. Check every number before launch and every few
// months after: organisations do change them.

export type Helpline = {
  id: string;
  name: string;
  what: string;
  number: string;
  /** Value for a tel: link (digits only). */
  tel: string;
  hours: string;
  free: boolean;
};

export const EMERGENCY: Helpline[] = [
  { id: 'saps', name: 'Police emergency (SAPS)', what: 'If you or someone else is in danger right now', number: '10111', tel: '10111', hours: '24 hours', free: true },
  { id: '112', name: 'Emergency from a cellphone', what: 'Works on any network, even with no airtime', number: '112', tel: '112', hours: '24 hours', free: true },
];

export const CHILDLINE: Helpline = {
  id: 'childline', name: 'Childline South Africa', what: 'For children and teens: any worry, any time, including abuse', number: '116', tel: '116', hours: '24 hours', free: true,
};

export const SADAG: Helpline = {
  id: 'sadag', name: 'SADAG Suicide Crisis Helpline', what: 'If you feel like hurting yourself or that life is too hard', number: '0800 567 567', tel: '0800567567', hours: '24 hours', free: true,
};

export const HELPLINES: Helpline[] = [
  CHILDLINE,
  SADAG,
  { id: 'gbv', name: 'GBV Command Centre', what: 'Abuse and violence at home or anywhere else', number: '0800 428 428', tel: '0800428428', hours: '24 hours', free: true },
  { id: 'lifeline', name: 'Lifeline South Africa', what: 'Someone to talk to when things feel too much', number: '0861 322 322', tel: '0861322322', hours: '24 hours', free: false },
];

export const NOT_EMERGENCY_TEXT =
  'This app is not an emergency service and cannot answer calls or messages. If you are in danger, call 10111 or 112.';
