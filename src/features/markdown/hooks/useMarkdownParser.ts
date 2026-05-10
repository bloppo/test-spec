import { useState, useEffect } from 'react';
import { marked } from 'marked';
import type {
  MarkdownRenderResult,
  MarkdownParseError,
  MarkdownTokenMeta,
} from '../model/markdownTypes';

function preScan(raw: string): MarkdownParseError[] {
  const errors: MarkdownParseError[] = [];

  // Detect unclosed code fences: odd number of ``` occurrences
  const fenceMatches = raw.match(/```/g);
  if (fenceMatches && fenceMatches.length % 2 !== 0) {
    errors.push({
      message: 'Unclosed code fence: odd number of ``` occurrences',
      severity: 'warning',
    });
  }

  return errors;
}

export function parseMarkdown(raw: string): MarkdownRenderResult {
  const emptyResponse: MarkdownRenderResult = {
    html: '',
    hasErrors: false,
    errors: [],
    lexerTokens: [],
    parseMeta: {
      tokenCount: 0,
      malformed: false,
      warningCount: 0,
    },
  };

  if (!raw) {
    return emptyResponse;
  }

  const preScanErrors = preScan(raw);

  try {
    const lexerResult = marked.lexer(raw) as unknown;
    const lexerTokens = Array.isArray(lexerResult) ? (lexerResult as MarkdownTokenMeta[]) : [];
    const result = marked.parse(raw);
    // marked.parse returns string | Promise<string>; in default (sync) mode it's a string
    const html = typeof result === 'string' ? result : '';
    const hasErrors = preScanErrors.length > 0;
    return {
      html,
      hasErrors,
      errors: preScanErrors,
      lexerTokens,
      parseMeta: {
        tokenCount: lexerTokens.length,
        malformed: false,
        warningCount: preScanErrors.length,
      },
    };
  } catch (err) {
    const error: MarkdownParseError = {
      message: err instanceof Error ? err.message : 'Unknown parse error',
      severity: 'error',
    };
    return {
      html: '',
      hasErrors: true,
      errors: [...preScanErrors, error],
      lexerTokens: [],
      parseMeta: {
        tokenCount: 0,
        malformed: true,
        warningCount: preScanErrors.length,
      },
    };
  }
}

export function useMarkdownParser(raw: string): MarkdownRenderResult {
  const [result, setResult] = useState<MarkdownRenderResult>(() => parseMarkdown(raw));

  useEffect(() => {
    setResult(parseMarkdown(raw));
  }, [raw]);

  return result;
}


