import { createInitialNotesState, notesReducer } from '../../src/features/notes/state/notesReducer';
import { makeNote } from '../helpers/notes';

describe('Unit: delete note behavior', () => {
  it('tracks confirmation state and can cancel it', () => {
    const requested = notesReducer(createInitialNotesState(), {
      type: 'requestDelete',
      noteId: 'note-1',
    });

    const cancelled = notesReducer(requested, { type: 'cancelDelete' });

    expect(requested.deleteConfirmation).toEqual({ noteId: 'note-1', status: 'pending' });
    expect(cancelled.deleteConfirmation).toBeNull();
  });

  it('falls back to the next available note after a confirmed delete', () => {
    const first = makeNote({ id: 'note-1', title: 'First', updatedAt: '2026-05-02T10:00:00.000Z' });
    const second = makeNote({ id: 'note-2', title: 'Second', updatedAt: '2026-05-02T09:00:00.000Z' });
    const state = {
      ...createInitialNotesState(),
      notes: [first, second],
      selectedNoteId: 'note-1',
      draft: { title: 'First', body: 'Body text', sourceNoteId: 'note-1' },
    };

    const deleted = notesReducer(state, {
      type: 'deleteSucceeded',
      deletedNoteId: 'note-1',
      notes: [second],
    });

    expect(deleted.selectedNoteId).toBe('note-2');
    expect(deleted.draft.sourceNoteId).toBe('note-2');
  });
});
