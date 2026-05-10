import type { MarkdownTokenMeta } from '../../src/features/markdown/model/markdownTypes';

export const markdownFixture = `# Roadmap

Ship the parser graph.

- Parse markdown
- Render AST`;

export const markdownTokenFixture: MarkdownTokenMeta[] = [
  {
    type: 'heading',
    depth: 1,
    raw: '# Roadmap\n\n',
    text: 'Roadmap',
    tokens: [{ type: 'text', raw: 'Roadmap', text: 'Roadmap' }],
  },
  {
    type: 'paragraph',
    raw: 'Ship the parser graph.\n\n',
    text: 'Ship the parser graph.',
    tokens: [{ type: 'text', raw: 'Ship the parser graph.', text: 'Ship the parser graph.' }],
  },
  {
    type: 'list',
    raw: '- Parse markdown\n- Render AST',
    ordered: false,
    items: [
      {
        type: 'list_item',
        raw: '- Parse markdown',
        text: 'Parse markdown',
        tokens: [{ type: 'text', raw: 'Parse markdown', text: 'Parse markdown' }],
      },
      {
        type: 'list_item',
        raw: '- Render AST',
        text: 'Render AST',
        tokens: [{ type: 'text', raw: 'Render AST', text: 'Render AST' }],
      },
    ],
  },
];

export const markdownAstNodeIdsSnapshot = ['0', '0.0', '1', '1.0', '2', '2.0', '2.0.0', '2.1', '2.1.0'];

export const markdownAstEdgesSnapshot = [
  '0->0.0',
  '1->1.0',
  '2->2.0',
  '2.0->2.0.0',
  '2->2.1',
  '2.1->2.1.0',
];

