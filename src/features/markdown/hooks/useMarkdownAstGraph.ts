import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Edge, Node, Viewport } from '@xyflow/react';
import {
  DEFAULT_GRAPH_VIEWPORT,
  type GraphViewport,
  type MarkdownAstNode,
  type MarkdownNodeDetailsModel,
} from '../model/markdownAstTypes';
import type { MarkdownRenderResult } from '../model/markdownTypes';
import { buildMarkdownAstGraph } from '../services/markdownAstAdapter';

const HORIZONTAL_GAP = 220;
const VERTICAL_GAP = 110;

const mapNodePositions = (nodes: MarkdownAstNode[]): Node[] =>
  nodes.map((node, index) => ({
    id: node.id,
    position: {
      x: node.depth * HORIZONTAL_GAP,
      y: index * VERTICAL_GAP,
    },
    data: {
      label: node.summary,
      type: node.type,
    },
    draggable: false,
    selectable: true,
  }));

const mapEdges = (astEdges: Array<{ id: string; source: string; target: string }>): Edge[] =>
  astEdges.map((edge) => ({
    ...edge,
    animated: false,
  }));

const toDetails = (node: MarkdownAstNode): MarkdownNodeDetailsModel => ({
  nodeId: node.id,
  type: node.type,
  summary: node.summary,
  sourceFragment: node.sourceFragment,
  childCount: node.childIds.length,
});

export interface MarkdownAstGraphState {
  nodes: Node[];
  edges: Edge[];
  isEmpty: boolean;
  selectedNodeId: string | null;
  selectedNodeDetails: MarkdownNodeDetailsModel | null;
  viewport: GraphViewport;
  parseWarnings: number;
  malformed: boolean;
  selectNode: (nodeId: string | null) => void;
  clearSelection: () => void;
  updateViewport: (nextViewport: Viewport) => void;
}

export const useMarkdownAstGraph = (parseResult: MarkdownRenderResult): MarkdownAstGraphState => {
  const graphModel = useMemo(
    () => buildMarkdownAstGraph(parseResult.lexerTokens, parseResult.parseMeta),
    [parseResult.lexerTokens, parseResult.parseMeta]
  );

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [viewport, setViewport] = useState<GraphViewport>(DEFAULT_GRAPH_VIEWPORT);

  const nodeMap = useMemo(
    () => new Map(graphModel.nodes.map((node) => [node.id, node])),
    [graphModel.nodes]
  );

  useEffect(() => {
    if (selectedNodeId && !nodeMap.has(selectedNodeId)) {
      setSelectedNodeId(null);
    }
  }, [nodeMap, selectedNodeId]);

  const selectNode = useCallback(
    (nodeId: string | null) => {
      if (!nodeId) {
        setSelectedNodeId(null);
        return;
      }

      setSelectedNodeId(nodeMap.has(nodeId) ? nodeId : null);
    },
    [nodeMap]
  );

  const clearSelection = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  const updateViewport = useCallback((nextViewport: Viewport) => {
    setViewport({
      x: nextViewport.x,
      y: nextViewport.y,
      zoom: nextViewport.zoom,
    });
  }, []);

  const selectedNodeDetails = useMemo(() => {
    if (!selectedNodeId) return null;
    const node = nodeMap.get(selectedNodeId);
    return node ? toDetails(node) : null;
  }, [nodeMap, selectedNodeId]);

  const nodes = useMemo(() => {
    const baseNodes = mapNodePositions(graphModel.nodes);
    return baseNodes.map((node) => ({
      ...node,
      className: node.id === selectedNodeId ? 'markdown-ast-graph__node--selected' : undefined,
    }));
  }, [graphModel.nodes, selectedNodeId]);

  const edges = useMemo(() => mapEdges(graphModel.edges), [graphModel.edges]);

  return {
    nodes,
    edges,
    isEmpty: graphModel.isEmpty,
    selectedNodeId,
    selectedNodeDetails,
    viewport,
    parseWarnings: graphModel.metadata.warningCount,
    malformed: graphModel.metadata.malformed,
    selectNode,
    clearSelection,
    updateViewport,
  };
};

