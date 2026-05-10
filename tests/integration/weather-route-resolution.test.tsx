import { screen } from '@testing-library/react';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: weather route resolution', () => {
  it('redirects the legacy /weather route to Phoenix', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.WEATHER_LEGACY });

    expect(window.location.pathname).toBe('/weather/phoenix');
    expect(screen.getByRole('heading', { name: /phoenix weather report/i })).toBeVisible();
  });

  it('falls back from unknown weather routes to Notes', () => {
    renderNotesWorkspace({ route: '/weather/unknown' });

    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible();
  });
});

