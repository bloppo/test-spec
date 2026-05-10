import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: weather route regression', () => {
  it('supports direct load and refresh on the canonical Phoenix weather route', () => {
    const { rerenderAtRoute } = renderNotesWorkspace({ route: '/weather/phoenix' });

    expect(screen.getByRole('heading', { name: /phoenix weather report/i })).toBeVisible();
    expect(screen.getByText('Phoenix, AZ')).toBeVisible();

    rerenderAtRoute('/weather/phoenix');

    expect(screen.getByRole('heading', { name: /phoenix weather report/i })).toBeVisible();
    expect(screen.getByText('Phoenix, AZ')).toBeVisible();
    expect(screen.getByRole('button', { name: 'Weather' })).toHaveClass('app-header-nav__link--active');
  });

  it('preserves existing route behavior while navigating across top-level pages', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/weather/phoenix' });

    await user.click(screen.getByRole('link', { name: 'Notes' }));
    expect(await screen.findByRole('button', { name: 'Save note' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(await screen.findByText(/about page coming in the next phase/i)).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Terms of Service' }));
    expect(await screen.findByRole('heading', { name: 'Terms of Service' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Privacy Policy' }));
    expect(await screen.findByRole('heading', { name: 'Privacy Policy' })).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Weather' }));
    await user.click(screen.getByRole('link', { name: 'Flagstaff' }));
    expect(await screen.findByRole('heading', { name: /flagstaff weather report/i })).toBeVisible();
  });
});
