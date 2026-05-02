export interface DeleteConfirmationProps {
  onCancel: () => void;
  onConfirm: () => void;
}

export const DeleteConfirmation = ({ onCancel, onConfirm }: DeleteConfirmationProps) => (
  <div role="alert" aria-live="polite">
    <p>Delete this note?</p>
    <button type="button" onClick={onCancel}>
      Cancel
    </button>
    <button type="button" onClick={onConfirm}>
      Delete permanently
    </button>
  </div>
);
