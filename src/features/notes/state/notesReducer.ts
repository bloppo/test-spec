import {
  createDeleteConfirmation,
  createDraftFromNote,
  createEmptyDraft,
  type DeletionConfirmation,
  type Note,
  type NoteDraft,
} from '../model/note';
import { sortNotes } from '../utils/noteSorting';

export interface NotesState {
  notes: Note[];
  selectedNoteId: string | null;
  draft: NoteDraft;
  validationError: string | null;
  appError: string | null;
  deleteConfirmation: DeletionConfirmation | null;
  hasLoaded: boolean;
}

export type NotesAction =
  | { type: 'hydrateSucceeded'; notes: Note[] }
  | { type: 'hydrateFailed'; message: string }
  | { type: 'startCreate' }
  | { type: 'selectNote'; noteId: string }
  | { type: 'draftChanged'; field: 'title' | 'body'; value: string }
  | { type: 'saveValidationFailed'; message: string }
  | { type: 'saveSucceeded'; note: Note; notes: Note[] }
  | { type: 'saveFailed'; message: string }
  | { type: 'requestDelete'; noteId: string }
  | { type: 'cancelDelete' }
  | { type: 'deleteSucceeded'; deletedNoteId: string; notes: Note[] }
  | { type: 'deleteFailed'; message: string };

export const createInitialNotesState = (): NotesState => ({
  notes: [],
  selectedNoteId: null,
  draft: createEmptyDraft(),
  validationError: null,
  appError: null,
  deleteConfirmation: null,
  hasLoaded: false,
});

const selectFallbackDraft = (notes: Note[]) => {
  const [firstNote] = sortNotes(notes);

  if (!firstNote) {
    return {
      selectedNoteId: null,
      draft: createEmptyDraft(),
    };
  }

  return {
    selectedNoteId: firstNote.id,
    draft: createDraftFromNote(firstNote),
  };
};

export const selectSortedNotes = (state: NotesState) => sortNotes(state.notes);

export const selectSelectedNote = (state: NotesState) =>
  state.notes.find((note) => note.id === state.selectedNoteId) ?? null;

export const notesReducer = (state: NotesState, action: NotesAction): NotesState => {
  switch (action.type) {
    case 'hydrateSucceeded': {
      const sortedNotes = sortNotes(action.notes);
      const selectedNote = sortedNotes[0] ?? null;

      return {
        ...state,
        notes: action.notes,
        selectedNoteId: selectedNote?.id ?? null,
        draft: selectedNote ? createDraftFromNote(selectedNote) : createEmptyDraft(),
        appError: null,
        validationError: null,
        deleteConfirmation: null,
        hasLoaded: true,
      };
    }
    case 'hydrateFailed':
      return {
        ...state,
        notes: [],
        selectedNoteId: null,
        draft: createEmptyDraft(),
        appError: action.message,
        validationError: null,
        deleteConfirmation: null,
        hasLoaded: true,
      };
    case 'startCreate':
      return {
        ...state,
        selectedNoteId: null,
        draft: createEmptyDraft(),
        validationError: null,
        appError: null,
        deleteConfirmation: null,
      };
    case 'selectNote': {
      const note = state.notes.find((entry) => entry.id === action.noteId);

      if (!note) {
        return state;
      }

      return {
        ...state,
        selectedNoteId: note.id,
        draft: createDraftFromNote(note),
        validationError: null,
        appError: null,
        deleteConfirmation: null,
      };
    }
    case 'draftChanged':
      return {
        ...state,
        draft: {
          ...state.draft,
          [action.field]: action.value,
        },
        validationError: null,
        appError: null,
      };
    case 'saveValidationFailed':
      return {
        ...state,
        validationError: action.message,
        appError: null,
      };
    case 'saveSucceeded':
      return {
        ...state,
        notes: action.notes,
        selectedNoteId: action.note.id,
        draft: createDraftFromNote(action.note),
        validationError: null,
        appError: null,
        deleteConfirmation: null,
      };
    case 'saveFailed':
      return {
        ...state,
        appError: action.message,
        validationError: null,
      };
    case 'requestDelete':
      return {
        ...state,
        deleteConfirmation: createDeleteConfirmation(action.noteId),
        appError: null,
      };
    case 'cancelDelete':
      return {
        ...state,
        deleteConfirmation: null,
      };
    case 'deleteSucceeded': {
      const fallback = selectFallbackDraft(action.notes);

      return {
        ...state,
        notes: action.notes,
        selectedNoteId: fallback.selectedNoteId,
        draft: fallback.draft,
        validationError: null,
        appError: null,
        deleteConfirmation: null,
      };
    }
    case 'deleteFailed':
      return {
        ...state,
        appError: action.message,
        deleteConfirmation: null,
      };
    default:
      return state;
  }
};
