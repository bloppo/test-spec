import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: notes functionality preserved', () => {
  it('supports creating a note after navigating from ToS to Notes', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/tos' });

    await screen.findByRole('heading', { name: 'Terms of Service' });
    await user.click(screen.getByRole('link', { name: 'Notes' }));

    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Regression-safe note' } });
    fireEvent.change(screen.getByLabelText('Body'), { target: { value: 'Notes behavior still works' } });
    await user.click(screen.getByRole('button', { name: 'Save note' }));

    expect(screen.getByRole('button', { name: /Regression-safe note/i })).toBeInTheDocument();
    expect(screen.getByLabelText('Title')).toHaveValue('Regression-safe note');
  });
});

