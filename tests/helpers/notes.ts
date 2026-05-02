import { createStorageEnvelope, type Note, type NoteDraft } from '../../src/features/notes/model/note';
import { NOTES_STORAGE_KEY, type StorageLike } from '../../src/features/notes/storage/localNotesStorage';

export const makeNote = (overrides: Partial<Note> = {}): Note => ({
  id: overrides.id ?? 'note-1',
  title: overrides.title ?? 'First note',
  body: overrides.body ?? 'Body text',
  createdAt: overrides.createdAt ?? '2026-05-02T10:00:00.000Z',
  updatedAt: overrides.updatedAt ?? '2026-05-02T10:00:00.000Z',
});

export const makeDraft = (overrides: Partial<NoteDraft> = {}): NoteDraft => ({
  title: overrides.title ?? 'Draft title',
  body: overrides.body ?? 'Draft body',
  sourceNoteId: overrides.sourceNoteId ?? null,
});

export const seedPersistedNotes = (storage: StorageLike, notes: Note[]) => {
  storage.setItem(NOTES_STORAGE_KEY, JSON.stringify(createStorageEnvelope(notes)));
};
