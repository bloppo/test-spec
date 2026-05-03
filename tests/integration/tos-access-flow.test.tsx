import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('ToS Access Flow (Integration Test)', () => {
  it('should allow user to navigate from Notes to ToS and display content', async () => {
    const user = userEvent.setup();
    
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.NOTES });
    
    // User starts on Notes page
    expect(screen.getByRole('heading', { name: /notes/i })).toBeInTheDocument();
    
    // User navigates via header link to ToS
    const tosLink = screen.getByRole('link', { name: /terms of service/i });
    await user.click(tosLink);
    
    // ToS page should now be displayed
    const tosHeading = screen.getByRole('heading', { name: /terms of service/i });
    expect(tosHeading).toBeInTheDocument();
    expect(tosLink).toHaveClass('app-header-nav__link--active');
  });

  it('should preserve ToS content when directly accessing the route', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.TOS });
    
    const tosHeading = screen.getByRole('heading', { name: /terms of service/i });
    expect(tosHeading).toBeInTheDocument();
    
    // Verify content persists by checking header is still visible
    const tosLink = screen.getByRole('link', { name: /terms of service/i });
    expect(tosLink).toHaveClass('app-header-nav__link--active');
  });
});




