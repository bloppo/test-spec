import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: navigation regression after weather dropdown', () => {
  it('keeps the existing top-level routes functional', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: '/' });

    expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible();
    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(await screen.findByText(/about page coming in the next phase/i)).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Terms of Service' }));
    expect(await screen.findByRole('heading', { name: 'Terms of Service' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Privacy Policy' }));
    expect(await screen.findByRole('heading', { name: 'Privacy Policy' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Markdown' }));
    expect(await screen.findByRole('heading', { name: /mark down inspector/i })).toBeVisible();
  });
});


