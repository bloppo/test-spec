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
  nodeMap: Map<string, MarkdownAstNode>;
  selectNode: (nodeId: string | null) => void;
  clearSelection: () => void;
  updateViewport: (nextViewport: Viewport) => void;
}

/**
 * T006 (verified): Derives graph nodes/edges from the parse result.
 *
 * @param parseResult     Current markdown parse result.
 * @param controlledSelectedNodeId  Optional: when provided by useGraphViewState
 *   (T007), this value is used for selectedNodeDetails and node highlighting instead
 *   of the hook's internal selection state. The internal selectNode/clearSelection
 *   actions remain available for direct hook consumers (unit tests).
 */
export const useMarkdownAstGraph = (
  parseResult: MarkdownRenderResult,
  controlledSelectedNodeId?: string | null
): MarkdownAstGraphState => {
  const graphModel = useMemo(
    () => buildMarkdownAstGraph(parseResult.lexerTokens, parseResult.parseMeta),
    [parseResult.lexerTokens, parseResult.parseMeta]
  );

  const [internalSelectedNodeId, setInternalSelectedNodeId] = useState<string | null>(null);
  const [viewport, setViewport] = useState<GraphViewport>(DEFAULT_GRAPH_VIEWPORT);

  const nodeMap = useMemo(
    () => new Map(graphModel.nodes.map((node) => [node.id, node])),
    [graphModel.nodes]
  );

  // Effective selection: prefer the controlled value when provided (T007 — useGraphViewState as SoT)
  const effectiveSelectedNodeId =
    controlledSelectedNodeId !== undefined ? controlledSelectedNodeId : internalSelectedNodeId;

  useEffect(() => {
    if (internalSelectedNodeId && !nodeMap.has(internalSelectedNodeId)) {
      setInternalSelectedNodeId(null);
    }
  }, [nodeMap, internalSelectedNodeId]);

  const selectNode = useCallback(
    (nodeId: string | null) => {
      if (!nodeId) {
        setInternalSelectedNodeId(null);
        return;
      }
      setInternalSelectedNodeId(nodeMap.has(nodeId) ? nodeId : null);
    },
    [nodeMap]
  );

  const clearSelection = useCallback(() => {
    setInternalSelectedNodeId(null);
  }, []);

  const updateViewport = useCallback((nextViewport: Viewport) => {
    setViewport({
      x: nextViewport.x,
      y: nextViewport.y,
      zoom: nextViewport.zoom,
    });
  }, []);

  const selectedNodeDetails = useMemo(() => {
    if (!effectiveSelectedNodeId) return null;
    const node = nodeMap.get(effectiveSelectedNodeId);
    return node ? toDetails(node) : null;
  }, [nodeMap, effectiveSelectedNodeId]);

  const nodes = useMemo(() => {
    const baseNodes = mapNodePositions(graphModel.nodes);
    return baseNodes.map((node) => ({
      ...node,
      className:
        node.id === effectiveSelectedNodeId ? 'markdown-ast-graph__node--selected' : undefined,
    }));
  }, [graphModel.nodes, effectiveSelectedNodeId]);

  const edges = useMemo(() => mapEdges(graphModel.edges), [graphModel.edges]);

  return {
    nodes,
    edges,
    isEmpty: graphModel.isEmpty,
    selectedNodeId: effectiveSelectedNodeId,
    selectedNodeDetails,
    viewport,
    parseWarnings: graphModel.metadata.warningCount,
    malformed: graphModel.metadata.malformed,
    nodeMap,
    selectNode,
    clearSelection,
    updateViewport,
  };
};
