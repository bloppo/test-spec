export interface EmptyStateProps {
  onCreateNote: () => void;
}

export const EmptyState = ({ onCreateNote }: EmptyStateProps) => (
  <section className="empty-state" aria-label="Empty notes state">
    <p>No notes yet.</p>
    <button type="button" className="btn btn-primary btn-sm" onClick={onCreateNote}>
      Create your first note
    </button>
  </section>
);
