import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MockLocalStorage } from '../helpers/localStorage';
import { makeNote, seedPersistedNotes } from '../helpers/notes';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: delete note flow', () => {
  it('supports cancel, failure, and confirmed deletion with selection fallback', async () => {
    const storage = new MockLocalStorage();
    seedPersistedNotes(storage, [
      makeNote({ id: 'note-1', title: 'First', updatedAt: '2026-05-02T10:00:00.000Z' }),
      makeNote({ id: 'note-2', title: 'Second', updatedAt: '2026-05-02T09:00:00.000Z' }),
    ]);
    const user = userEvent.setup();

    renderNotesWorkspace({ storage });

    await user.click(screen.getAllByRole('button', { name: 'Remove' })[0]);
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.getByRole('button', { name: /First/i })).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: 'Remove' })[0]);
    storage.setFailure('setItem', true);
    await user.click(screen.getByRole('button', { name: 'Delete permanently' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Notes could not be saved. Please try again.');

    storage.setFailure('setItem', false);
    await user.click(screen.getAllByRole('button', { name: 'Remove' })[0]);
    await user.click(screen.getByRole('button', { name: 'Delete permanently' }));

    expect(screen.queryByRole('button', { name: /First/i })).not.toBeInTheDocument();
    expect(screen.getByLabelText('Title')).toHaveValue('Second');
  });
});
