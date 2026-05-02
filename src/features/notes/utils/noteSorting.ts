import type { Note } from '../model/note';

const byDescendingDate = (left: string, right: string) => right.localeCompare(left);

export const compareNotesByRecency = (left: Note, right: Note) => {
  const updatedComparison = byDescendingDate(left.updatedAt, right.updatedAt);

  if (updatedComparison !== 0) {
    return updatedComparison;
  }

  const createdComparison = byDescendingDate(left.createdAt, right.createdAt);

  if (createdComparison !== 0) {
    return createdComparison;
  }

  return left.id.localeCompare(right.id);
};

export const sortNotes = (notes: Note[]) => [...notes].sort(compareNotesByRecency);
