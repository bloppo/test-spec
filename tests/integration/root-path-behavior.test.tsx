import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: root path behavior', () => {
  it('keeps root path mapped to Notes and allows normal navigation away and back', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/' });

    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('link', { name: 'Notes' })).toHaveClass('app-header-nav__link--active');

    await user.click(screen.getByRole('link', { name: 'Privacy Policy' }));
    expect(await screen.findByRole('heading', { name: 'Privacy Policy' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Notes' }));
    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible();
  });
});

