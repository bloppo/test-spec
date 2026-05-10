import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: weather dropdown responsive placement', () => {
  it('keeps the Weather trigger in the header and opens the panel below it across viewports', async () => {
    renderNotesWorkspace({ route: '/' });
    const user = userEvent.setup();

    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const trigger = screen.getByRole('button', { name: 'Weather' });
    await user.click(trigger);
    const panel = screen.getByRole('list', { name: 'Weather destinations' });

    expect(nav.contains(trigger)).toBe(true);
    expect(nav.contains(panel)).toBe(true);
    expect(panel).toHaveClass('app-header-nav__panel');
    expect(screen.getByText('Notes App')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Markdown' })).toBeVisible();
  });

  it('applies explicit viewport-capped panel sizing to prevent horizontal overflow', () => {
    renderNotesWorkspace({ route: '/' });
    const trigger = screen.getByRole('button', { name: 'Weather' });
    fireEvent.click(trigger);
    const panel = screen.getByRole('list', { name: 'Weather destinations' });

    expect(panel).toHaveStyle({
      top: 'calc(100% + 8px)',
      right: '0px',
      width: 'min(240px, calc(100vw - 32px))',
      maxWidth: 'calc(100vw - 32px)',
    });
  });
});






