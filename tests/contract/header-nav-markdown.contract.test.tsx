import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { AppHeaderNav } from '../../src/features/navigation/components/AppHeaderNav';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('Header Navigation to /markdown (Contract Test)', () => {
  it('should have a Markdown link in the header', () => {
    render(
      <BrowserRouter>
        <AppHeaderNav />
      </BrowserRouter>
    );

    const markdownLink = screen.getByRole('link', { name: 'Markdown' });
    expect(markdownLink).toBeInTheDocument();
    expect(markdownLink).toHaveAttribute('href', NAVIGATION_ROUTES.MARKDOWN);
  });

  it('should navigate to /markdown when Markdown link is clicked and apply active-state', async () => {
    const user = userEvent.setup();

    render(
      <BrowserRouter>
        <AppHeaderNav />
      </BrowserRouter>
    );

    const markdownLink = screen.getByRole('link', { name: 'Markdown' });
    expect(markdownLink).not.toHaveClass('app-header-nav__link--active');

    await user.click(markdownLink);

    expect(markdownLink).toHaveClass('app-header-nav__link--active');
  });

  it('should keep existing nav links visible when Markdown is active', async () => {
    const user = userEvent.setup();

    render(
      <BrowserRouter>
        <AppHeaderNav />
      </BrowserRouter>
    );

    await user.click(screen.getByRole('link', { name: 'Markdown' }));

    expect(screen.getByRole('link', { name: 'Notes' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'About' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Terms of Service' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Weather' })).toBeVisible();
  });
});

export {};


