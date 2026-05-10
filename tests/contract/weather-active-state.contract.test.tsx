import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Weather active-state contract', () => {
  it('marks the Weather trigger active on city routes and the matching city link active', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/weather/phoenix' });

    expect(screen.getByRole('button', { name: 'Weather' })).toHaveClass('app-header-nav__link--active');
    expect(screen.getByRole('button', { name: 'Weather' })).toHaveAttribute('aria-expanded', 'false');

    await user.click(screen.getByRole('button', { name: 'Weather' }));
    expect(screen.getByRole('link', { name: 'Phoenix' })).toHaveClass('app-header-nav__link--active');
    expect(screen.getByRole('link', { name: 'Flagstaff' })).not.toHaveClass('app-header-nav__link--active');
  });

  it('does not mark the Weather trigger active on non-weather routes', () => {
    renderNotesWorkspace({ route: '/about' });

    expect(screen.getByRole('button', { name: 'Weather' })).not.toHaveClass('app-header-nav__link--active');
  });
});


