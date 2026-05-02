import { createLocalNotesStorage } from '../../src/features/notes/storage/localNotesStorage';
import { compareNotesByRecency, sortNotes } from '../../src/features/notes/utils/noteSorting';
import { MockLocalStorage } from '../helpers/localStorage';
import { makeNote } from '../helpers/notes';

describe('Unit: notes list and storage behavior', () => {
  it('sorts notes by updatedAt, then createdAt, then id', () => {
    const notes = sortNotes([
      makeNote({ id: 'b', title: 'B', createdAt: '2026-05-02T08:00:00.000Z', updatedAt: '2026-05-02T10:00:00.000Z' }),
      makeNote({ id: 'a', title: 'A', createdAt: '2026-05-02T09:00:00.000Z', updatedAt: '2026-05-02T10:00:00.000Z' }),
      makeNote({ id: 'c', title: 'C', createdAt: '2026-05-02T07:00:00.000Z', updatedAt: '2026-05-02T09:00:00.000Z' }),
    ]);

    expect(notes.map((note) => note.id)).toEqual(['a', 'b', 'c']);
    expect(compareNotesByRecency(notes[0], notes[1])).toBeLessThan(0);
  });

  it('returns a load error when the storage surface throws', () => {
    const storage = new MockLocalStorage();
    storage.setFailure('getItem', true);
    const adapter = createLocalNotesStorage(storage);

    expect(adapter.load()).toEqual({
      ok: false,
      error: {
        code: 'load_failed',
        message: 'Saved notes could not be loaded right now.',
        recoverable: true,
      },
    });
  });
});
