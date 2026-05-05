import { screen } from '@testing-library/react';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('Weather Route Rendering (Contract Test)', () => {
  it('should render the Weather Report page at /weather inside the shared shell', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.WEATHER });

    expect(screen.getByText('Notes App')).toBeVisible();
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeVisible();
    expect(screen.getByRole('heading', { name: /weather report/i })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Weather' })).toHaveClass('app-header-nav__link--active');
  });
});