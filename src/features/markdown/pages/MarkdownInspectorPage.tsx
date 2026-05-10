import { useState, useEffect, useRef, useCallback } from 'react';
import { MarkdownEditor } from '../components/MarkdownEditor';
import { MarkdownPreview } from '../components/MarkdownPreview';
import { MarkdownAstGraph } from '../components/MarkdownAstGraph';
import { MarkdownNodeDetails } from '../components/MarkdownNodeDetails';
import { useDebounce } from '../hooks/useDebounce';
import { useMarkdownParser } from '../hooks/useMarkdownParser';
import { useMarkdownAstGraph } from '../hooks/useMarkdownAstGraph';

export const MarkdownInspectorPage = () => {
  const [rawContent, setRawContent] = useState('');
  const [dismissed, setDismissed] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const debouncedContent = useDebounce(rawContent, 300);
  const parseResult = useMarkdownParser(debouncedContent);
  const graphState = useMarkdownAstGraph(parseResult);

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
        <div className="markdown-graph-col">
          <MarkdownAstGraph
            nodes={graphState.nodes}
            edges={graphState.edges}
            isEmpty={graphState.isEmpty}
            onNodeSelect={graphState.selectNode}
            onClearSelection={graphState.clearSelection}
            onViewportChange={graphState.updateViewport}
          />
          <MarkdownNodeDetails
            details={graphState.selectedNodeDetails}
            onClearSelection={graphState.clearSelection}
          />
        </div>
      </div>
    </main>
  );
};




