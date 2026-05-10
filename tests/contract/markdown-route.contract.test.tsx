import { screen } from '@testing-library/react';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('Markdown Route Rendering (Contract Test)', () => {
  it('should render the Markdown Inspector page at /markdown inside the shared AppShell', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    expect(screen.getByText('Notes App')).toBeVisible();
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeVisible();
    expect(screen.getByRole('heading', { name: /mark down inspector/i })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Markdown' })).toHaveClass(
      'app-header-nav__link--active'
    );
    expect(screen.getByLabelText(/markdown input/i)).toBeVisible();
    expect(screen.getByRole('article', { name: /preview/i })).toBeVisible();
    expect(screen.getByRole('region', { name: /ast graph/i })).toBeVisible();
  });
});

export {};
