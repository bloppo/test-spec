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

/** Restorable viewport state for a specific graph workspace mode (data-model.md: GraphViewportSnapshot) */
export interface GraphViewportSnapshot {
  mode: 'standard' | 'expanded';
  x: number;
  y: number;
  zoom: number;
  /** epoch ms — derived at capture time */
  capturedAt: number;
}

export type GraphKeyboardCommandKey =
  | 'ArrowUp'
  | 'ArrowDown'
  | 'ArrowLeft'
  | 'ArrowRight'
  | 'Home'
  | 'End';

export interface GraphKeyboardCommand {
  key: GraphKeyboardCommandKey;
  mode: 'standard' | 'expanded';
  applied: boolean;
  resultingViewport: Pick<GraphViewportSnapshot, 'x' | 'y' | 'zoom'>;
}

/** @deprecated use the expanded GraphViewState below */
export interface GraphViewStateLegacy {
  selectedNodeId: string | null;
  viewport: GraphViewport;
  isEmpty: boolean;
}

/** Full view state per data-model.md — single source of truth for layout, selection, and viewports */
export interface GraphViewState {
  layoutMode: 'standard' | 'expanded';
  selectedNodeId: string | null;
  viewportByMode: Record<'standard' | 'expanded', GraphViewportSnapshot>;
  isViewportFocused: boolean;
  isEmpty: boolean;
  lastStableMode: 'standard' | 'expanded';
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

