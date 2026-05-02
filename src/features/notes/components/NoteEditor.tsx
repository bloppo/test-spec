import type { NoteDraft } from '../model/note';

export interface NoteEditorProps {
  draft: NoteDraft;
  validationError: string | null;
  onTitleChange: (value: string) => void;
  onBodyChange: (value: string) => void;
  onSave: () => void;
  onDelete: () => void;
}

export const NoteEditor = ({
  draft,
  validationError,
  onTitleChange,
  onBodyChange,
  onSave,
  onDelete,
}: NoteEditorProps) => {
  const isEditMode = draft.sourceNoteId !== null;

  return (
    <section aria-label="Note editor">
      <h2>{isEditMode ? 'Edit note' : 'New note'}</h2>
      <div>
        <label htmlFor="note-title">Title</label>
        <input
          id="note-title"
          name="title"
          value={draft.title}
          onChange={(event) => onTitleChange(event.target.value)}
        />
      </div>
      <div>
        <label htmlFor="note-body">Body</label>
        <textarea
          id="note-body"
          name="body"
          rows={12}
          value={draft.body}
          onChange={(event) => onBodyChange(event.target.value)}
        />
      </div>
      {validationError ? <p role="alert">{validationError}</p> : null}
      <div>
        <button type="button" onClick={onSave}>
          {isEditMode ? 'Update note' : 'Save note'}
        </button>
        {isEditMode ? (
          <button type="button" onClick={onDelete}>
            Delete note
          </button>
        ) : null}
      </div>
    </section>
  );
};
