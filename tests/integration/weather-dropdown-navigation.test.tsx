import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: weather dropdown navigation', () => {
  it('navigates from a non-weather page to Phoenix and Flagstaff', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/' });

    await user.click(screen.getByRole('button', { name: 'Weather' }));
    await user.click(screen.getByRole('link', { name: 'Phoenix' }));
    expect(await screen.findByRole('heading', { name: /phoenix weather report/i })).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Weather' }));
    await user.click(screen.getByRole('link', { name: 'Flagstaff' }));
    expect(await screen.findByRole('heading', { name: /flagstaff weather report/i })).toBeVisible();
  });

  it('supports city-to-city switching without leaving the header', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/weather/phoenix' });

    expect(screen.getByRole('button', { name: 'Weather' })).toHaveClass('app-header-nav__link--active');
    await user.click(screen.getByRole('button', { name: 'Weather' }));
    await user.click(screen.getByRole('link', { name: 'Flagstaff' }));

    expect(await screen.findByRole('heading', { name: /flagstaff weather report/i })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Weather' })).toHaveClass('app-header-nav__link--active');
  });
});

