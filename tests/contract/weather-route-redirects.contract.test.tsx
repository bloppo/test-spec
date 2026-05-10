import { screen } from '@testing-library/react';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Weather route redirects contract', () => {
  it('redirects the legacy /weather route to Phoenix', () => {
    renderNotesWorkspace({ route: '/weather' });

    expect(window.location.pathname).toBe('/weather/phoenix');
    expect(screen.getByRole('heading', { name: /phoenix weather report/i })).toBeVisible();
  });

  it('redirects unknown weather routes back to Notes', () => {
    renderNotesWorkspace({ route: '/weather/unknown' });

    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible();
  });
});

