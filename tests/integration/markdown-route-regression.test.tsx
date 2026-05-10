import { act, fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: markdown route regression', () => {
  it('supports direct load on /markdown with empty input and empty preview', () => {
    const { rerenderAtRoute } = renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    expect(screen.getByRole('heading', { name: /mark down inspector/i })).toBeVisible();
    expect(screen.getByLabelText(/markdown input/i)).toHaveValue('');
    expect(screen.getByRole('region', { name: /ast graph/i })).toBeVisible();

    // Simulate browser refresh
    rerenderAtRoute(NAVIGATION_ROUTES.MARKDOWN);

    expect(screen.getByRole('heading', { name: /mark down inspector/i })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Markdown' })).toHaveClass(
      'app-header-nav__link--active'
    );
  });

  it('keeps preview parity and graph refresh in sync through debounced markdown updates', () => {
    vi.useFakeTimers();
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);

    fireEvent.change(textarea, { target: { value: '# Demo' } });
    expect(screen.queryByRole('heading', { level: 1, name: 'Demo' })).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(screen.getByRole('heading', { level: 1, name: 'Demo' })).toBeVisible();
    expect(screen.getByTestId('markdown-ast-graph-canvas')).toBeVisible();
    vi.useRealTimers();
  });

  it('preserves existing route behavior while /markdown is active', async () => {
    const user = userEvent.setup();
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    await user.click(screen.getByRole('link', { name: 'Notes' }));
    expect(await screen.findByRole('button', { name: 'Save note' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(await screen.findByText(/about page coming in the next phase/i)).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Terms of Service' }));
    expect(await screen.findByRole('heading', { name: 'Terms of Service' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Privacy Policy' }));
    expect(await screen.findByRole('heading', { name: 'Privacy Policy' })).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Weather' }));
    await user.click(screen.getByRole('link', { name: 'Phoenix' }));
    expect(await screen.findByRole('heading', { name: /phoenix weather report/i })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Markdown' }));
    expect(
      await screen.findByRole('heading', { name: /mark down inspector/i })
    ).toBeVisible();
  });

  it('resolves all existing top-level routes after /markdown is added', () => {
    const routeChecks: Array<[string, () => void]> = [
      ['/', () => expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible()],
      ['/about', () => expect(screen.getByText(/about page coming in the next phase/i)).toBeVisible()],
      ['/tos', () => expect(screen.getByRole('heading', { name: 'Terms of Service' })).toBeVisible()],
      ['/privacy', () => expect(screen.getByRole('heading', { name: 'Privacy Policy' })).toBeVisible()],
      ['/weather', () => expect(screen.getByRole('heading', { name: /phoenix weather report/i })).toBeVisible()],
    ];

    for (const [route, assertion] of routeChecks) {
      const { unmount } = renderNotesWorkspace({ route });
      assertion();
      unmount();
    }
  });

  it('keeps editor typing responsive while graph panel is mounted', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);
    fireEvent.change(textarea, { target: { value: 'fast typing check' } });

    expect(textarea).toHaveValue('fast typing check');
    expect(screen.getByRole('region', { name: /ast graph/i })).toBeVisible();
  });
});

export {};


