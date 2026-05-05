import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { AppHeaderNav } from '../../src/features/navigation/components/AppHeaderNav';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('Header Navigation to /weather (Contract Test)', () => {
  it('should have a Weather link in the header', () => {
    render(
      <BrowserRouter>
        <AppHeaderNav />
      </BrowserRouter>
    );

    const weatherLink = screen.getByRole('link', { name: 'Weather' });
    expect(weatherLink).toBeInTheDocument();
    expect(weatherLink).toHaveAttribute('href', NAVIGATION_ROUTES.WEATHER);
  });

  it('should navigate to /weather when Weather link is clicked', async () => {
    const user = userEvent.setup();

    render(
      <BrowserRouter>
        <AppHeaderNav />
      </BrowserRouter>
    );

    const weatherLink = screen.getByRole('link', { name: 'Weather' });
    expect(weatherLink).not.toHaveClass('app-header-nav__link--active');

    await user.click(weatherLink);

    expect(weatherLink).toHaveClass('app-header-nav__link--active');
    expect(screen.getByRole('link', { name: 'Notes' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'About' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Terms of Service' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
  });
});

export {};