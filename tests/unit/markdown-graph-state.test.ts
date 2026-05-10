import { renderHook, act } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useMarkdownAstGraph } from '../../src/features/markdown/hooks/useMarkdownAstGraph';
import type { MarkdownRenderResult } from '../../src/features/markdown/model/markdownTypes';
import { markdownTokenFixture } from '../helpers/markdownAstFixtures';

const createParseResult = (tokens = markdownTokenFixture): MarkdownRenderResult => ({
  html: '<h1>Roadmap</h1>',
  hasErrors: false,
  errors: [],
  lexerTokens: tokens,
  parseMeta: {
    tokenCount: tokens.length,
    malformed: false,
    warningCount: 0,
  },
});

describe('useMarkdownAstGraph', () => {
  it('supports selecting and clearing selected node state', () => {
    const { result } = renderHook(() => useMarkdownAstGraph(createParseResult()));

    act(() => {
      result.current.selectNode('0');
    });

    expect(result.current.selectedNodeId).toBe('0');

    act(() => {
      result.current.clearSelection();
    });

    expect(result.current.selectedNodeId).toBeNull();
  });

  it('ignores invalid selection IDs safely', () => {
    const { result } = renderHook(() => useMarkdownAstGraph(createParseResult()));

    act(() => {
      result.current.selectNode('missing-node');
    });

    expect(result.current.selectedNodeId).toBeNull();
  });

  it('derives node details for valid selected nodes', () => {
    const { result } = renderHook(() => useMarkdownAstGraph(createParseResult()));

    act(() => {
      result.current.selectNode('2');
    });

    expect(result.current.selectedNodeDetails).toMatchObject({
      nodeId: '2',
      type: 'list',
    });
  });

  it('tracks viewport updates from graph interactions', () => {
    const { result } = renderHook(() => useMarkdownAstGraph(createParseResult()));

    act(() => {
      result.current.updateViewport({ x: 20, y: -10, zoom: 1.3 });
    });

    expect(result.current.viewport).toEqual({ x: 20, y: -10, zoom: 1.3 });
  });
});

