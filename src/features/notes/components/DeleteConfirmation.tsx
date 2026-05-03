export interface DeleteConfirmationProps {
  onCancel: () => void;
  onConfirm: () => void;
}

export const DeleteConfirmation = ({ onCancel, onConfirm }: DeleteConfirmationProps) => (
  <div className="delete-confirm" role="alert" aria-live="polite">
    <p>Delete this note?</p>
    <button type="button" className="btn btn-ghost btn-sm" onClick={onCancel}>
      Cancel
    </button>
    <button type="button" className="btn btn-danger btn-sm" onClick={onConfirm}>
      Delete permanently
    </button>
  </div>
);
