import type { RefObject } from 'react';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  textareaRef?: RefObject<HTMLTextAreaElement>;
}

export const MarkdownEditor = ({ value, onChange, textareaRef }: MarkdownEditorProps) => (
  <div className="markdown-editor">
    <label className="markdown-editor__label" htmlFor="markdown-input">
      Markdown Input
    </label>
    <textarea
      id="markdown-input"
      ref={textareaRef}
      className="markdown-editor__textarea"
      aria-label="Markdown input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Type your markdown here…"
    />
  </div>
);

