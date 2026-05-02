import type { DeletionConfirmation, Note, NoteDraft } from '../model/note';
import { EmptyState } from './EmptyState';
import { NoteEditor } from './NoteEditor';
import { NotesList } from './NotesList';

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
  <main>
    <header>
      <h1>Small Notes App</h1>
      <button type="button" onClick={onCreateNote}>
        New note
      </button>
    </header>

    {appError ? <p role="alert">{appError}</p> : null}

    <div>
      <aside>
        <h2>Notes</h2>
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
    </div>
  </main>
);
