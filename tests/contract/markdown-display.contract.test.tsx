import { render, screen, act, within, fireEvent } from '@testing-library/react';
import { vi, beforeEach, afterEach } from 'vitest';
import { MarkdownInspectorPage } from '../../src/features/markdown/pages/MarkdownInspectorPage';

describe('Markdown Display (Contract Test)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the input textarea and preview article on /markdown', () => {
    render(<MarkdownInspectorPage />);

    expect(screen.getByLabelText(/markdown input/i)).toBeVisible();
    expect(screen.getByRole('article', { name: /preview/i })).toBeVisible();
    expect(screen.getByRole('region', { name: /ast graph/i })).toBeVisible();
  });

  it('updates the preview when markdown is typed after debounce', () => {
    render(<MarkdownInspectorPage />);

    const textarea = screen.getByLabelText(/markdown input/i);

    act(() => {
      fireEvent.change(textarea, { target: { value: '# Hello' } });
      vi.advanceTimersByTime(300);
    });

    const preview = screen.getByRole('article', { name: /preview/i });
    expect(within(preview).getByRole('heading', { level: 1 })).toBeVisible();
    expect(screen.getByTestId('markdown-ast-graph-canvas')).toBeVisible();
  });

  it('keeps graph panel in empty state until debounced input is applied', () => {
    render(<MarkdownInspectorPage />);

    const textarea = screen.getByLabelText(/markdown input/i);

    act(() => {
      fireEvent.change(textarea, { target: { value: '# Graph me' } });
      vi.advanceTimersByTime(250);
    });

    expect(screen.getByRole('status')).toHaveTextContent(/enter markdown to render its ast graph/i);

    act(() => {
      vi.advanceTimersByTime(50);
    });

    expect(screen.getByTestId('markdown-ast-graph-canvas')).toBeVisible();
  });

  it('shows error alert with role="note" when malformed markdown is entered', () => {
    render(<MarkdownInspectorPage />);

    const textarea = screen.getByLabelText(/markdown input/i);

    act(() => {
      fireEvent.change(textarea, { target: { value: '```\nunclosed code fence' } });
      vi.advanceTimersByTime(300);
    });

    expect(screen.getByRole('note')).toBeVisible();
  });

  it('applies the preview--has-errors CSS class on the preview container when errors exist', () => {
    render(<MarkdownInspectorPage />);

    const textarea = screen.getByLabelText(/markdown input/i);

    act(() => {
      fireEvent.change(textarea, { target: { value: '```\nunclosed' } });
      vi.advanceTimersByTime(300);
    });

    expect(screen.getByRole('article', { name: /preview/i })).toHaveClass('preview--has-errors');
  });

  it('hides the error alert when the dismiss button is clicked', () => {
    render(<MarkdownInspectorPage />);

    const textarea = screen.getByLabelText(/markdown input/i);

    act(() => {
      fireEvent.change(textarea, { target: { value: '```\nunclosed' } });
      vi.advanceTimersByTime(300);
    });

    expect(screen.getByRole('note')).toBeVisible();

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /dismiss/i }));
    });

    expect(screen.queryByRole('note')).not.toBeInTheDocument();
  });

  it('renders node details panel and supports clear-selection control state', () => {
    render(<MarkdownInspectorPage />);

    const textarea = screen.getByLabelText(/markdown input/i);

    act(() => {
      fireEvent.change(textarea, { target: { value: '# Hello' } });
      vi.advanceTimersByTime(300);
    });

    expect(screen.getByRole('complementary', { name: /node details/i })).toBeVisible();
    expect(screen.getByText(/select a node to inspect ast details/i)).toBeVisible();
  });

  it('shows selected node details and clear-selection control when an AST node is selected', () => {
    render(<MarkdownInspectorPage />);

    const textarea = screen.getByLabelText(/markdown input/i);

    act(() => {
      fireEvent.change(textarea, { target: { value: '# Hello' } });
      vi.advanceTimersByTime(300);
    });

    const graphNode = screen.getByTestId('rf__node-0');

    act(() => {
      fireEvent.click(graphNode);
    });

    expect(screen.getByRole('button', { name: /clear selected node/i })).toBeVisible();
    expect(screen.getByText(/^heading$/i)).toBeVisible();

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: /clear selected node/i }));
    });

    expect(screen.getByText(/select a node to inspect ast details/i)).toBeVisible();
  });
});

export {};






