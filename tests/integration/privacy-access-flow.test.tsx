import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('Privacy Access Flow (Integration Test)', () => {
  it('should allow user to navigate from Notes to Privacy and display content', async () => {
    const user = userEvent.setup();

    renderNotesWorkspace({ route: NAVIGATION_ROUTES.NOTES });

    // User starts on Notes page
    expect(screen.getByRole('heading', { name: /notes/i })).toBeInTheDocument();

    // User navigates via header link to Privacy
    const privacyLink = screen.getByRole('link', { name: /privacy policy/i });
    await user.click(privacyLink);

    // Privacy page should now be displayed
    const privacyHeading = screen.getByRole('heading', { name: /privacy policy/i });
    expect(privacyHeading).toBeInTheDocument();
    expect(privacyLink).toHaveClass('app-header-nav__link--active');
  });

  it('should preserve Privacy content when directly accessing the route', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.PRIVACY });

    const privacyHeading = screen.getByRole('heading', { name: /privacy policy/i });
    expect(privacyHeading).toBeInTheDocument();

    // Verify content persists by checking header is still visible
    const privacyLink = screen.getByRole('link', { name: /privacy policy/i });
    expect(privacyLink).toHaveClass('app-header-nav__link--active');
  });
});

