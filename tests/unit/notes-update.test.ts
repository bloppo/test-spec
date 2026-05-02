import { createLocalNotesStorage } from '../../src/features/notes/storage/localNotesStorage';
import { createInitialNotesState, notesReducer } from '../../src/features/notes/state/notesReducer';
import { MockLocalStorage } from '../helpers/localStorage';
import { makeDraft, makeNote, seedPersistedNotes } from '../helpers/notes';

describe('Unit: update note behavior', () => {
  it('updates a note without changing its id or createdAt timestamp', () => {
    const storage = new MockLocalStorage();
    seedPersistedNotes(storage, [makeNote({ id: 'note-1', createdAt: '2026-05-02T08:00:00.000Z' })]);
    const adapter = createLocalNotesStorage(storage, {
      now: () => '2026-05-02T12:00:00.000Z',
    });

    const result = adapter.updateNote(
      makeDraft({ sourceNoteId: 'note-1', title: 'Updated', body: 'Updated body' }),
    );

    expect(result).toEqual({
      ok: true,
      value: {
        note: expect.objectContaining({
          id: 'note-1',
          title: 'Updated',
          body: 'Updated body',
          createdAt: '2026-05-02T08:00:00.000Z',
          updatedAt: '2026-05-02T12:00:00.000Z',
        }),
        notes: [
          expect.objectContaining({
            id: 'note-1',
            title: 'Updated',
          }),
        ],
      },
    });
  });

  it('preserves the unsaved draft in reducer state after a save failure', () => {
    const note = makeNote({ id: 'note-1', title: 'Original', body: 'Original body' });
    const state = {
      ...createInitialNotesState(),
      notes: [note],
      selectedNoteId: note.id,
      draft: {
        title: 'Original',
        body: 'Unsaved body',
        sourceNoteId: note.id,
      },
    };

    const failed = notesReducer(state, {
      type: 'saveFailed',
      message: 'Notes could not be saved. Please try again.',
    });

    expect(failed.draft.body).toBe('Unsaved body');
    expect(failed.notes[0].body).toBe('Original body');
  });
});
