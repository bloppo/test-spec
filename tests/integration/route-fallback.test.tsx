import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: route fallback behavior', () => {
  it('redirects invalid routes to Notes and keeps navigation links functional', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/invalid' });

    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Terms of Service' }));
    expect(await screen.findByRole('heading', { name: 'Terms of Service' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Privacy Policy' }));
    expect(await screen.findByRole('heading', { name: 'Privacy Policy' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Notes' }));
    expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible();
  });
});

