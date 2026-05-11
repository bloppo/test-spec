import {
  Background,
  Controls,
  ReactFlow,
  type Edge,
  type Node,
  type Viewport,
} from '@xyflow/react';
import type { GraphKeyboardCommandKey } from '../model/markdownAstTypes';
import { isKeyboardPanKey } from '../hooks/graphKeyboardPan';

interface MarkdownAstGraphProps {
  nodes: Node[];
  edges: Edge[];
  isEmpty: boolean;
  onNodeSelect: (nodeId: string) => void;
  onClearSelection: () => void;
  onViewportChange: (viewport: Viewport) => void;
  viewport: Viewport;
  onViewportFocusChange: (focused: boolean) => void;
  onKeyboardPan: (key: GraphKeyboardCommandKey) => boolean;
}

export const MarkdownAstGraph = ({
  nodes,
  edges,
  isEmpty,
  onNodeSelect,
  onClearSelection,
  onViewportChange,
  viewport,
  onViewportFocusChange,
  onKeyboardPan,
}: MarkdownAstGraphProps) => (
  <section className="markdown-ast-graph" aria-label="AST Graph">
    <header className="markdown-ast-graph__header">
      <h2>AST Graph</h2>
    </header>

    <div
      className="markdown-ast-graph__viewport"
      data-testid="markdown-ast-graph-viewport"
      tabIndex={0}
      onFocus={() => onViewportFocusChange(true)}
      onBlur={() => onViewportFocusChange(false)}
      onKeyDown={(event) => {
        if (!isKeyboardPanKey(event.key)) return;
        const handled = onKeyboardPan(event.key);
        if (!handled) return;
        event.preventDefault();
        event.stopPropagation();
      }}
      data-viewport-x={viewport.x}
      data-viewport-y={viewport.y}
      data-viewport-zoom={viewport.zoom}
    >
      {isEmpty ? (
        <p className="markdown-ast-graph__empty" role="status">
          Enter markdown to render its AST graph.
        </p>
      ) : (
        <div className="markdown-ast-graph__canvas" data-testid="markdown-ast-graph-canvas">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
            viewport={viewport}
            minZoom={0.2}
            maxZoom={2}
            nodesDraggable={false}
            nodesConnectable={false}
            elementsSelectable
            onNodeClick={(_, node) => onNodeSelect(node.id)}
            onPaneClick={onClearSelection}
            onMoveEnd={(_, nextViewport) => onViewportChange(nextViewport)}
            proOptions={{ hideAttribution: true }}
          >
            <Background />
            <Controls showInteractive={false} />
          </ReactFlow>
        </div>
      )}
    </div>
  </section>
);


