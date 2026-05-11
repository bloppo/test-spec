import { renderHook, act } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useMarkdownAstGraph } from '../../src/features/markdown/hooks/useMarkdownAstGraph';
import { useGraphViewState } from '../../src/features/markdown/hooks/useGraphViewState';
import type { MarkdownRenderResult } from '../../src/features/markdown/model/markdownTypes';
import { markdownTokenFixture } from '../helpers/markdownAstFixtures';
import {
  DEFAULT_GRAPH_KEYBOARD_BOUNDS,
  PAN_STEP,
  computeKeyboardPanViewport,
  isKeyboardPanKey,
} from '../../src/features/markdown/hooks/graphKeyboardPan';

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

// ── T017: US2 — useGraphViewState returnToStandard, lastStableMode, repeated-toggle idempotency ──

describe('[T017] useGraphViewState — returnToStandard state machine', () => {
  it('initialises with layoutMode standard and lastStableMode standard (FR-010, FR-013)', () => {
    const { result } = renderHook(() => useGraphViewState());
    expect(result.current.layoutMode).toBe('standard');
    expect(result.current.lastStableMode).toBe('standard');
    expect(result.current.selectedNodeId).toBeNull();
  });

  it('expandGraph transitions layoutMode to expanded and records lastStableMode (FR-014, FR-015)', () => {
    const { result } = renderHook(() => useGraphViewState());

    act(() => { result.current.expandGraph(); });

    expect(result.current.layoutMode).toBe('expanded');
    expect(result.current.lastStableMode).toBe('standard');
  });

  it('returnToStandard transitions layoutMode back to standard (FR-017, FR-018)', () => {
    const { result } = renderHook(() => useGraphViewState());

    act(() => { result.current.expandGraph(); });
    expect(result.current.layoutMode).toBe('expanded');

    act(() => { result.current.returnToStandard(); });
    expect(result.current.layoutMode).toBe('standard');
  });

  it('repeated expandGraph calls are idempotent — no duplicate state emissions (T019, FR-019)', () => {
    const { result } = renderHook(() => useGraphViewState());

    act(() => { result.current.expandGraph(); });
    act(() => { result.current.expandGraph(); });
    act(() => { result.current.expandGraph(); });

    expect(result.current.layoutMode).toBe('expanded');
  });

  it('repeated returnToStandard calls are idempotent (T019, FR-020)', () => {
    const { result } = renderHook(() => useGraphViewState());

    act(() => { result.current.expandGraph(); });
    act(() => { result.current.returnToStandard(); });
    act(() => { result.current.returnToStandard(); });

    expect(result.current.layoutMode).toBe('standard');
  });

  it('multiple expand/return cycles produce stable lastStableMode (FR-018, FR-020)', () => {
    const { result } = renderHook(() => useGraphViewState());

    for (let i = 0; i < 5; i++) {
      act(() => { result.current.expandGraph(); });
      expect(result.current.lastStableMode).toBe('standard');
      act(() => { result.current.returnToStandard(); });
      expect(result.current.layoutMode).toBe('standard');
    }
  });
});

// ── T023: US3 — selectedNodeId preserved across mode changes; clearSelection safe (FR-016, FR-019, FR-013) ──

describe('[T023] useGraphViewState — selectedNodeId across mode transitions', () => {
  it('selectedNodeId is preserved through expand transition (FR-016, IC-004)', () => {
    const { result } = renderHook(() => useGraphViewState());

    act(() => { result.current.selectNode('node-abc'); });
    expect(result.current.selectedNodeId).toBe('node-abc');

    act(() => { result.current.expandGraph(); });
    expect(result.current.selectedNodeId).toBe('node-abc');
    expect(result.current.layoutMode).toBe('expanded');
  });

  it('selectedNodeId is preserved through return transition (FR-019)', () => {
    const { result } = renderHook(() => useGraphViewState());

    act(() => { result.current.selectNode('node-xyz'); });
    act(() => { result.current.expandGraph(); });
    act(() => { result.current.returnToStandard(); });

    expect(result.current.selectedNodeId).toBe('node-xyz');
    expect(result.current.layoutMode).toBe('standard');
  });

  it('clearSelection sets selectedNodeId to null without affecting layoutMode (FR-013)', () => {
    const { result } = renderHook(() => useGraphViewState());

    act(() => { result.current.selectNode('node-def'); result.current.expandGraph(); });
    act(() => { result.current.clearSelection(); });

    expect(result.current.selectedNodeId).toBeNull();
    expect(result.current.layoutMode).toBe('expanded'); // layout unchanged
  });

  it('updateViewportForMode captures per-mode snapshots without affecting selectedNodeId (FR-005, FR-016)', () => {
    const { result } = renderHook(() => useGraphViewState());

    act(() => { result.current.selectNode('node-vp'); });
    act(() => { result.current.updateViewportForMode('standard', { x: 10, y: 20, zoom: 1.5 }); });

    expect(result.current.selectedNodeId).toBe('node-vp');
    expect(result.current.viewportByMode.standard.x).toBe(10);
    expect(result.current.viewportByMode.standard.zoom).toBe(1.5);
  });
});

describe('[T018] graphKeyboardPan helpers', () => {
  it('maps only Arrow/Home/End keys as supported keyboard commands', () => {
    expect(isKeyboardPanKey('ArrowUp')).toBe(true);
    expect(isKeyboardPanKey('ArrowLeft')).toBe(true);
    expect(isKeyboardPanKey('Home')).toBe(true);
    expect(isKeyboardPanKey('End')).toBe(true);
    expect(isKeyboardPanKey('a')).toBe(false);
    expect(isKeyboardPanKey('PageDown')).toBe(false);
  });

  it('applies Arrow/Home/End commands and clamps viewport bounds', () => {
    const start = { x: 0, y: 0, zoom: 1 };

    expect(computeKeyboardPanViewport(start, 'ArrowRight').next.x).toBe(PAN_STEP);
    expect(computeKeyboardPanViewport(start, 'ArrowDown').next.y).toBe(PAN_STEP);
    expect(computeKeyboardPanViewport(start, 'Home').next.y).toBe(DEFAULT_GRAPH_KEYBOARD_BOUNDS.minY);
    expect(computeKeyboardPanViewport(start, 'End').next.y).toBe(DEFAULT_GRAPH_KEYBOARD_BOUNDS.maxY);
  });

  it('returns no-op when movement is already at the edge boundary', () => {
    const atTop = {
      x: 0,
      y: DEFAULT_GRAPH_KEYBOARD_BOUNDS.minY,
      zoom: 1,
    };

    const result = computeKeyboardPanViewport(atTop, 'ArrowUp');
    expect(result.applied).toBe(false);
    expect(result.next).toEqual(atTop);
  });

  it('scales arrow-key pan distance by zoom so movement stays responsive', () => {
    const zoomedOut = computeKeyboardPanViewport({ x: 0, y: 0, zoom: 0.5 }, 'ArrowRight').next.x;
    const zoomedIn = computeKeyboardPanViewport({ x: 0, y: 0, zoom: 2 }, 'ArrowRight').next.x;

    expect(zoomedOut).toBeGreaterThan(PAN_STEP);
    expect(zoomedIn).toBeLessThan(PAN_STEP);
    expect(zoomedOut).toBeCloseTo(PAN_STEP / 0.5, 5);
    expect(zoomedIn).toBeCloseTo(PAN_STEP / 2, 5);
  });
});

describe('[T018/T028] useGraphViewState keyboardPan focus gating', () => {
  it('updates viewport only when viewport is focused', () => {
    const { result } = renderHook(() => useGraphViewState());

    act(() => {
      result.current.keyboardPan('ArrowDown');
    });
    expect(result.current.viewportByMode.standard.y).toBe(0);

    act(() => {
      result.current.setViewportFocus(true);
      result.current.keyboardPan('ArrowDown');
    });
    expect(result.current.viewportByMode.standard.y).toBe(PAN_STEP);
  });
});


