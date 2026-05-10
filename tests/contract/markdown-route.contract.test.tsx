import { screen, act, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('Markdown Route Rendering (Contract Test)', () => {
  it('should render the Markdown Inspector page at /markdown inside the shared AppShell', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    expect(screen.getByText('Notes App')).toBeVisible();
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeVisible();
    expect(screen.getByRole('heading', { name: /mark down inspector/i })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Markdown' })).toHaveClass(
      'app-header-nav__link--active'
    );
    expect(screen.getByLabelText(/markdown input/i)).toBeVisible();
    expect(screen.getByRole('article', { name: /preview/i })).toBeVisible();
    expect(screen.getByRole('region', { name: /ast graph/i })).toBeVisible();
  });

  // ── T029: US4 — Default standard layout on load; no auto-expand; debounced graph update (FR-010, FR-004, FR-009) ──

  it('[T029] page loads in standard layout by default with no auto-expand (FR-010, FR-013, IC-005)', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    // Standard layout: editor and preview visible, no return button
    expect(screen.getByLabelText(/markdown input/i)).toBeVisible();
    expect(screen.getByRole('article', { name: /preview/i })).toBeVisible();
    expect(screen.queryByRole('button', { name: /return to standard/i })).not.toBeInTheDocument();
    // Expand control available but not activated
    expect(screen.getByRole('button', { name: /expand graph/i })).toBeVisible();
  });

  it('[T029] debounced graph update does not change layoutMode or auto-expand (FR-004, FR-009, FR-012)', () => {
    vi.useFakeTimers();
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);
    act(() => {
      fireEvent.change(textarea, { target: { value: '# No auto-expand' } });
      vi.advanceTimersByTime(300);
    });

    // After debounced graph update, still in standard mode
    expect(screen.getByLabelText(/markdown input/i)).toBeVisible();
    expect(screen.queryByRole('button', { name: /return to standard/i })).not.toBeInTheDocument();
    vi.useRealTimers();
  });
});

export {};
