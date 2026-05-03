import { render, screen } from '@testing-library/react';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('ToS Route Rendering (Contract Test)', () => {
  it('should render TermsOfService component at /tos route', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.TOS });
    
    // Check that the ToS page renders with proper heading
    const heading = screen.getByRole('heading', { name: /terms of service/i });
    expect(heading).toBeInTheDocument();
  });

  it('should render ToS component with legal page class', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.TOS });
    
    const tosContainer = screen.getByRole('heading', { name: /terms of service/i }).closest('.legal-page');
    expect(tosContainer).toHaveClass('legal-page--tos');
  });
});



