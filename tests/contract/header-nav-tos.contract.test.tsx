import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { AppHeaderNav } from '../../src/features/navigation/components/AppHeaderNav';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('Header Navigation to /tos (Contract Test)', () => {
  it('should have a Terms of Service link in the header', () => {
    render(
      <BrowserRouter>
        <AppHeaderNav />
      </BrowserRouter>
    );

    const tosLink = screen.getByRole('link', { name: /terms of service/i });
    expect(tosLink).toBeInTheDocument();
    expect(tosLink).toHaveAttribute('href', NAVIGATION_ROUTES.TOS);
  });

  it('should navigate to /tos when Terms of Service link is clicked', async () => {
    const user = userEvent.setup();

    render(
      <BrowserRouter>
        <AppHeaderNav />
      </BrowserRouter>
    );

    const tosLink = screen.getByRole('link', { name: /terms of service/i });
    expect(tosLink).not.toHaveClass('app-header-nav__link--active');

    await user.click(tosLink);

    // After click, the link should be active (NavLink automatically applies active class)
    expect(tosLink).toHaveClass('app-header-nav__link--active');
  });
});


