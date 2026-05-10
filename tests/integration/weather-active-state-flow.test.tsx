import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: weather active-state flow', () => {
  it('keeps the Weather trigger active on weather routes and clears it on non-weather routes', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/weather/phoenix' });

    expect(screen.getByRole('button', { name: 'Weather' })).toHaveClass('app-header-nav__link--active');

    await user.click(screen.getByRole('link', { name: 'Notes' }));
    expect(screen.getByRole('button', { name: 'Weather' })).not.toHaveClass('app-header-nav__link--active');

    await user.click(screen.getByRole('button', { name: 'Weather' }));
    await user.click(screen.getByRole('link', { name: 'Flagstaff' }));
    expect(await screen.findByRole('heading', { name: /flagstaff weather report/i })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Weather' })).toHaveClass('app-header-nav__link--active');
  });
});

