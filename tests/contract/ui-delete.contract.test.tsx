import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App';
import { MockLocalStorage, replaceWindowLocalStorage } from '../helpers/localStorage';
import { makeNote, seedPersistedNotes } from '../helpers/notes';

describe('UI contract: delete note', () => {
  it('requires confirmation and allows cancel', async () => {
    const storage = new MockLocalStorage();
    seedPersistedNotes(storage, [makeNote({ id: 'note-1', title: 'Delete me' })]);
    replaceWindowLocalStorage(storage);
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Remove' }));
    expect(screen.getByText('Delete this note?')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByText('Delete this note?')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Delete me/i })).toBeInTheDocument();
  });

  it('leaves the note visible and shows an error when deletion fails', async () => {
    const storage = new MockLocalStorage();
    seedPersistedNotes(storage, [makeNote({ id: 'note-1', title: 'Delete me' })]);
    replaceWindowLocalStorage(storage);
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Remove' }));
    storage.setFailure('setItem', true);
    await user.click(screen.getByRole('button', { name: 'Delete permanently' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Notes could not be saved. Please try again.');
    expect(screen.getByRole('button', { name: /Delete me/i })).toBeInTheDocument();
  });
});
