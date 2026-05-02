import { useEffect, useMemo, useReducer } from 'react';
import { NotesWorkspace } from './features/notes/components/NotesWorkspace';
import { notesReducer, createInitialNotesState } from './features/notes/state/notesReducer';
import { createLocalNotesStorage } from './features/notes/storage/localNotesStorage';
import { validateNoteTitle } from './features/notes/utils/noteValidation';

const App = () => {
  const [state, dispatch] = useReducer(notesReducer, undefined, createInitialNotesState);
  const storage = useMemo(() => createLocalNotesStorage(window.localStorage), []);

  useEffect(() => {
    const result = storage.load();

    if (result.ok) {
      dispatch({ type: 'hydrateSucceeded', notes: result.value.notes });
      return;
    }

    dispatch({ type: 'hydrateFailed', message: result.error.message });
  }, [storage]);

  const handleSave = () => {
    const validationError = validateNoteTitle(state.draft.title);

    if (validationError) {
      dispatch({ type: 'saveValidationFailed', message: validationError });
      return;
    }

    const result = state.draft.sourceNoteId
      ? storage.updateNote(state.draft)
      : storage.createNote(state.draft);

    if (!result.ok) {
      dispatch({ type: 'saveFailed', message: result.error.message });
      return;
    }

    dispatch({ type: 'saveSucceeded', note: result.value.note, notes: result.value.notes });
  };

  const handleDeleteConfirm = (noteId: string) => {
    const result = storage.deleteNote(noteId);

    if (!result.ok) {
      dispatch({ type: 'deleteFailed', message: result.error.message });
      return;
    }

    dispatch({
      type: 'deleteSucceeded',
      deletedNoteId: result.value.deletedNoteId,
      notes: result.value.notes,
    });
  };

  return (
    <NotesWorkspace
      notes={state.notes}
      draft={state.draft}
      selectedNoteId={state.selectedNoteId}
      validationError={state.validationError}
      appError={state.appError}
      deleteConfirmation={state.deleteConfirmation}
      onCreateNote={() => dispatch({ type: 'startCreate' })}
      onSelectNote={(noteId) => dispatch({ type: 'selectNote', noteId })}
      onTitleChange={(value) => dispatch({ type: 'draftChanged', field: 'title', value })}
      onBodyChange={(value) => dispatch({ type: 'draftChanged', field: 'body', value })}
      onSaveNote={handleSave}
      onRequestDelete={(noteId) => dispatch({ type: 'requestDelete', noteId })}
      onCancelDelete={() => dispatch({ type: 'cancelDelete' })}
      onConfirmDelete={handleDeleteConfirm}
    />
  );
};

export default App;
