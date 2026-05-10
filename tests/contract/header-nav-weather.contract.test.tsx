import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { AppHeaderNav } from '../../src/features/navigation/components/AppHeaderNav';

const renderHeader = () =>
  render(
    <BrowserRouter>
      <AppHeaderNav />
    </BrowserRouter>
  );

describe('Header Navigation to Weather (Contract Test)', () => {
  it('renders a Weather disclosure trigger with Phoenix and Flagstaff options', async () => {
    const user = userEvent.setup();
    renderHeader();

    const weatherTrigger = screen.getByRole('button', { name: 'Weather' });
    expect(weatherTrigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(weatherTrigger);

    expect(weatherTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Phoenix' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Flagstaff' })).toBeVisible();
  });

  it('keeps the trigger active on city routes and closes after selection', async () => {
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole('button', { name: 'Weather' }));
    await user.click(screen.getByRole('link', { name: 'Phoenix' }));

    expect(window.location.pathname).toBe('/weather/phoenix');
    expect(screen.getByRole('button', { name: 'Weather' })).toHaveClass('app-header-nav__link--active');
    expect(screen.queryByRole('link', { name: 'Flagstaff' })).not.toBeInTheDocument();
  });
});

export {};

