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
    <section className="editor" aria-label="Note editor">
      <h2>{isEditMode ? 'Edit note' : 'New note'}</h2>

      <div className="field-group">
        <label htmlFor="note-title">Title</label>
        <input
          id="note-title"
          name="title"
          className="field-input"
          value={draft.title}
          onChange={(event) => onTitleChange(event.target.value)}
        />
      </div>

      {validationError ? (
        <p className="field-error" role="alert">
          {validationError}
        </p>
      ) : null}

      <div className="field-group">
        <label htmlFor="note-body">Body</label>
        <textarea
          id="note-body"
          name="body"
          rows={12}
          className="field-input field-textarea"
          value={draft.body}
          onChange={(event) => onBodyChange(event.target.value)}
        />
      </div>

      <div className="editor-actions">
        <button type="button" className="btn btn-primary" onClick={onSave}>
          {isEditMode ? 'Update note' : 'Save note'}
        </button>
        {isEditMode ? (
          <button type="button" className="btn btn-danger" onClick={onDelete}>
            Delete note
          </button>
        ) : null}
      </div>
    </section>
  );
};
