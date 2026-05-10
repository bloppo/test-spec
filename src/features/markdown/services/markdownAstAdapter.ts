import type {
  AstRelationship,
  MarkdownAstGraphModel,
  MarkdownAstNode,
  MarkdownAstParseMetadata,
} from '../model/markdownAstTypes';
import type { MarkdownParseMetadata, MarkdownTokenMeta } from '../model/markdownTypes';

const MAX_SUMMARY_LENGTH = 72;

const summarizeText = (value: string | undefined, fallback: string) => {
  const normalized = (value ?? '').replace(/\s+/g, ' ').trim();
  if (!normalized) return fallback;
  if (normalized.length <= MAX_SUMMARY_LENGTH) return normalized;
  return `${normalized.slice(0, MAX_SUMMARY_LENGTH - 1)}…`;
};

const getChildren = (token: MarkdownTokenMeta): MarkdownTokenMeta[] => {
  const nested: MarkdownTokenMeta[] = [];

  if (Array.isArray(token.tokens)) {
    nested.push(...token.tokens);
  }

  if (Array.isArray(token.items)) {
    nested.push(...token.items);
  }

  return nested;
};

const createFallbackNode = (
  id: string,
  parentId: string | null,
  depth: number,
  order: number
): MarkdownAstNode => ({
  id,
  parentId,
  depth,
  order,
  type: 'unknown',
  summary: 'Malformed token',
  sourceFragment: null,
  childIds: [],
});

const toNode = (
  token: MarkdownTokenMeta,
  id: string,
  parentId: string | null,
  depth: number,
  order: number
): MarkdownAstNode => {
  const type = typeof token.type === 'string' && token.type.trim() ? token.type : 'unknown';
  const sourceFragment = typeof token.raw === 'string' ? token.raw : null;

  return {
    id,
    parentId,
    depth,
    order,
    type,
    summary: summarizeText(token.text ?? token.raw, `${type} node`),
    sourceFragment,
    childIds: [],
  };
};

const parseTokenTree = (
  tokens: unknown[],
  parentId: string | null,
  depth: number,
  path: number[],
  nodes: MarkdownAstNode[],
  edges: AstRelationship[]
): { malformed: boolean } => {
  let malformed = false;

  tokens.forEach((rawToken, index) => {
    const tokenPath = [...path, index];
    const id = tokenPath.join('.');

    if (!rawToken || typeof rawToken !== 'object') {
      malformed = true;
      const malformedNode = createFallbackNode(id, parentId, depth, index);
      nodes.push(malformedNode);
      if (parentId) {
        edges.push({
          id: `${parentId}->${id}`,
          source: parentId,
          target: id,
          kind: 'parent-child',
        });
      }
      return;
    }

    const token = rawToken as MarkdownTokenMeta;
    const node = toNode(token, id, parentId, depth, index);
    nodes.push(node);

    if (parentId) {
      edges.push({
        id: `${parentId}->${id}`,
        source: parentId,
        target: id,
        kind: 'parent-child',
      });
      const parent = nodes.find((candidate) => candidate.id === parentId);
      if (parent) {
        parent.childIds.push(id);
      }
    }

    const children = getChildren(token);
    if (children.length > 0) {
      const result = parseTokenTree(children, id, depth + 1, tokenPath, nodes, edges);
      malformed = malformed || result.malformed;
    }
  });

  return { malformed };
};

export const buildMarkdownAstGraph = (
  lexerTokens: unknown[],
  parseMeta?: Partial<MarkdownParseMetadata>
): MarkdownAstGraphModel => {
  const safeTokens = Array.isArray(lexerTokens) ? lexerTokens : [];

  if (safeTokens.length === 0) {
    return {
      nodes: [],
      edges: [],
      isEmpty: true,
      metadata: {
        tokenCount: parseMeta?.tokenCount ?? 0,
        warningCount: parseMeta?.warningCount ?? 0,
        malformed: Boolean(parseMeta?.malformed),
      },
    };
  }

  const nodes: MarkdownAstNode[] = [];
  const edges: AstRelationship[] = [];
  const parseResult = parseTokenTree(safeTokens, null, 0, [], nodes, edges);

  const metadata: MarkdownAstParseMetadata = {
    tokenCount: parseMeta?.tokenCount ?? safeTokens.length,
    warningCount: parseMeta?.warningCount ?? 0,
    malformed: Boolean(parseMeta?.malformed) || parseResult.malformed,
  };

  return {
    nodes,
    edges,
    metadata,
    isEmpty: nodes.length === 0,
  };
};


