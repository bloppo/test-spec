import {
  Background,
  Controls,
  ReactFlow,
  type Edge,
  type Node,
  type Viewport,
} from '@xyflow/react';

interface MarkdownAstGraphProps {
  nodes: Node[];
  edges: Edge[];
  isEmpty: boolean;
  onNodeSelect: (nodeId: string) => void;
  onClearSelection: () => void;
  onViewportChange: (viewport: Viewport) => void;
}

export const MarkdownAstGraph = ({
  nodes,
  edges,
  isEmpty,
  onNodeSelect,
  onClearSelection,
  onViewportChange,
}: MarkdownAstGraphProps) => (
  <section className="markdown-ast-graph" aria-label="AST Graph">
    <header className="markdown-ast-graph__header">
      <h2>AST Graph</h2>
    </header>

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
          minZoom={0.2}
          maxZoom={2}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable
          onNodeClick={(_, node) => onNodeSelect(node.id)}
          onPaneClick={onClearSelection}
          onMoveEnd={(_, viewport) => onViewportChange(viewport)}
          proOptions={{ hideAttribution: true }}
        >
          <Background />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>
    )}
  </section>
);

