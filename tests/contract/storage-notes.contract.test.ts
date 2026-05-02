import { createLocalNotesStorage, NOTES_STORAGE_KEY } from '../../src/features/notes/storage/localNotesStorage';
import { MockLocalStorage } from '../helpers/localStorage';
import { makeDraft, makeNote } from '../helpers/notes';

describe('Storage contract: notes envelope', () => {
  it('returns an empty versioned envelope when no notes have been saved', () => {
    const storage = new MockLocalStorage();
    const adapter = createLocalNotesStorage(storage);

    expect(adapter.load()).toEqual({
      ok: true,
      value: {
        version: 1,
        notes: [],
      },
    });
  });

  it('writes the full versioned envelope on create', () => {
    const storage = new MockLocalStorage();
    const adapter = createLocalNotesStorage(storage, {
      now: () => '2026-05-02T10:00:00.000Z',
      createId: () => 'note-created',
    });

    const result = adapter.createNote(makeDraft({ title: 'Created title', body: 'Created body' }));

    expect(result.ok).toBe(true);
    expect(JSON.parse(storage.raw(NOTES_STORAGE_KEY)!)).toEqual({
      version: 1,
      notes: [
        {
          id: 'note-created',
          title: 'Created title',
          body: 'Created body',
          createdAt: '2026-05-02T10:00:00.000Z',
          updatedAt: '2026-05-02T10:00:00.000Z',
        },
      ],
    });
  });

  it('returns a recoverable error for malformed stored data', () => {
    const storage = new MockLocalStorage();
    storage.setItem(NOTES_STORAGE_KEY, JSON.stringify({ version: 1, notes: [{ bad: true }] }));
    const adapter = createLocalNotesStorage(storage);

    expect(adapter.load()).toEqual({
      ok: false,
      error: {
        code: 'parse_failed',
        message: 'Saved notes could not be loaded. Clear local storage and try again.',
        recoverable: true,
      },
    });
  });
});
