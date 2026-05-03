import type { DeletionConfirmation, Note, NoteDraft } from '../model/note';
import { EmptyState } from './EmptyState';
import { NoteEditor } from './NoteEditor';
import { NotesList } from './NotesList';
import { DateTimeDisplay } from './DateTimeDisplay';

export interface NotesWorkspaceProps {
  notes: Note[];
  draft: NoteDraft;
  selectedNoteId: string | null;
  validationError: string | null;
  appError: string | null;
  deleteConfirmation: DeletionConfirmation | null;
  onCreateNote: () => void;
  onSelectNote: (noteId: string) => void;
  onTitleChange: (value: string) => void;
  onBodyChange: (value: string) => void;
  onSaveNote: () => void;
  onRequestDelete: (noteId: string) => void;
  onCancelDelete: () => void;
  onConfirmDelete: (noteId: string) => void;
}

export const NotesWorkspace = ({
  notes,
  draft,
  selectedNoteId,
  validationError,
  appError,
  deleteConfirmation,
  onCreateNote,
  onSelectNote,
  onTitleChange,
  onBodyChange,
  onSaveNote,
  onRequestDelete,
  onCancelDelete,
  onConfirmDelete,
}: NotesWorkspaceProps) => (
  <div className="app">
    <header className="app-header">
      <div className="app-header__content">
        <h1>Notes</h1>
        <div className="app-header__date-time-region" data-testid="header-date-time-region">
          <DateTimeDisplay />
        </div>
      </div>

      <div className="app-header__actions" data-testid="header-primary-actions">
        <button type="button" className="btn btn-primary btn-sm" onClick={onCreateNote}>
          + New note
        </button>
      </div>
    </header>

    {appError ? <p className="app-error" role="alert">{appError}</p> : null}

    <div className="workspace">
      <aside className="panel">
        <p className="list-heading">All notes</p>
        {notes.length === 0 ? (
          <EmptyState onCreateNote={onCreateNote} />
        ) : (
          <NotesList
            notes={notes}
            selectedNoteId={selectedNoteId}
            deleteConfirmation={deleteConfirmation}
            onSelectNote={onSelectNote}
            onRequestDelete={onRequestDelete}
            onCancelDelete={onCancelDelete}
            onConfirmDelete={onConfirmDelete}
          />
        )}
      </aside>

      <section className="panel panel-editor">
        <NoteEditor
          draft={draft}
          validationError={validationError}
          onTitleChange={onTitleChange}
          onBodyChange={onBodyChange}
          onSave={onSaveNote}
          onDelete={() => {
            if (draft.sourceNoteId) {
              onRequestDelete(draft.sourceNoteId);
            }
          }}
        />
      </section>
    </div>
  </div>
);
