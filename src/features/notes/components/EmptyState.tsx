export interface EmptyStateProps {
  onCreateNote: () => void;
}

export const EmptyState = ({ onCreateNote }: EmptyStateProps) => (
  <section aria-label="Empty notes state">
    <p>No notes yet.</p>
    <button type="button" onClick={onCreateNote}>
      Create your first note
    </button>
  </section>
);

