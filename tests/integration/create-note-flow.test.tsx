import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NOTES_STORAGE_KEY } from '../../src/features/notes/storage/localNotesStorage';
import { MockLocalStorage } from '../helpers/localStorage';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: create note flow', () => {
  it('keeps draft text after validation failure and saves successfully on retry', async () => {
    const storage = new MockLocalStorage();
    const user = userEvent.setup();

    renderNotesWorkspace({ storage });

    fireEvent.change(screen.getByLabelText('Body'), { target: { value: 'Retry body' } });
    await user.click(screen.getByRole('button', { name: 'Save note' }));
    expect(screen.getByRole('alert')).toHaveTextContent('A title is required.');
    expect(screen.getByLabelText('Body')).toHaveValue('Retry body');

    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Retry title' } });
    await user.click(screen.getByRole('button', { name: 'Save note' }));

    expect(screen.getByRole('button', { name: /Retry title/i })).toBeInTheDocument();
    expect(JSON.parse(storage.raw(NOTES_STORAGE_KEY)!)).toMatchObject({
      version: 1,
      notes: [
        expect.objectContaining({
          title: 'Retry title',
          body: 'Retry body',
        }),
      ],
    });
  });
});
