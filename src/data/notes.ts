import { type CollectionEntry, getCollection } from 'astro:content';

export interface NumberedNote {
  note: CollectionEntry<'notes'>;
  number: string;
}

/** Published notes, newest first. Drafts are included only in `astro dev`. */
export async function getNotes(): Promise<NumberedNote[]> {
  const notes = await getCollection('notes', ({ data }) => import.meta.env.DEV || !data.draft);
  return notes
    .sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf())
    .map((note, i) => ({ note, number: String(i + 1).padStart(2, '0') }))
    .reverse();
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
