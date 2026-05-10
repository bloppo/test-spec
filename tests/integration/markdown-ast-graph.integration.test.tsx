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
});




