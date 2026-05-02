import { createDraftFromNote } from '../../src/features/notes/model/note';
import { createInitialNotesState, notesReducer } from '../../src/features/notes/state/notesReducer';
import { validateNoteTitle } from '../../src/features/notes/utils/noteValidation';
import { makeNote } from '../helpers/notes';

describe('Unit: create note behavior', () => {
  it('rejects a blank trimmed title', () => {
    expect(validateNoteTitle('   ')).toBe('A title is required.');
  });

  it('preserves the draft when validation fails', () => {
    const withDraft = notesReducer(createInitialNotesState(), {
      type: 'draftChanged',
      field: 'body',
      value: 'Keep me',
    });

    const failed = notesReducer(withDraft, {
      type: 'saveValidationFailed',
      message: 'A title is required.',
    });

    expect(failed.draft.body).toBe('Keep me');
    expect(failed.validationError).toBe('A title is required.');
  });

  it('selects the saved note after create succeeds', () => {
    const note = makeNote();
    const saved = notesReducer(createInitialNotesState(), {
      type: 'saveSucceeded',
      note,
      notes: [note],
    });

    expect(saved.selectedNoteId).toBe(note.id);
    expect(saved.draft).toEqual(createDraftFromNote(note));
  });
});
