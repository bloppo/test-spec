import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App';
import { NOTES_STORAGE_KEY } from '../../src/features/notes/storage/localNotesStorage';
import { MockLocalStorage, replaceWindowLocalStorage } from '../helpers/localStorage';
import { makeNote, seedPersistedNotes } from '../helpers/notes';

describe('UI contract: update note', () => {
  it('updates the selected note with the same identity', async () => {
    const storage = new MockLocalStorage();
    const note = makeNote({ id: 'note-1', title: 'Original title', body: 'Original body' });
    seedPersistedNotes(storage, [note]);
    replaceWindowLocalStorage(storage);
    const user = userEvent.setup();

    render(<App />);

    await user.clear(screen.getByLabelText('Title'));
    await user.type(screen.getByLabelText('Title'), 'Updated title');
    await user.clear(screen.getByLabelText('Body'));
    await user.type(screen.getByLabelText('Body'), 'Updated body');
    await user.click(screen.getByRole('button', { name: 'Update note' }));

    const persisted = JSON.parse(storage.raw(NOTES_STORAGE_KEY)!);

    expect(persisted.notes[0].id).toBe('note-1');
    expect(screen.getByLabelText('Title')).toHaveValue('Updated title');
    expect(screen.getByLabelText('Body')).toHaveValue('Updated body');
  });

  it('preserves unsaved edits when an update fails', async () => {
    const storage = new MockLocalStorage();
    seedPersistedNotes(storage, [makeNote({ id: 'note-1', title: 'Original title', body: 'Original body' })]);
    replaceWindowLocalStorage(storage);
    const user = userEvent.setup();

    render(<App />);

    await user.clear(screen.getByLabelText('Body'));
    await user.type(screen.getByLabelText('Body'), 'Unsaved update');
    storage.setFailure('setItem', true);
    await user.click(screen.getByRole('button', { name: 'Update note' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Notes could not be saved. Please try again.');
    expect(screen.getByLabelText('Body')).toHaveValue('Unsaved update');
  });
});
