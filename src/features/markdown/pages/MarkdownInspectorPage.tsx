/**
 * MarkdownInspectorPage — page-level orchestration for the markdown workspace.
 *
 * Traceability: FR-001..FR-020
 * Contracts: IC-001..IC-005
 * Spec: specs/009-markdown-ast-graph/contracts/markdown-ast-graph-contract.md
 *
 * T007: useGraphViewState is the single source of truth for layoutMode,
 *   selectedNodeId, and viewportByMode; threaded as props to graph components.
 * T013: GraphWorkspaceWrapper wraps MarkdownAstGraph + MarkdownNodeDetails;
 *   editor and preview panels are conditionally suppressed in expanded mode.
 * T021: MarkdownDocument.rawContent lives in rawContent state (never mutated
 *   by view-mode transitions, selection, or graph interactions).
 * T031: page initialises with layoutMode 'standard' (GraphLayoutMode.isDefault: true);
 *   no auto-expand trigger on mount.
 * T032: debounced graph update does not reset layoutMode or selectedNodeId.
 * T033: MarkdownAstGraph renders safe empty/partial state for malformed input.
 */
import { useState, useEffect, useRef, useCallback } from 'react';
import { MarkdownEditor } from '../components/MarkdownEditor';
import { MarkdownPreview } from '../components/MarkdownPreview';
import { MarkdownAstGraph } from '../components/MarkdownAstGraph';
import { MarkdownNodeDetails } from '../components/MarkdownNodeDetails';
import { GraphWorkspaceWrapper } from '../components/GraphWorkspaceWrapper';
import { useDebounce } from '../hooks/useDebounce';
import { useMarkdownParser } from '../hooks/useMarkdownParser';
import { useMarkdownAstGraph } from '../hooks/useMarkdownAstGraph';
import { useGraphViewState } from '../hooks/useGraphViewState';

export const MarkdownInspectorPage = () => {
  // T021, T031: rawContent is the sole source of truth for markdown text.
  // View-mode changes never mutate this value.
  const [rawContent, setRawContent] = useState('');
  const [dismissed, setDismissed] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const debouncedContent = useDebounce(rawContent, 300);
  const parseResult = useMarkdownParser(debouncedContent);

  // T007: useGraphViewState is the single source of truth for layoutMode,
  // selectedNodeId, and viewportByMode (initialises with layoutMode: 'standard').
  const viewState = useGraphViewState();

  // T007, T032: useMarkdownAstGraph receives controlledSelectedNodeId from viewState
  // so node highlighting and selectedNodeDetails reflect viewState as SoT.
  // Debounced content changes only update the graph model — layoutMode and
  // selectedNodeId are not reset (T032).
  const graphState = useMarkdownAstGraph(parseResult, viewState.selectedNodeId);

  // T025: null-safe preservation — if the selected node no longer exists after
  // a graph refresh, clear the selection without mutating rawContent.
  useEffect(() => {
    if (viewState.selectedNodeId !== null && !graphState.nodeMap.has(viewState.selectedNodeId)) {
      viewState.clearSelection();
    }
  }, [graphState.nodeMap, viewState.selectedNodeId, viewState.clearSelection]);

  // Reset dismissed state when a new (different) set of errors appears
  const prevErrorKeyRef = useRef<string>('');
  useEffect(() => {
    if (parseResult.hasErrors) {
      const errorKey = parseResult.errors.map((e) => e.message).join('|');
      if (errorKey !== prevErrorKeyRef.current) {
        setDismissed(false);
        prevErrorKeyRef.current = errorKey;
      }
    } else {
      prevErrorKeyRef.current = '';
    }
  }, [parseResult.hasErrors, parseResult.errors]);

  const handleDismiss = useCallback(() => {
    setDismissed(true);
    textareaRef.current?.focus();
  }, []);

  const isExpanded = viewState.layoutMode === 'expanded';

  return (
    <main
      className={`markdown-inspector${isExpanded ? ' markdown-inspector--expanded' : ''}`}
      aria-labelledby="markdown-inspector-title"
    >
      <h1 id="markdown-inspector-title">Mark Down Inspector</h1>
      <div className="markdown-inspector__layout">
        {/* T013: editor and preview panels suppressed in expanded mode (FR-015) */}
        {!isExpanded && (
          <div className="markdown-editor-col">
            <MarkdownEditor
              value={rawContent}
              onChange={setRawContent}
              textareaRef={textareaRef}
            />
          </div>
        )}
        {!isExpanded && (
          <div className="markdown-preview-col">
            <MarkdownPreview
              html={parseResult.html}
              hasErrors={parseResult.hasErrors}
              errors={parseResult.errors}
              dismissed={dismissed}
              onDismiss={handleDismiss}
            />
          </div>
        )}

        {/* T013: GraphWorkspaceWrapper always rendered; fills full width in expanded mode */}
        <div className="markdown-graph-col">
          {/*
           * T010, T012, T014, T020:
           *   GraphWorkspaceWrapper renders Expand XOR Return button (mutual-exclusion guard).
           *   onExpand dispatches viewState.expandGraph (FR-014, FR-015).
           *   onReturn dispatches viewState.returnToStandard (FR-017, FR-018).
           */}
          <GraphWorkspaceWrapper
            layoutMode={viewState.layoutMode}
            onExpand={viewState.expandGraph}
            onReturn={viewState.returnToStandard}
          >
            {/*
             * T026, T028: MarkdownAstGraph forwards node-click and pane-click
             * to viewState (SoT) actions; viewport change captured per-mode (T024).
             * T033: isEmpty + safe fallback ensure no crash on malformed input.
             */}
            <MarkdownAstGraph
              nodes={graphState.nodes}
              edges={graphState.edges}
              isEmpty={graphState.isEmpty}
              onNodeSelect={viewState.selectNode}
              onClearSelection={viewState.clearSelection}
              viewport={viewState.viewportByMode[viewState.layoutMode]}
              onViewportChange={(vp) =>
                viewState.updateViewportForMode(viewState.layoutMode, vp)
              }
              onViewportFocusChange={viewState.setViewportFocus}
              onKeyboardPan={viewState.keyboardPan}
            />
            {/* T027: NodeDetails panel available in both standard and expanded modes */}
            <MarkdownNodeDetails
              details={graphState.selectedNodeDetails}
              onClearSelection={viewState.clearSelection}
            />
          </GraphWorkspaceWrapper>
        </div>
      </div>
    </main>
  );
};


