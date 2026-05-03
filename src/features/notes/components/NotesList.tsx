import { mapNotesToListEntries, type DeletionConfirmation, type Note } from '../model/note';
import { sortNotes } from '../utils/noteSorting';
import { DeleteConfirmation } from './DeleteConfirmation';

export interface NotesListProps {
  notes: Note[];
  selectedNoteId: string | null;
  deleteConfirmation: DeletionConfirmation | null;
  onSelectNote: (noteId: string) => void;
  onRequestDelete: (noteId: string) => void;
  onCancelDelete: () => void;
  onConfirmDelete: (noteId: string) => void;
}

export const NotesList = ({
  notes,
  selectedNoteId,
  deleteConfirmation,
  onSelectNote,
  onRequestDelete,
  onCancelDelete,
  onConfirmDelete,
}: NotesListProps) => {
  const entries = mapNotesToListEntries(sortNotes(notes));

  return (
    <ul className="note-list" aria-label="Saved notes">
      {entries.map((entry) => {
        const isSelected = selectedNoteId === entry.id;
        const isPendingDelete = deleteConfirmation?.noteId === entry.id;

        return (
          <li
            key={entry.id}
            className={`note-item${isSelected ? ' note-item--selected' : ''}`}
          >
            <button
              type="button"
              className="note-item__btn"
              aria-pressed={isSelected}
              onClick={() => onSelectNote(entry.id)}
            >
              <strong className="note-item__title">{entry.titlePreview}</strong>
              <span className="note-item__preview">
                {entry.bodyPreview || 'No body text'}
              </span>
            </button>
            <div className="note-item__actions">
              {isPendingDelete ? (
                <DeleteConfirmation
                  onCancel={onCancelDelete}
                  onConfirm={() => onConfirmDelete(entry.id)}
                />
              ) : (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => onRequestDelete(entry.id)}
                >
                  Remove
                </button>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
};
