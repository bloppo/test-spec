import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

const routes = ['/', '/about', '/tos', '/privacy'] as const;

describe('Integration: weather navigation flow', () => {
  it.each(routes)('navigates from %s to Weather and keeps the header visible', async (route) => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route });

    await user.click(screen.getByRole('link', { name: 'Weather' }));

    expect(await screen.findByRole('heading', { name: /weather report/i })).toBeVisible();
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Weather' })).toHaveClass('app-header-nav__link--active');
  });
});
