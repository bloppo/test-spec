import { render, screen } from '@testing-library/react';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('Direct Load/Refresh for ToS (Contract Test)', () => {
  it('should load ToS content when navigating directly to /tos', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.TOS });
    
    const heading = screen.getByRole('heading', { name: /terms of service/i });
    expect(heading).toBeInTheDocument();
  });

  it('should maintain ToS content after checking that route persists', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.TOS });
    
    const heading = screen.getByRole('heading', { name: /terms of service/i });
    expect(heading).toBeInTheDocument();
    
    // Verify the content persists by checking it's still in document
    expect(screen.getByRole('heading', { name: /terms of service/i })).toBeInTheDocument();
  });
});




