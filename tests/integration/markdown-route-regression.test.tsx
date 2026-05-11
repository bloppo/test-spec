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

  // ── T016: US2 — Return restores standard layout; no content loss (FR-017, FR-018, FR-013) ──

  it('[T016] return from expanded mode preserves markdown content exactly (FR-013, FR-018, IC-005)', () => {
    vi.useFakeTimers();
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);
    const expected = '# Preserved\n\nContent must survive the cycle.';

    act(() => {
      fireEvent.change(textarea, { target: { value: expected } });
      vi.advanceTimersByTime(300);
    });

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /expand graph/i }));
    });
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /return to standard/i }));
    });

    expect(screen.getByLabelText(/markdown input/i)).toHaveValue(expected);
    vi.useRealTimers();
  });

  it('[T016] standard layout defaults on load with no auto-expand and editor visible (FR-010, FR-013)', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    expect(screen.getByLabelText(/markdown input/i)).toBeVisible();
    expect(screen.queryByRole('button', { name: /return to standard/i })).not.toBeInTheDocument();
  });

  // ── T030: US4 — Editor and preview unaffected by view mode; malformed safe in both views ──

  it('[T030] editor and preview are unaffected when switching view modes (FR-013, IC-001, IC-005)', () => {
    vi.useFakeTimers();
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);
    act(() => {
      fireEvent.change(textarea, { target: { value: '# Test content' } });
      vi.advanceTimersByTime(300);
    });

    const previewBefore = screen.getByRole('article', { name: /preview/i });
    expect(previewBefore).toBeVisible();

    // Expand and immediately return
    act(() => { fireEvent.click(screen.getByRole('button', { name: /expand graph/i })); });
    act(() => { fireEvent.click(screen.getByRole('button', { name: /return to standard/i })); });

    // Editor and preview are restored and match original content
    expect(screen.getByLabelText(/markdown input/i)).toHaveValue('# Test content');
    expect(screen.getByRole('article', { name: /preview/i })).toBeVisible();
    vi.useRealTimers();
  });

  it('[T030] malformed markdown is safe in both standard and expanded views (FR-009, IC-001)', () => {
    vi.useFakeTimers();
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);
    act(() => {
      fireEvent.change(textarea, { target: { value: '```\nunclosed fence' } });
      vi.advanceTimersByTime(300);
    });

    // Standard: error shown, graph still visible
    expect(screen.getByRole('note')).toBeVisible();
    expect(screen.getByRole('region', { name: /ast graph/i })).toBeVisible();

    // Expand: still no crash, graph visible
    act(() => { fireEvent.click(screen.getByRole('button', { name: /expand graph/i })); });
    expect(screen.getByRole('region', { name: /ast graph/i })).toBeVisible();
    expect(screen.getByRole('button', { name: /return to standard/i })).toBeVisible();

    // Return: page recovers
    act(() => { fireEvent.click(screen.getByRole('button', { name: /return to standard/i })); });
    expect(screen.getByLabelText(/markdown input/i)).toBeVisible();
    vi.useRealTimers();
  });

  it('[T026] Arrow/Home/End keys in the editor do not trigger focused-graph navigation behavior (FR-024)', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);
    const viewport = screen.getByTestId('markdown-ast-graph-viewport');

    expect(viewport.getAttribute('data-viewport-y')).toBe('0');

    fireEvent.focus(textarea);
    fireEvent.keyDown(textarea, { key: 'ArrowDown' });
    fireEvent.keyDown(textarea, { key: 'Home' });
    fireEvent.keyDown(textarea, { key: 'End' });

    expect(viewport.getAttribute('data-viewport-y')).toBe('0');
  });
});

export {};


