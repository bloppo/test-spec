import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: navigate to Notes from /about', () => {
  it('moves from /about to / when Notes is selected in the header', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/about' });

    expect(screen.getByText('About page coming in the next phase.')).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Notes' }));

    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible();
  });
});

