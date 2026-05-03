import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('UI contract: navigation Notes destination', () => {
  it('maps Notes nav item to the root route and marks it active when selected', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/about' });

    const notesLink = screen.getByRole('link', { name: 'Notes' });
    expect(notesLink).toHaveAttribute('href', '/');

    await user.click(notesLink);

    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('link', { name: 'Notes' })).toHaveClass('app-header-nav__link--active');
  });
});

