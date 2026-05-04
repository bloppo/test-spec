import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Unit: Notes/About regression checks', () => {
  it('still renders the Notes workspace controls on root route', () => {
    renderNotesWorkspace({ route: '/' });

    expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible();
    expect(screen.getByLabelText('Title')).toBeInTheDocument();
  });

  it('keeps About route reachable and returns to Notes', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/about' });

    expect(screen.getByText(/About page coming in the next phase/i)).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Notes' }));
    expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible();
  });
});

