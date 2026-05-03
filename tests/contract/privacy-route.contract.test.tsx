import { render, screen } from '@testing-library/react';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('Privacy Route Rendering (Contract Test)', () => {
  it('should render PrivacyPolicy component at /privacy route', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.PRIVACY });
    
    // Check that the Privacy page renders with proper heading
    const heading = screen.getByRole('heading', { name: /privacy policy/i });
    expect(heading).toBeInTheDocument();
  });

  it('should render Privacy component with legal page class', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.PRIVACY });
    
    const privacyContainer = screen.getByRole('heading', { name: /privacy policy/i }).closest('.legal-page');
    expect(privacyContainer).toHaveClass('legal-page--privacy');
  });
});

