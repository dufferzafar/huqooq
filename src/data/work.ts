export type Status = 'preparing' | 'underway' | 'done' | 'paused';

export interface WorkEntry {
  title: string;
  wing: 'Sahayata' | 'Shodh' | 'Neeti' | 'Notes';
  summary: string;
  status: Status;
  href?: string;
}

// Shown on the homepage as numbered ledger entries, in this order.
export const work: WorkEntry[] = [
  {
    title: 'Scholarship',
    wing: 'Sahayata',
    summary:
      'Helping students meet tuition, hostel and other costs that can keep them from studying.',
    status: 'preparing',
  },
  {
    title: 'Lending research',
    wing: 'Shodh',
    summary:
      'Investigating predatory lending apps, including misleading design, misuse of personal data and abusive debt collection.',
    status: 'underway',
  },
  {
    title: 'Notes',
    wing: 'Notes',
    summary:
      'Essays exploring rights, justice and dignity through ideas, history and lived experience.',
    status: 'underway',
    href: '/notes',
  },
];
