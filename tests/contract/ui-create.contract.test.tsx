import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App';
import { MockLocalStorage, replaceWindowLocalStorage } from '../helpers/localStorage';

describe('UI contract: create note', () => {
  it('creates a note and selects it after save', async () => {
    const storage = new MockLocalStorage();
    replaceWindowLocalStorage(storage);
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByLabelText('Title'), 'Shopping list');
    await user.type(screen.getByLabelText('Body'), 'Milk\nBread');
    await user.click(screen.getByRole('button', { name: 'Save note' }));

    expect(screen.getByRole('button', { name: /Shopping list/i })).toBeInTheDocument();
    expect(screen.getByLabelText('Title')).toHaveValue('Shopping list');
    expect(screen.getByLabelText('Body')).toHaveValue('Milk\nBread');
  });

  it('blocks save with an empty title and preserves entered body text', async () => {
    const storage = new MockLocalStorage();
    replaceWindowLocalStorage(storage);
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByLabelText('Title'), '   ');
    await user.type(screen.getByLabelText('Body'), 'Keep this text');
    await user.click(screen.getByRole('button', { name: 'Save note' }));

    expect(screen.getByRole('alert')).toHaveTextContent('A title is required.');
    expect(screen.getByLabelText('Body')).toHaveValue('Keep this text');
    expect(screen.queryByRole('button', { name: /Keep this text/i })).not.toBeInTheDocument();
  });
});
