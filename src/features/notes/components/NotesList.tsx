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
    <ul aria-label="Saved notes">
      {entries.map((entry) => {
        const isPendingDelete = deleteConfirmation?.noteId === entry.id;

        return (
          <li key={entry.id}>
            <button
              type="button"
              aria-pressed={selectedNoteId === entry.id}
              onClick={() => onSelectNote(entry.id)}
            >
              <strong>{entry.titlePreview}</strong>
              <span>{entry.bodyPreview || 'No body text'}</span>
            </button>
            <button type="button" onClick={() => onRequestDelete(entry.id)}>
              Remove
            </button>
            {isPendingDelete ? (
              <DeleteConfirmation
                onCancel={onCancelDelete}
                onConfirm={() => onConfirmDelete(entry.id)}
              />
            ) : null}
          </li>
        );
      })}
    </ul>
  );
};
