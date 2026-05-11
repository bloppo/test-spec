import { act, fireEvent, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';

describe('Integration: markdown ast graph', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders heading, paragraph, and list nodes after debounced parse refresh', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);

    act(() => {
      fireEvent.change(textarea, {
        target: {
          value: '# Title\n\nParagraph text\n\n- First\n- Second',
        },
      });
      vi.advanceTimersByTime(300);
    });

    const graph = screen.getByRole('region', { name: /ast graph/i });
    expect(graph).toBeVisible();
    expect(within(graph).getByText('AST Graph')).toBeVisible();
    expect(screen.getByTestId('markdown-ast-graph-canvas')).toBeVisible();
  });

  it('returns to empty graph state when markdown input is cleared', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);

    act(() => {
      fireEvent.change(textarea, { target: { value: '# Present' } });
      vi.advanceTimersByTime(300);
    });

    expect(screen.queryByRole('status')).toBeNull();

    act(() => {
      fireEvent.change(textarea, { target: { value: '' } });
      vi.advanceTimersByTime(300);
    });

    expect(screen.getByRole('status')).toHaveTextContent(/enter markdown to render its ast graph/i);
  });

  it('keeps markdown editor value unchanged while node details actions run', async () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);

    act(() => {
      fireEvent.change(textarea, {
        target: {
          value: '# Title\n\n- First item',
        },
      });
      vi.advanceTimersByTime(300);
    });

    fireEvent.click(screen.getByTestId('rf__node-0'));
    expect(screen.getByRole('button', { name: /clear selected node/i })).toBeVisible();

    fireEvent.click(screen.getByRole('button', { name: /clear selected node/i }));
    expect(screen.getByText(/select a node to inspect ast details/i)).toBeVisible();

    expect(screen.getByRole('region', { name: /ast graph/i })).toBeVisible();
    expect(textarea).toHaveValue('# Title\n\n- First item');
  });

  it('renders pan/zoom controls for viewport interactions in read-only mode', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);

    act(() => {
      fireEvent.change(textarea, { target: { value: '# Controls' } });
      vi.advanceTimersByTime(300);
    });

    expect(screen.getByLabelText(/zoom in/i)).toBeVisible();
    expect(screen.getByLabelText(/zoom out/i)).toBeVisible();
    expect(screen.getByLabelText(/fit view/i)).toBeVisible();
    expect(screen.queryByLabelText(/delete/i)).not.toBeInTheDocument();
  });

  // ── T009: US1 — Expand action and selection preserved on expand (FR-014..FR-016, IC-004) ──

  it('[T009] expand graph action switches page to full-page graph workspace (FR-014, IC-004)', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /expand graph/i }));
    });

    expect(screen.getByRole('region', { name: /ast graph/i })).toBeVisible();
    expect(screen.getByRole('button', { name: /return to standard/i })).toBeVisible();
    expect(screen.queryByLabelText(/markdown input/i)).not.toBeInTheDocument();
  });

  it('[T009] selected node is preserved when switching from standard to expanded mode (FR-016, IC-004)', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);
    act(() => {
      fireEvent.change(textarea, { target: { value: '# Title' } });
      vi.advanceTimersByTime(300);
    });

    fireEvent.click(screen.getByTestId('rf__node-0'));
    expect(screen.getByRole('button', { name: /clear selected node/i })).toBeVisible();

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /expand graph/i }));
    });

    // Selection and node details must still be visible in expanded mode
    expect(screen.getByRole('button', { name: /clear selected node/i })).toBeVisible();
    expect(screen.getByRole('region', { name: /ast graph/i })).toBeVisible();
  });

  // ── T015: US2 — Return action and repeated-toggle stability (FR-017..FR-020, IC-004, IC-005) ──

  it('[T015] return action restores standard layout with editor and preview (FR-017, FR-018)', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /expand graph/i }));
    });
    expect(screen.queryByLabelText(/markdown input/i)).not.toBeInTheDocument();

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /return to standard/i }));
    });

    expect(screen.getByLabelText(/markdown input/i)).toBeVisible();
    expect(screen.getByRole('article', { name: /preview/i })).toBeVisible();
    expect(screen.getByRole('region', { name: /ast graph/i })).toBeVisible();
  });

  it('[T015] repeated expand and return cycles produce no duplicate controls or stale state (FR-019, FR-020)', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    for (let i = 0; i < 3; i++) {
      act(() => {
        fireEvent.click(screen.getByRole('button', { name: /expand graph/i }));
      });
      expect(screen.getAllByRole('button', { name: /return to standard/i })).toHaveLength(1);
      expect(screen.queryByRole('button', { name: /expand graph/i })).not.toBeInTheDocument();

      act(() => {
        fireEvent.click(screen.getByRole('button', { name: /return to standard/i }));
      });
      expect(screen.getAllByRole('button', { name: /expand graph/i })).toHaveLength(1);
      expect(screen.queryByRole('button', { name: /return to standard/i })).not.toBeInTheDocument();
    }
  });

  // ── T022: US3 — Dual-view graph interaction parity (FR-005..FR-008, FR-016, FR-019, IC-003) ──

  it('[T022] node selection works in expanded mode (FR-007, IC-003, IC-002)', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);
    act(() => {
      fireEvent.change(textarea, { target: { value: '# Title' } });
      vi.advanceTimersByTime(300);
    });

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /expand graph/i }));
    });

    // Graph is still rendered and interactive in expanded mode
    expect(screen.getByTestId('markdown-ast-graph-canvas')).toBeVisible();
    fireEvent.click(screen.getByTestId('rf__node-0'));
    expect(screen.getByRole('button', { name: /clear selected node/i })).toBeVisible();
  });

  it('[T022] ast graph and node details remain usable in both standard and expanded views (IC-002, IC-003)', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);
    act(() => {
      fireEvent.change(textarea, { target: { value: '# Title' } });
      vi.advanceTimersByTime(300);
    });

    // Standard mode: select a node
    fireEvent.click(screen.getByTestId('rf__node-0'));
    expect(screen.getByRole('complementary', { name: /node details/i })).toBeVisible();

    // Expand mode: node details still present
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /expand graph/i }));
    });
    expect(screen.getByRole('complementary', { name: /node details/i })).toBeVisible();

    // Return: node details still accessible
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /return to standard/i }));
    });
    expect(screen.getByRole('complementary', { name: /node details/i })).toBeVisible();
  });

  it('[T017/T027] Arrow and Home/End keys pan the focused graph viewport in standard and expanded layouts (FR-021..FR-023)', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const viewport = screen.getByTestId('markdown-ast-graph-viewport');
    act(() => {
      viewport.focus();
      fireEvent.keyDown(viewport, { key: 'ArrowDown' });
      fireEvent.keyDown(viewport, { key: 'ArrowRight' });
      fireEvent.keyDown(viewport, { key: 'Home' });
      fireEvent.keyDown(viewport, { key: 'End' });
    });

    expect(Number(viewport.getAttribute('data-viewport-x'))).toBeGreaterThan(0);
    expect(Number(viewport.getAttribute('data-viewport-y'))).toBeGreaterThan(0);

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /expand graph/i }));
    });

    const expandedViewport = screen.getByTestId('markdown-ast-graph-viewport');
    act(() => {
      expandedViewport.focus();
      fireEvent.keyDown(expandedViewport, { key: 'ArrowUp' });
      fireEvent.keyDown(expandedViewport, { key: 'Home' });
    });

    expect(Number(expandedViewport.getAttribute('data-viewport-y'))).toBeLessThanOrEqual(0);
  });

  it('[T027] keyboard graph navigation never mutates markdown text (FR-024)', () => {
    renderNotesWorkspace({ route: NAVIGATION_ROUTES.MARKDOWN });

    const textarea = screen.getByLabelText(/markdown input/i);
    act(() => {
      fireEvent.change(textarea, { target: { value: '# Keyboard safe' } });
      vi.advanceTimersByTime(300);
    });

    const viewport = screen.getByTestId('markdown-ast-graph-viewport');
    act(() => {
      viewport.focus();
      fireEvent.keyDown(viewport, { key: 'ArrowDown' });
      fireEvent.keyDown(viewport, { key: 'ArrowLeft' });
      fireEvent.keyDown(viewport, { key: 'End' });
    });

    expect(screen.getByLabelText(/markdown input/i)).toHaveValue('# Keyboard safe');
  });
});


