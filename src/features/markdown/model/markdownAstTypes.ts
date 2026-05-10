export type AstRelationshipKind = 'parent-child';

export interface MarkdownAstNode {
  id: string;
  parentId: string | null;
  type: string;
  depth: number;
  order: number;
  summary: string;
  sourceFragment: string | null;
  childIds: string[];
}

export interface AstRelationship {
  id: string;
  source: string;
  target: string;
  kind: AstRelationshipKind;
}

export interface MarkdownAstParseMetadata {
  tokenCount: number;
  malformed: boolean;
  warningCount: number;
}

export interface MarkdownAstGraphModel {
  nodes: MarkdownAstNode[];
  edges: AstRelationship[];
  isEmpty: boolean;
  metadata: MarkdownAstParseMetadata;
}

export interface GraphViewport {
  x: number;
  y: number;
  zoom: number;
}

export interface GraphViewState {
  selectedNodeId: string | null;
  viewport: GraphViewport;
  isEmpty: boolean;
}

export interface MarkdownNodeDetailsModel {
  nodeId: string;
  type: string;
  summary: string;
  sourceFragment: string | null;
  childCount: number;
}

export const DEFAULT_GRAPH_VIEWPORT: GraphViewport = {
  x: 0,
  y: 0,
  zoom: 1,
};

