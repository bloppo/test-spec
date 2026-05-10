import { describe, it, expect, vi, afterEach } from 'vitest';
import { marked } from 'marked';
import { parseMarkdown } from '../../src/features/markdown/hooks/useMarkdownParser';

describe('parseMarkdown', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns empty result for an empty string', () => {
    expect(parseMarkdown('')).toEqual({
      html: '',
      hasErrors: false,
      errors: [],
      lexerTokens: [],
      parseMeta: {
        tokenCount: 0,
        malformed: false,
        warningCount: 0,
      },
    });
  });

  it('returns rendered heading HTML for "# Hello" with no errors', () => {
    const result = parseMarkdown('# Hello');

    expect(result.hasErrors).toBe(false);
    expect(result.html).toContain('<h1');
    expect(result.html).toContain('Hello');
    expect(result.errors).toEqual([]);
    expect(result.lexerTokens.length).toBeGreaterThan(0);
    expect(result.parseMeta.tokenCount).toBe(result.lexerTokens.length);
  });

  it('renders bold and italic markdown without errors', () => {
    const result = parseMarkdown('**bold** and _italic_');

    expect(result.hasErrors).toBe(false);
    expect(result.html).toContain('<strong>');
    expect(result.html).toContain('<em>');
  });

  it('returns hasErrors true with a warning for an unclosed code fence', () => {
    const result = parseMarkdown('```\nsome code without closing fence');

    expect(result.hasErrors).toBe(true);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0].severity).toBe('warning');
    expect(result.errors[0].message).toMatch(/unclosed code fence/i);
    expect(result.parseMeta.warningCount).toBe(1);
  });

  it('returns hasErrors false when code fence is properly closed', () => {
    const result = parseMarkdown('```\nsome code\n```');

    expect(result.hasErrors).toBe(false);
    expect(result.errors).toEqual([]);
  });

  it('returns error result when marked.parse throws an exception', () => {
    vi.spyOn(marked, 'parse').mockImplementation(() => {
      throw new Error('parse error from marked');
    });

    const result = parseMarkdown('some content');

    expect(result.hasErrors).toBe(true);
    expect(result.html).toBe('');
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0].severity).toBe('error');
    expect(result.errors[0].message).toContain('parse error from marked');
    expect(result.parseMeta.malformed).toBe(true);
  });

  it('includes both pre-scan warning and thrown error when both occur', () => {
    vi.spyOn(marked, 'parse').mockImplementation(() => {
      throw new Error('fatal parse error');
    });

    // Odd backtick count (unclosed fence) + parse throws
    const result = parseMarkdown('```\nunclosed');

    expect(result.hasErrors).toBe(true);
    expect(result.errors.length).toBeGreaterThanOrEqual(2);
    expect(result.errors.some((e) => e.severity === 'warning')).toBe(true);
    expect(result.errors.some((e) => e.severity === 'error')).toBe(true);
  });
});

export {};


