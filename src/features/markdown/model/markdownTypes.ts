export interface MarkdownInputState {
  rawContent: string;
  cursorPosition?: number;
}

export interface MarkdownParseError {
  message: string;
  line?: number;
  severity: 'warning' | 'error';
}

export interface MarkdownTokenMeta {
  type: string;
  raw?: string;
  text?: string;
  tokens?: MarkdownTokenMeta[];
  items?: MarkdownTokenMeta[];
  depth?: number;
  ordered?: boolean;
}

export interface MarkdownParseMetadata {
  tokenCount: number;
  malformed: boolean;
  warningCount: number;
}

export interface MarkdownRenderResult {
  html: string;
  hasErrors: boolean;
  errors: MarkdownParseError[];
  lexerTokens: MarkdownTokenMeta[];
  parseMeta: MarkdownParseMetadata;
}

export interface MarkdownPreviewAlert {
  summaryText: string;
  dismissed: boolean;
}


