import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: notes functionality preserved', () => {
  it('supports creating a note after navigating from ToS to Notes', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/tos' });

    await screen.findByRole('heading', { name: 'Terms of Service' });
    await user.click(screen.getByRole('link', { name: 'Notes' }));

    await user.clear(screen.getByLabelText('Title'));
    await user.type(screen.getByLabelText('Title'), 'Regression-safe note');
    await user.clear(screen.getByLabelText('Body'));
    await user.type(screen.getByLabelText('Body'), 'Notes behavior still works');
    await user.click(screen.getByRole('button', { name: 'Save note' }));

    expect(screen.getByRole('button', { name: /Regression-safe note/i })).toBeInTheDocument();
    expect(screen.getByLabelText('Title')).toHaveValue('Regression-safe note');
  });
});

