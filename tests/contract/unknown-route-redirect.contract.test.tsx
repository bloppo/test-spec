import { screen } from '@testing-library/react';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('UI contract: unknown route redirect', () => {
  it.each([
    '/invalid',
    '/random',
    '/nonexistent',
    '/weather/unknown',
  ])('redirects %s to the Notes home route', (route) => {
    renderNotesWorkspace({ route });

    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible();
  });
});
