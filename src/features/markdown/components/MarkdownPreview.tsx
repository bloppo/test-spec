import { useEffect } from 'react';
import type { MarkdownParseError } from '../model/markdownTypes';

interface MarkdownPreviewProps {
  html: string;
  hasErrors: boolean;
  errors: MarkdownParseError[];
  dismissed: boolean;
  onDismiss: () => void;
}

export const MarkdownPreview = ({
  html,
  hasErrors,
  errors,
  dismissed,
  onDismiss,
}: MarkdownPreviewProps) => {
  const showAlert = hasErrors && !dismissed;

  // Escape key dismisses the alert
  useEffect(() => {
    if (!showAlert) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onDismiss();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showAlert, onDismiss]);

  const summaryText =
    errors.length > 0
      ? errors.map((e) => e.message).join('; ')
      : 'Markdown contains issues.';

  return (
    <article
      className={`markdown-preview${hasErrors ? ' preview--has-errors' : ''}`}
      aria-label="Preview"
      aria-live="polite"
    >
      {showAlert && (
        <aside role="note" className="markdown-preview__alert">
          <p className="markdown-preview__alert-text">{summaryText}</p>
          <button
            type="button"
            className="markdown-preview__alert-dismiss btn btn-ghost btn-sm"
            onClick={onDismiss}
            aria-label="Dismiss error alert"
          >
            Dismiss
          </button>
        </aside>
      )}
      {/* eslint-disable-next-line react/no-danger */}
      <div
        className="markdown-preview__content"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </article>
  );
};

