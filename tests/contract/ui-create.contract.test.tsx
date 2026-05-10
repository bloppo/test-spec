import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MockLocalStorage } from '../helpers/localStorage';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('UI contract: create note', () => {
  it('creates a note and selects it after save', async () => {
    const storage = new MockLocalStorage();
    const user = userEvent.setup();

    renderNotesWorkspace({ storage });

    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Shopping list' } });
    fireEvent.change(screen.getByLabelText('Body'), { target: { value: 'Milk\nBread' } });
    await user.click(screen.getByRole('button', { name: 'Save note' }));

    expect(screen.getByRole('button', { name: /Shopping list/i })).toBeInTheDocument();
    expect(screen.getByLabelText('Title')).toHaveValue('Shopping list');
    expect(screen.getByLabelText('Body')).toHaveValue('Milk\nBread');
  });

  it('blocks save with an empty title and preserves entered body text', async () => {
    const storage = new MockLocalStorage();
    const user = userEvent.setup();

    renderNotesWorkspace({ storage });

    fireEvent.change(screen.getByLabelText('Title'), { target: { value: '   ' } });
    fireEvent.change(screen.getByLabelText('Body'), { target: { value: 'Keep this text' } });
    await user.click(screen.getByRole('button', { name: 'Save note' }));

    expect(screen.getByRole('alert')).toHaveTextContent('A title is required.');
    expect(screen.getByLabelText('Body')).toHaveValue('Keep this text');
    expect(screen.queryByRole('button', { name: /Keep this text/i })).not.toBeInTheDocument();
  });
});
