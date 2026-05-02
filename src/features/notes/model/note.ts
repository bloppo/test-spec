export interface Note {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export interface NoteDraft {
  title: string;
  body: string;
  sourceNoteId: string | null;
}

export interface NotesListEntry {
  id: string;
  titlePreview: string;
  bodyPreview: string;
  updatedAt: string;
}

export interface DeletionConfirmation {
  noteId: string;
  status: 'idle' | 'pending';
}

export interface LocalNotesStorageEnvelope {
  version: 1;
  notes: Note[];
}

export interface NoteFactoryOptions {
  now: string;
  id?: string;
}

export const STORAGE_VERSION = 1;

export const createEmptyDraft = (): NoteDraft => ({
  title: '',
  body: '',
  sourceNoteId: null,
});

export const createDraftFromNote = (note: Note): NoteDraft => ({
  title: note.title,
  body: note.body,
  sourceNoteId: note.id,
});

export const createNoteFromDraft = (draft: NoteDraft, options: NoteFactoryOptions): Note => ({
  id: options.id ?? draft.sourceNoteId ?? '',
  title: draft.title.trim(),
  body: draft.body,
  createdAt: options.now,
  updatedAt: options.now,
});

export const updateNoteFromDraft = (note: Note, draft: NoteDraft, now: string): Note => ({
  ...note,
  title: draft.title.trim(),
  body: draft.body,
  updatedAt: now,
});

export const createListEntry = (note: Note): NotesListEntry => ({
  id: note.id,
  titlePreview: note.title,
  bodyPreview: note.body.replace(/\s+/g, ' ').trim().slice(0, 80),
  updatedAt: note.updatedAt,
});

export const mapNotesToListEntries = (notes: Note[]) => notes.map(createListEntry);

export const createDeleteConfirmation = (noteId: string): DeletionConfirmation => ({
  noteId,
  status: 'pending',
});

export const createStorageEnvelope = (notes: Note[]): LocalNotesStorageEnvelope => ({
  version: STORAGE_VERSION,
  notes,
});
