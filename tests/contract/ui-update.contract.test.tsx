import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NOTES_STORAGE_KEY } from '../../src/features/notes/storage/localNotesStorage';
import { MockLocalStorage } from '../helpers/localStorage';
import { makeNote, seedPersistedNotes } from '../helpers/notes';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('UI contract: update note', () => {
  it('updates the selected note with the same identity', async () => {
    const storage = new MockLocalStorage();
    const note = makeNote({ id: 'note-1', title: 'Original title', body: 'Original body' });
    seedPersistedNotes(storage, [note]);
    const user = userEvent.setup();

    renderNotesWorkspace({ storage });

    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Updated title' } });
    fireEvent.change(screen.getByLabelText('Body'), { target: { value: 'Updated body' } });
    await user.click(screen.getByRole('button', { name: 'Update note' }));

    const persisted = JSON.parse(storage.raw(NOTES_STORAGE_KEY)!);

    expect(persisted.notes[0].id).toBe('note-1');
    expect(screen.getByLabelText('Title')).toHaveValue('Updated title');
    expect(screen.getByLabelText('Body')).toHaveValue('Updated body');
  });

  it('preserves unsaved edits when an update fails', async () => {
    const storage = new MockLocalStorage();
    seedPersistedNotes(storage, [makeNote({ id: 'note-1', title: 'Original title', body: 'Original body' })]);
    const user = userEvent.setup();

    renderNotesWorkspace({ storage });

    fireEvent.change(screen.getByLabelText('Body'), { target: { value: 'Unsaved update' } });
    storage.setFailure('setItem', true);
    await user.click(screen.getByRole('button', { name: 'Update note' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Notes could not be saved. Please try again.');
    expect(screen.getByLabelText('Body')).toHaveValue('Unsaved update');
  });
});
