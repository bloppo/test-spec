import { createElement } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { AppHeaderNav } from '../../src/features/navigation/components/AppHeaderNav';

const renderHeader = () =>
  render(createElement(BrowserRouter, null, createElement(AppHeaderNav)));

describe('weather dropdown state transitions', () => {
  it('opens with click and keeps open when tabbing out', async () => {
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole('button', { name: 'Weather' }));
    expect(screen.getByRole('link', { name: 'Phoenix' })).toBeVisible();

    await user.tab();
    expect(screen.getByRole('link', { name: 'Phoenix' })).toBeVisible();
  });

  it('closes on Escape and outside click', async () => {
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole('button', { name: 'Weather' }));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('link', { name: 'Phoenix' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Weather' }));
    await user.click(document.body);
    expect(screen.queryByRole('link', { name: 'Phoenix' })).not.toBeInTheDocument();
  });
});
