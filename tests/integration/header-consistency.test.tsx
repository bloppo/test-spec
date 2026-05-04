import { screen } from '@testing-library/react';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

const routes = ['/', '/about', '/tos', '/privacy'];

describe('Integration: header consistency', () => {
  it.each(routes)('renders a consistent header with four links on %s', async (route) => {
    renderNotesWorkspace({ route });

    expect(screen.getByRole('navigation', { name: 'Primary' })).toHaveClass('app-header-nav');

    const notes = screen.getByRole('link', { name: 'Notes' });
    const about = screen.getByRole('link', { name: 'About' });
    const tos = screen.getByRole('link', { name: 'Terms of Service' });
    const privacy = screen.getByRole('link', { name: 'Privacy Policy' });

    expect(notes).toBeVisible();
    expect(about).toBeVisible();
    expect(tos).toBeVisible();
    expect(privacy).toBeVisible();

    expect(notes).toHaveAttribute('href', '/');
    expect(about).toHaveAttribute('href', '/about');
    expect(tos).toHaveAttribute('href', '/tos');
    expect(privacy).toHaveAttribute('href', '/privacy');
  });
});

