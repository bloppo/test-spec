import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: cross-page navigation', () => {
  it('navigates Notes → Privacy → About → ToS → Notes and updates active link state', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/' });

    expect(screen.getByRole('link', { name: 'Notes' })).toHaveClass('app-header-nav__link--active');

    await user.click(screen.getByRole('link', { name: 'Privacy Policy' }));
    expect(await screen.findByRole('heading', { name: 'Privacy Policy' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveClass('app-header-nav__link--active');

    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(await screen.findByText(/About page coming in the next phase/i)).toBeVisible();
    expect(screen.getByRole('link', { name: 'About' })).toHaveClass('app-header-nav__link--active');

    await user.click(screen.getByRole('link', { name: 'Terms of Service' }));
    expect(await screen.findByRole('heading', { name: 'Terms of Service' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Terms of Service' })).toHaveClass('app-header-nav__link--active');

    await user.click(screen.getByRole('link', { name: 'Notes' }));
    expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Notes' })).toHaveClass('app-header-nav__link--active');
  });
});

