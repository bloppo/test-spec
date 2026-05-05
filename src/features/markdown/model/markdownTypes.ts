export interface MarkdownInputState {
  rawContent: string;
  cursorPosition?: number;
}

export interface MarkdownParseError {
  message: string;
  line?: number;
  severity: 'warning' | 'error';
}

export interface MarkdownRenderResult {
  html: string;
  hasErrors: boolean;
  errors: MarkdownParseError[];
}

export interface MarkdownPreviewAlert {
  summaryText: string;
  dismissed: boolean;
}

