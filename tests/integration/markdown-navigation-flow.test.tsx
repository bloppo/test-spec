import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

const routes = ['/', '/about', '/tos', '/privacy', '/weather'] as const;

describe('Integration: markdown navigation flow', () => {
  it.each(routes)(
    'navigates from %s to Markdown Inspector and keeps the header visible',
    async (route) => {
      const user = userEvent.setup();
      renderNotesWorkspace({ route });

      await user.click(screen.getByRole('link', { name: 'Markdown' }));

      expect(
        await screen.findByRole('heading', { name: /mark down inspector/i })
      ).toBeVisible();
      expect(screen.getByRole('navigation', { name: 'Primary' })).toBeVisible();
      expect(screen.getByRole('link', { name: 'Markdown' })).toHaveClass(
        'app-header-nav__link--active'
      );
    }
  );
});

export {};
