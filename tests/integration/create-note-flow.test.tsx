import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App';
import { NOTES_STORAGE_KEY } from '../../src/features/notes/storage/localNotesStorage';
import { MockLocalStorage, replaceWindowLocalStorage } from '../helpers/localStorage';

describe('Integration: create note flow', () => {
  it('keeps draft text after validation failure and saves successfully on retry', async () => {
    const storage = new MockLocalStorage();
    replaceWindowLocalStorage(storage);
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByLabelText('Body'), 'Retry body');
    await user.click(screen.getByRole('button', { name: 'Save note' }));
    expect(screen.getByRole('alert')).toHaveTextContent('A title is required.');
    expect(screen.getByLabelText('Body')).toHaveValue('Retry body');

    await user.type(screen.getByLabelText('Title'), 'Retry title');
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
