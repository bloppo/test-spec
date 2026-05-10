import type { MarkdownNodeDetailsModel } from '../model/markdownAstTypes';

interface MarkdownNodeDetailsProps {
  details: MarkdownNodeDetailsModel | null;
  onClearSelection: () => void;
}

export const MarkdownNodeDetails = ({ details, onClearSelection }: MarkdownNodeDetailsProps) => {
  if (!details) {
    return (
      <aside className="markdown-node-details" aria-label="Node details">
        <h2>Node Details</h2>
        <p className="markdown-node-details__empty">Select a node to inspect AST details.</p>
      </aside>
    );
  }

  return (
    <aside className="markdown-node-details" aria-label="Node details">
      <div className="markdown-node-details__header-row">
        <h2>Node Details</h2>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onClearSelection}
          aria-label="Clear selected node"
        >
          Clear selection
        </button>
      </div>

      <dl className="markdown-node-details__list">
        <div>
          <dt>Type</dt>
          <dd>{details.type}</dd>
        </div>
        <div>
          <dt>Summary</dt>
          <dd>{details.summary}</dd>
        </div>
        <div>
          <dt>Children</dt>
          <dd>{details.childCount}</dd>
        </div>
        <div>
          <dt>Source</dt>
          <dd>{details.sourceFragment ?? 'No source fragment available.'}</dd>
        </div>
      </dl>
    </aside>
  );
};

