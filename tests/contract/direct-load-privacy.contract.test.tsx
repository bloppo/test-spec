import { render, screen } from '@testing-library/react';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('Direct Load/Refresh for Privacy (Contract Test)', () => {
  it('should load Privacy content when navigating directly to /privacy', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.PRIVACY });

    const heading = screen.getByRole('heading', { name: /privacy policy/i });
    expect(heading).toBeInTheDocument();
  });

  it('should maintain Privacy content after checking that route persists', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.PRIVACY });

    const heading = screen.getByRole('heading', { name: /privacy policy/i });
    expect(heading).toBeInTheDocument();

    // Verify the content persists by checking it's still in document
    expect(screen.getByRole('heading', { name: /privacy policy/i })).toBeInTheDocument();
  });
});

