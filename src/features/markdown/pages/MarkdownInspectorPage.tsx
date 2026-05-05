import { useState, useEffect, useRef, useCallback } from 'react';
import { MarkdownEditor } from '../components/MarkdownEditor';
import { MarkdownPreview } from '../components/MarkdownPreview';
import { useDebounce } from '../hooks/useDebounce';
import { useMarkdownParser } from '../hooks/useMarkdownParser';

export const MarkdownInspectorPage = () => {
  const [rawContent, setRawContent] = useState('');
  const [dismissed, setDismissed] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const debouncedContent = useDebounce(rawContent, 300);
  const parseResult = useMarkdownParser(debouncedContent);

  // Reset dismissed state when a new (different) set of errors appears
  const prevErrorKeyRef = useRef<string>('');
  useEffect(() => {
    if (parseResult.hasErrors) {
      const errorKey = parseResult.errors.map((e) => e.message).join('|');
      if (errorKey !== prevErrorKeyRef.current) {
        setDismissed(false);
        prevErrorKeyRef.current = errorKey;
      }
    } else {
      prevErrorKeyRef.current = '';
    }
  }, [parseResult.hasErrors, parseResult.errors]);

  const handleDismiss = useCallback(() => {
    setDismissed(true);
    textareaRef.current?.focus();
  }, []);

  return (
    <main className="markdown-inspector" aria-labelledby="markdown-inspector-title">
      <h1 id="markdown-inspector-title">Mark Down Inspector</h1>
      <div className="markdown-inspector__layout">
        <div className="markdown-editor-col">
          <MarkdownEditor
            value={rawContent}
            onChange={setRawContent}
            textareaRef={textareaRef}
          />
        </div>
        <div className="markdown-preview-col">
          <MarkdownPreview
            html={parseResult.html}
            hasErrors={parseResult.hasErrors}
            errors={parseResult.errors}
            dismissed={dismissed}
            onDismiss={handleDismiss}
          />
        </div>
      </div>
    </main>
  );
};



