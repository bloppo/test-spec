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

describe('Weather dropdown contract', () => {
  it('renders a disclosure trigger with Phoenix and Flagstaff options', async () => {
    const user = userEvent.setup();
    renderHeader();

    const trigger = screen.getByRole('button', { name: 'Weather' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Phoenix' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Flagstaff' })).toBeVisible();
  });

  it('opens with keyboard activation and closes on city selection', async () => {
    const user = userEvent.setup();
    renderHeader();

    const trigger = screen.getByRole('button', { name: 'Weather' });
    trigger.focus();
    await user.keyboard('{Enter}');

    expect(screen.getByRole('link', { name: 'Phoenix' })).toBeVisible();
    await user.click(screen.getByRole('link', { name: 'Phoenix' }));
    expect(screen.queryByRole('link', { name: 'Phoenix' })).not.toBeInTheDocument();
  });

  it('stays open on Tab-out but closes on Escape and outside click', async () => {
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole('button', { name: 'Weather' }));
    await user.tab();
    expect(screen.getByRole('link', { name: 'Phoenix' })).toBeVisible();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('link', { name: 'Phoenix' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Weather' }));
    await user.click(document.body);
    expect(screen.queryByRole('link', { name: 'Phoenix' })).not.toBeInTheDocument();
  });
});

