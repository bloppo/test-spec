import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: weather route regression', () => {
  it('supports direct load and refresh on /weather', () => {
    const { rerenderAtRoute } = renderNotesWorkspace({ route: NAVIGATION_ROUTES.WEATHER });

    expect(screen.getByRole('heading', { name: /weather report/i })).toBeVisible();
    expect(screen.getByText('Seattle, WA')).toBeVisible();

    rerenderAtRoute(NAVIGATION_ROUTES.WEATHER);

    expect(screen.getByRole('heading', { name: /weather report/i })).toBeVisible();
    expect(screen.getByText('Seattle, WA')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Weather' })).toHaveClass('app-header-nav__link--active');
  });

  it('preserves existing route behavior while navigating across top-level pages', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.WEATHER });

    await user.click(screen.getByRole('link', { name: 'Notes' }));
    expect(await screen.findByRole('button', { name: 'Save note' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(await screen.findByText(/about page coming in the next phase/i)).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Terms of Service' }));
    expect(await screen.findByRole('heading', { name: 'Terms of Service' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Privacy Policy' }));
    expect(await screen.findByRole('heading', { name: 'Privacy Policy' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Weather' }));
    expect(await screen.findByRole('heading', { name: /weather report/i })).toBeVisible();
  });
});
