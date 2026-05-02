import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App';
import { MockLocalStorage, replaceWindowLocalStorage } from '../helpers/localStorage';
import { makeNote, seedPersistedNotes } from '../helpers/notes';

describe('Integration: list, open, and reload flow', () => {
  it('loads persisted notes in recency order and keeps them after reload', async () => {
    const storage = new MockLocalStorage();
    seedPersistedNotes(storage, [
      makeNote({ id: 'note-1', title: 'Older', updatedAt: '2026-05-02T08:00:00.000Z' }),
      makeNote({ id: 'note-2', title: 'Newest', updatedAt: '2026-05-02T10:00:00.000Z' }),
    ]);
    replaceWindowLocalStorage(storage);
    const user = userEvent.setup();

    const firstRender = render(<App />);

    const list = screen.getByRole('list', { name: 'Saved notes' });
    const noteButtons = within(list)
      .getAllByRole('button')
      .filter((button) => /Older|Newest/.test(button.textContent ?? ''));
    expect(noteButtons[0]).toHaveTextContent('Newest');
    expect(noteButtons[1]).toHaveTextContent('Older');

    await user.click(screen.getByRole('button', { name: /Older/i }));
    expect(screen.getByLabelText('Title')).toHaveValue('Older');

    firstRender.unmount();
    render(<App />);

    expect(screen.getByRole('button', { name: /Newest/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Older/i })).toBeInTheDocument();
  });
});
