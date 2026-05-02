import {
  createNoteFromDraft,
  createStorageEnvelope,
  STORAGE_VERSION,
  updateNoteFromDraft,
  type LocalNotesStorageEnvelope,
  type Note,
  type NoteDraft,
} from '../model/note';

export const NOTES_STORAGE_KEY = 'notes-app:notes:v1';

export type StorageErrorCode =
  | 'load_failed'
  | 'parse_failed'
  | 'write_failed'
  | 'not_found';

export interface StorageError {
  code: StorageErrorCode;
  message: string;
  recoverable: boolean;
}

export type StorageResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: StorageError };

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  clear?(): void;
}

export interface NoteMutationResult {
  note: Note;
  notes: Note[];
}

export interface NoteDeleteResult {
  deletedNoteId: string;
  notes: Note[];
}

export interface LocalNotesStorage {
  load(): StorageResult<LocalNotesStorageEnvelope>;
  createNote(draft: NoteDraft): StorageResult<NoteMutationResult>;
  updateNote(draft: NoteDraft): StorageResult<NoteMutationResult>;
  deleteNote(noteId: string): StorageResult<NoteDeleteResult>;
}

interface LocalNotesStorageOptions {
  key?: string;
  now?: () => string;
  createId?: () => string;
}

const createStorageError = (
  code: StorageErrorCode,
  message: string,
  recoverable = true,
): StorageError => ({ code, message, recoverable });

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isNote = (value: unknown): value is Note =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  value.id.length > 0 &&
  typeof value.title === 'string' &&
  typeof value.body === 'string' &&
  typeof value.createdAt === 'string' &&
  typeof value.updatedAt === 'string';

const parseEnvelope = (raw: string): StorageResult<LocalNotesStorageEnvelope> => {
  try {
    const parsed = JSON.parse(raw) as unknown;

    if (
      !isRecord(parsed) ||
      parsed.version !== STORAGE_VERSION ||
      !Array.isArray(parsed.notes) ||
      !parsed.notes.every(isNote)
    ) {
      return {
        ok: false,
        error: createStorageError(
          'parse_failed',
          'Saved notes could not be loaded. Clear local storage and try again.',
        ),
      };
    }

    return { ok: true, value: createStorageEnvelope(parsed.notes) };
  } catch {
    return {
      ok: false,
      error: createStorageError(
        'parse_failed',
        'Saved notes could not be loaded. Clear local storage and try again.',
      ),
    };
  }
};

const createId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `note-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

export const createLocalNotesStorage = (
  storage: StorageLike,
  options: LocalNotesStorageOptions = {},
): LocalNotesStorage => {
  const key = options.key ?? NOTES_STORAGE_KEY;
  const getNow = options.now ?? (() => new Date().toISOString());
  const getId = options.createId ?? createId;

  const writeEnvelope = (notes: Note[]): StorageResult<LocalNotesStorageEnvelope> => {
    const envelope = createStorageEnvelope(notes);

    try {
      storage.setItem(key, JSON.stringify(envelope));
      return { ok: true, value: envelope };
    } catch {
      return {
        ok: false,
        error: createStorageError('write_failed', 'Notes could not be saved. Please try again.'),
      };
    }
  };

  const load = (): StorageResult<LocalNotesStorageEnvelope> => {
    try {
      const raw = storage.getItem(key);

      if (raw === null) {
        return { ok: true, value: createStorageEnvelope([]) };
      }

      return parseEnvelope(raw);
    } catch {
      return {
        ok: false,
        error: createStorageError('load_failed', 'Saved notes could not be loaded right now.'),
      };
    }
  };

  return {
    load,
    createNote(draft) {
      const current = load();

      if (!current.ok) {
        return current;
      }

      const now = getNow();
      const note = createNoteFromDraft(draft, { id: getId(), now });
      const nextNotes = [...current.value.notes, note];
      const written = writeEnvelope(nextNotes);

      if (!written.ok) {
        return written;
      }

      return { ok: true, value: { note, notes: written.value.notes } };
    },
    updateNote(draft) {
      const current = load();

      if (!current.ok) {
        return current;
      }

      const currentNote = current.value.notes.find((note) => note.id === draft.sourceNoteId);

      if (!currentNote) {
        return {
          ok: false,
          error: createStorageError('not_found', 'The selected note could not be found.', false),
        };
      }

      const note = updateNoteFromDraft(currentNote, draft, getNow());
      const nextNotes = current.value.notes.map((entry) => (entry.id === note.id ? note : entry));
      const written = writeEnvelope(nextNotes);

      if (!written.ok) {
        return written;
      }

      return { ok: true, value: { note, notes: written.value.notes } };
    },
    deleteNote(noteId) {
      const current = load();

      if (!current.ok) {
        return current;
      }

      const exists = current.value.notes.some((note) => note.id === noteId);

      if (!exists) {
        return {
          ok: false,
          error: createStorageError('not_found', 'The selected note could not be found.', false),
        };
      }

      const nextNotes = current.value.notes.filter((note) => note.id !== noteId);
      const written = writeEnvelope(nextNotes);

      if (!written.ok) {
        return written;
      }

      return { ok: true, value: { deletedNoteId: noteId, notes: written.value.notes } };
    },
  };
};
