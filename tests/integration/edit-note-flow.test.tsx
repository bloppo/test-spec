import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NOTES_STORAGE_KEY } from '../../src/features/notes/storage/localNotesStorage';
import { MockLocalStorage } from '../helpers/localStorage';
import { makeNote, seedPersistedNotes } from '../helpers/notes';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: edit note flow', () => {
  it('preserves edits after a failed save and succeeds on retry with the same id', async () => {
    const storage = new MockLocalStorage();
    seedPersistedNotes(storage, [makeNote({ id: 'note-1', title: 'Original', body: 'Original body' })]);
    const user = userEvent.setup();

    renderNotesWorkspace({ storage });

    fireEvent.change(screen.getByLabelText('Body'), { target: { value: 'Retry update' } });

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
