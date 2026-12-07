export type Status = 'preparing' | 'underway' | 'done' | 'paused';

export interface WorkEntry {
  title: string;
  wing: 'Sahayata' | 'Labs' | 'Policy' | 'Notes';
  summary: string;
  status: Status;
  href?: string;
}

// Shown on the homepage as numbered ledger entries, in this order.
export const work: WorkEntry[] = [
  {
    title: 'Sumbul Memorial Scholarship',
    wing: 'Sahayata',
    summary:
      'Covering tuition, hostel and the hidden costs of medical education for students at government colleges, in memory of Sumbul.',
    status: 'preparing',
  },
  {
    title: 'Digital lending research',
    wing: 'Labs',
    summary:
      'Studying how predatory loan apps trap and harass borrowers: dark patterns, data harvesting and abusive recovery.',
    status: 'underway',
  },
  {
    title: 'Notes',
    wing: 'Notes',
    summary:
      'Essays on justice, duty and dignity, drawing on every tradition and thinker that has something to teach us.',
    status: 'underway',
    href: '/notes',
  },
];
