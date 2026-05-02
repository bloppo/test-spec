# Traceability Matrix: Small Notes App

| Story / Requirement | Code Paths | Tests |
|---|---|---|
| US1 | `src/App.tsx`, `src/features/notes/components/NoteEditor.tsx`, `src/features/notes/state/notesReducer.ts`, `src/features/notes/storage/localNotesStorage.ts`, `src/features/notes/utils/noteValidation.ts` | `tests/contract/ui-create.contract.test.tsx`, `tests/integration/create-note-flow.test.tsx`, `tests/unit/notes-create.test.ts` |
| US2 | `src/App.tsx`, `src/features/notes/components/EmptyState.tsx`, `src/features/notes/components/NotesList.tsx`, `src/features/notes/model/note.ts`, `src/features/notes/storage/localNotesStorage.ts`, `src/features/notes/utils/noteSorting.ts` | `tests/contract/storage-notes.contract.test.ts`, `tests/integration/list-and-persist-flow.test.tsx`, `tests/unit/notes-list-and-storage.test.ts` |
| US3 | `src/App.tsx`, `src/features/notes/components/NoteEditor.tsx`, `src/features/notes/state/notesReducer.ts`, `src/features/notes/storage/localNotesStorage.ts`, `src/features/notes/model/note.ts` | `tests/contract/ui-update.contract.test.tsx`, `tests/integration/edit-note-flow.test.tsx`, `tests/unit/notes-update.test.ts` |
| US4 | `src/App.tsx`, `src/features/notes/components/DeleteConfirmation.tsx`, `src/features/notes/components/NotesList.tsx`, `src/features/notes/state/notesReducer.ts`, `src/features/notes/storage/localNotesStorage.ts` | `tests/contract/ui-delete.contract.test.tsx`, `tests/integration/delete-note-flow.test.tsx`, `tests/unit/notes-delete.test.ts` |

## Requirement Coverage

| ID | Covered By |
|---|---|
| FR-001 | Create editor, storage create flow, `ui-create.contract`, `create-note-flow`, `notes-create` |
| FR-002 | `localNotesStorage.load`, app hydration, `storage-notes.contract`, `list-and-persist-flow` |
| FR-003 | `NotesList`, workspace shell, `list-and-persist-flow` |
| FR-004 | selection reducer + editor preload, `list-and-persist-flow` |
| FR-005 | update storage + reducer + editor, `ui-update.contract`, `edit-note-flow`, `notes-update` |
| FR-006 | `DeleteConfirmation`, reducer confirmation state, `ui-delete.contract`, `notes-delete` |
| FR-007 | delete flow wiring and list refresh, `delete-note-flow` |
| FR-008 | `validateNoteTitle`, editor inline validation, `ui-create.contract`, `notes-create` |
| FR-009 | reducer failure paths retain draft, `ui-create.contract`, `ui-update.contract`, `edit-note-flow`, `notes-update` |
| FR-010 | `EmptyState`, hydration fallback, `list-and-persist-flow` |
| FR-011 | `noteSorting`, sorted notes list, `notes-list-and-storage`, `list-and-persist-flow` |
| FR-012 | Single-screen local-only app shape in `src/App.tsx` and `NotesWorkspace.tsx` |
| IC-001 | `ui-create.contract.test.tsx`, create save flow |
| IC-002 | `storage-notes.contract.test.ts`, `list-and-persist-flow.test.tsx` |
| IC-003 | `ui-update.contract.test.tsx`, `edit-note-flow.test.tsx` |
| IC-004 | `ui-delete.contract.test.tsx`, `delete-note-flow.test.tsx` |
| IC-005 | Versioned storage contract and updated docs in `contracts/storage-contract.md` |
| IC-006 | Versioned key, malformed-data recovery tests, rollback guidance in quickstart |

## Validation Summary

- `npm test` ✅ 12 files / 22 tests passed.
- `npm run build` ✅ production build completed.

