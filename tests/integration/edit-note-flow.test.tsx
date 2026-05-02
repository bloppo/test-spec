import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App';
import { NOTES_STORAGE_KEY } from '../../src/features/notes/storage/localNotesStorage';
import { MockLocalStorage, replaceWindowLocalStorage } from '../helpers/localStorage';
import { makeNote, seedPersistedNotes } from '../helpers/notes';

describe('Integration: edit note flow', () => {
  it('preserves edits after a failed save and succeeds on retry with the same id', async () => {
    const storage = new MockLocalStorage();
    seedPersistedNotes(storage, [makeNote({ id: 'note-1', title: 'Original', body: 'Original body' })]);
    replaceWindowLocalStorage(storage);
    const user = userEvent.setup();

    render(<App />);

    await user.clear(screen.getByLabelText('Body'));
    await user.type(screen.getByLabelText('Body'), 'Retry update');

    storage.setFailure('setItem', true);
    await user.click(screen.getByRole('button', { name: 'Update note' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Notes could not be saved. Please try again.');
    expect(screen.getByLabelText('Body')).toHaveValue('Retry update');

    storage.setFailure('setItem', false);
    await user.click(screen.getByRole('button', { name: 'Update note' }));

    const persisted = JSON.parse(storage.raw(NOTES_STORAGE_KEY)!);
    expect(persisted.notes[0]).toMatchObject({
      id: 'note-1',
      title: 'Original',
      body: 'Retry update',
    });
  });
});
