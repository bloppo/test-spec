import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { AppHeaderNav } from '../../src/features/navigation/components/AppHeaderNav';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('Header Navigation to /privacy (Contract Test)', () => {
  it('should have a Privacy Policy link in the header', () => {
    render(
      <BrowserRouter>
        <AppHeaderNav />
      </BrowserRouter>
    );
    
    const privacyLink = screen.getByRole('link', { name: /privacy policy/i });
    expect(privacyLink).toBeInTheDocument();
    expect(privacyLink).toHaveAttribute('href', NAVIGATION_ROUTES.PRIVACY);
  });

  it('should navigate to /privacy when Privacy Policy link is clicked', async () => {
    const user = userEvent.setup();
    
    render(
      <BrowserRouter>
        <AppHeaderNav />
      </BrowserRouter>
    );
    
    const privacyLink = screen.getByRole('link', { name: /privacy policy/i });
    expect(privacyLink).not.toHaveClass('app-header-nav__link--active');
    
    await user.click(privacyLink);
    
    // After click, the link should be active
    expect(privacyLink).toHaveClass('app-header-nav__link--active');
  });
});

