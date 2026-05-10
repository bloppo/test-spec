import { describe, expect, it } from 'vitest';
import { buildMarkdownAstGraph } from '../../src/features/markdown/services/markdownAstAdapter';
import {
  markdownAstEdgesSnapshot,
  markdownAstNodeIdsSnapshot,
  markdownTokenFixture,
} from '../helpers/markdownAstFixtures';

describe('buildMarkdownAstGraph', () => {
  it('produces deterministic path IDs and expected parent-child edges', () => {
    const graph = buildMarkdownAstGraph(markdownTokenFixture, { tokenCount: markdownTokenFixture.length });

    expect(graph.nodes.map((node) => node.id)).toEqual(markdownAstNodeIdsSnapshot);
    expect(graph.edges.map((edge) => edge.id)).toEqual(markdownAstEdgesSnapshot);
  });

  it('preserves hierarchy order by depth and sibling order index', () => {
    const graph = buildMarkdownAstGraph(markdownTokenFixture);

    const rootHeading = graph.nodes.find((node) => node.id === '0');
    const rootList = graph.nodes.find((node) => node.id === '2');
    const firstListItem = graph.nodes.find((node) => node.id === '2.0');

    expect(rootHeading?.depth).toBe(0);
    expect(rootList?.order).toBe(2);
    expect(firstListItem?.depth).toBe(1);
    expect(firstListItem?.order).toBe(0);
  });

  it('returns an explicit empty graph state for empty token input', () => {
    const graph = buildMarkdownAstGraph([]);

    expect(graph.isEmpty).toBe(true);
    expect(graph.nodes).toEqual([]);
    expect(graph.edges).toEqual([]);
  });

  it('falls back to malformed token nodes when token values are invalid', () => {
    const graph = buildMarkdownAstGraph([null, { type: '', raw: '' }] as unknown[]);

    expect(graph.metadata.malformed).toBe(true);
    expect(graph.nodes[0].type).toBe('unknown');
    expect(graph.nodes[0].summary).toBe('Malformed token');
  });
});

