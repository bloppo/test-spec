/**
 * useGraphViewState — single source of truth for layout mode, node selection,
 * and per-mode viewport snapshots.
 *
 * Traceability: FR-001, FR-002, FR-003, FR-013..FR-020
 * Contract: IC-004 (View Mode), IC-003 (Node Interaction)
 * Spec: specs/009-markdown-ast-graph/contracts/markdown-ast-graph-contract.md
 */
import { useCallback, useRef, useState } from 'react';
import type { GraphKeyboardCommandKey, GraphViewportSnapshot } from '../model/markdownAstTypes';
import { computeKeyboardPanViewport } from './graphKeyboardPan';

type LayoutMode = 'standard' | 'expanded';

const makeSnapshot = (mode: LayoutMode): GraphViewportSnapshot => ({
  mode,
  x: 0,
  y: 0,
  zoom: 1,
  capturedAt: Date.now(),
});

export interface GraphViewStateReturn {
  /** FR-014, FR-017: current presentation mode (default: 'standard') */
  layoutMode: LayoutMode;
  /** FR-007, FR-016, FR-019: selected AST node id, null when nothing is selected */
  selectedNodeId: string | null;
  /** FR-016, FR-019: per-mode restorable viewport snapshots */
  viewportByMode: Record<LayoutMode, GraphViewportSnapshot>;
  /** FR-018: last stable mode used to restore viewport on return */
  lastStableMode: LayoutMode;
  /** FR-021..FR-024: graph viewport focus gate for keyboard navigation */
  isViewportFocused: boolean;
  /** FR-014, FR-015: expand from standard to full-page; no-op if already expanded */
  expandGraph: () => void;
  /** FR-017, FR-018: return from expanded to standard; no-op if already standard */
  returnToStandard: () => void;
  /** FR-006, FR-007, FR-016: select a node by id; null clears selection */
  selectNode: (nodeId: string | null) => void;
  /** FR-008, FR-013: clear node selection without mutating markdown content */
  clearSelection: () => void;
  /** FR-005, FR-016, FR-019: update the viewport snapshot for a specific mode */
  updateViewportForMode: (
    mode: LayoutMode,
    viewport: Pick<GraphViewportSnapshot, 'x' | 'y' | 'zoom'>
  ) => void;
  /** FR-021..FR-024: update viewport focus state */
  setViewportFocus: (focused: boolean) => void;
  /** FR-021..FR-024: applies Arrow/Home/End pan to active layout viewport when focused */
  keyboardPan: (key: GraphKeyboardCommandKey) => boolean;
}

/**
 * T005, T011, T018, T019, T024, T025
 * Implements the full expand/return state machine with per-mode viewport
 * snapshots and idempotent mode transitions (repeated-toggle guard).
 */
export const useGraphViewState = (): GraphViewStateReturn => {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('standard');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [lastStableMode, setLastStableMode] = useState<LayoutMode>('standard');
  const [isViewportFocused, setIsViewportFocused] = useState(false);
  const isViewportFocusedRef = useRef(false);
  const [viewportByMode, setViewportByMode] = useState<Record<LayoutMode, GraphViewportSnapshot>>({
    standard: makeSnapshot('standard'),
    expanded: makeSnapshot('expanded'),
  });

  // FR-014: Expand — idempotent; saves lastStableMode before transitioning (T019 repeated-toggle guard)
  const expandGraph = useCallback(() => {
    setLayoutMode((prev) => {
      if (prev === 'expanded') return prev;
      return 'expanded';
    });
    setLastStableMode('standard');
  }, []);

  // FR-017, FR-018: Return — idempotent; restores lastStableMode (T019 repeated-toggle guard)
  const returnToStandard = useCallback(() => {
    setLayoutMode((prev) => {
      if (prev === 'standard') return prev;
      return 'standard';
    });
    setLastStableMode('standard');
  }, []);

  // FR-006, FR-007, FR-016: Select a node by id (null clears selection)
  const selectNode = useCallback((nodeId: string | null) => {
    setSelectedNodeId(nodeId ?? null);
  }, []);

  // FR-008, FR-013: Clear selection — never mutates MarkdownDocument.rawContent
  const clearSelection = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  // FR-005, FR-016, FR-019: Capture viewport snapshot for the specified mode
  const updateViewportForMode = useCallback(
    (mode: LayoutMode, viewport: Pick<GraphViewportSnapshot, 'x' | 'y' | 'zoom'>) => {
      setViewportByMode((prev) => ({
        ...prev,
        [mode]: {
          mode,
          x: viewport.x,
          y: viewport.y,
          zoom: viewport.zoom,
          capturedAt: Date.now(),
        },
      }));
    },
    []
  );

  const setViewportFocus = useCallback((focused: boolean) => {
    isViewportFocusedRef.current = focused;
    setIsViewportFocused(focused);
  }, []);

  const keyboardPan = useCallback(
    (key: GraphKeyboardCommandKey) => {
      if (!isViewportFocusedRef.current) return false;

      let handled = false;
      setViewportByMode((prev) => {
        const activeViewport = prev[layoutMode];
        const { next, applied } = computeKeyboardPanViewport(activeViewport, key);
        handled = true;

        if (!applied) return prev;

        return {
          ...prev,
          [layoutMode]: {
            ...activeViewport,
            ...next,
            capturedAt: Date.now(),
          },
        };
      });

      return handled;
    },
    [layoutMode]
  );

  return {
    layoutMode,
    selectedNodeId,
    viewportByMode,
    lastStableMode,
    isViewportFocused,
    expandGraph,
    returnToStandard,
    selectNode,
    clearSelection,
    updateViewportForMode,
    setViewportFocus,
    keyboardPan,
  };
};

