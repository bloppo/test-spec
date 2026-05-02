# Tasks: Small Notes App

**Input**: Design documents from `/specs/002-notes-app/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`, `contracts/ui-contract.md`, `contracts/storage-contract.md`

**Tests**: Test tasks are REQUIRED for every user story. Write each unit, contract, and integration test first, confirm it fails, then implement production code.

**Organization**: Tasks are grouped by user story so each slice can be implemented, verified, and demoed independently while staying aligned to the constitution.

## Constitution Alignment

- **Spec-First Delivery**: Every story phase below maps directly to `spec.md` user stories and requirement IDs.
- **Contracted Interfaces**: `contracts/ui-contract.md` and `contracts/storage-contract.md` are covered by explicit contract tests before implementation.
- **Test-First Changes**: Every user story starts with fail-first test tasks before reducer, storage, or UI work.
- **End-to-End Traceability**: Story labels (`[US1]`-`[US4]`) and final traceability tasks tie requirements, contracts, code paths, and tests together.
- **Keep It Small and Reversible**: Delivery is split into create, review, edit, and delete slices on a single-screen app with versioned local storage.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the Vite + React + TypeScript workspace and testing toolchain.

- [x] T001 Initialize the Vite React TypeScript app scaffold in `package.json`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, and `src/App.tsx`
- [x] T002 Add runtime and test scripts plus React, Vitest, jsdom, and Testing Library dependencies in `package.json`
- [x] T003 Configure browser test execution and shared assertions in `vite.config.ts` and `src/test/setup.ts`
- [x] T004 [P] Create the feature and test directory skeleton in `src/features/notes/components/.gitkeep`, `src/features/notes/model/.gitkeep`, `src/features/notes/state/.gitkeep`, `src/features/notes/storage/.gitkeep`, `src/features/notes/utils/.gitkeep`, `tests/contract/.gitkeep`, `tests/helpers/.gitkeep`, `tests/integration/.gitkeep`, and `tests/unit/.gitkeep`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Establish shared note models, storage boundaries, reducer state, and workspace shell before story work begins.

**⚠️ CRITICAL**: No user story work should begin until this phase is complete.

- [x] T005 Define shared note, draft, list-entry, delete-confirmation, and storage envelope types in `src/features/notes/model/note.ts`
- [x] T006 [P] Implement shared title validation and note ordering utilities in `src/features/notes/utils/noteValidation.ts` and `src/features/notes/utils/noteSorting.ts`
- [x] T007 [P] Implement the versioned local storage adapter surface and storage error types in `src/features/notes/storage/localNotesStorage.ts`
- [x] T008 [P] Implement the core notes reducer state, actions, and selectors in `src/features/notes/state/notesReducer.ts`
- [x] T009 Create the single-screen notes workspace shell in `src/App.tsx` and `src/features/notes/components/NotesWorkspace.tsx`
- [x] T010 Create reusable local storage mocks and note fixtures in `tests/helpers/localStorage.ts` and `tests/helpers/notes.ts`

**Checkpoint**: Foundation ready. User story work can proceed in priority order, with selected tasks running in parallel.

---

## Phase 3: User Story 1 - Capture a Note (Priority: P1) 🎯 MVP

**Goal**: Let the user enter a title and body, save a note locally, and keep entered text visible when validation or storage fails.

**Independent Test**: Open the app, create a note with a title and body, save it, and verify it appears immediately without losing draft text on validation failure.

### Tests for User Story 1 (REQUIRED) ⚠️

- [x] T011 [P] [US1] Write a fail-first UI contract test for create-note success and validation failure in `tests/contract/ui-create.contract.test.tsx`
- [x] T012 [P] [US1] Write fail-first unit tests for title validation and create reducer behavior in `tests/unit/notes-create.test.ts`
- [x] T013 [P] [US1] Write a fail-first create-note user flow integration test in `tests/integration/create-note-flow.test.tsx`

### Implementation for User Story 1

- [x] T014 [P] [US1] Implement note draft factories and create-note persistence behavior in `src/features/notes/model/note.ts` and `src/features/notes/storage/localNotesStorage.ts`
- [x] T015 [US1] Implement create-note reducer transitions and error preservation in `src/features/notes/state/notesReducer.ts`
- [x] T016 [P] [US1] Implement the note editor form with required-title validation and inline errors in `src/features/notes/components/NoteEditor.tsx`
- [x] T017 [US1] Wire create-note save flow, selection, and user-visible error messaging in `src/App.tsx` and `src/features/notes/components/NotesWorkspace.tsx`

**Checkpoint**: User Story 1 is a complete MVP slice and can be validated independently.

---

## Phase 4: User Story 2 - Review Saved Notes (Priority: P2)

**Goal**: Load saved notes from browser storage, show a clear empty state, list notes in default order, and open a selected note.

**Independent Test**: Seed local storage with multiple notes, open the app, confirm notes load in most-recently-updated order, open any note, and verify the same notes remain after reload.

### Tests for User Story 2 (REQUIRED) ⚠️

- [x] T018 [P] [US2] Write fail-first storage contract tests for envelope reads, writes, and malformed-data recovery in `tests/contract/storage-notes.contract.test.ts`
- [x] T019 [P] [US2] Write fail-first unit tests for note sorting and storage adapter load behavior in `tests/unit/notes-list-and-storage.test.ts`
- [x] T020 [P] [US2] Write a fail-first list-open-reload integration test in `tests/integration/list-and-persist-flow.test.tsx`

### Implementation for User Story 2

- [x] T021 [P] [US2] Implement storage envelope parsing, empty-result handling, and recoverable load errors in `src/features/notes/storage/localNotesStorage.ts`
- [x] T022 [P] [US2] Implement list-entry mapping and deterministic most-recently-updated ordering in `src/features/notes/model/note.ts` and `src/features/notes/utils/noteSorting.ts`
- [x] T023 [P] [US2] Implement the notes list and empty state UI in `src/features/notes/components/NotesList.tsx` and `src/features/notes/components/EmptyState.tsx`
- [x] T024 [US2] Wire app hydration, note selection, and persisted reload behavior in `src/App.tsx` and `src/features/notes/components/NotesWorkspace.tsx`

**Checkpoint**: User Stories 1 and 2 work independently, and saved notes remain usable after reload.

---

## Phase 5: User Story 3 - Update an Existing Note (Priority: P3)

**Goal**: Let the user edit an existing note while preserving the same note identity, keeping unsaved edits visible on failure, and reordering by most recent update.

**Independent Test**: Seed or create a note, open it for editing, update title or body, save, and verify the same note ID now shows updated content everywhere.

### Tests for User Story 3 (REQUIRED) ⚠️

- [x] T025 [P] [US3] Write a fail-first UI contract test for note updates and failure-state draft preservation in `tests/contract/ui-update.contract.test.tsx`
- [x] T026 [P] [US3] Write fail-first unit tests for edit reducer behavior and stable note identity in `tests/unit/notes-update.test.ts`
- [x] T027 [P] [US3] Write a fail-first edit-note integration test covering retry after save failure in `tests/integration/edit-note-flow.test.tsx`

### Implementation for User Story 3

- [x] T028 [P] [US3] Implement update-note persistence behavior and timestamp rules in `src/features/notes/storage/localNotesStorage.ts` and `src/features/notes/model/note.ts`
- [x] T029 [US3] Implement edit-mode reducer transitions and failed-save draft preservation in `src/features/notes/state/notesReducer.ts`
- [x] T030 [P] [US3] Update the editor to preload selected notes and preserve unsaved edits in `src/features/notes/components/NoteEditor.tsx`
- [x] T031 [US3] Wire selected-note update flow and list reordering in `src/App.tsx` and `src/features/notes/components/NotesWorkspace.tsx`

**Checkpoint**: User Stories 1-3 are independently functional, including stable-ID edits and visible retry paths.

---

## Phase 6: User Story 4 - Remove an Unneeded Note (Priority: P4)

**Goal**: Require explicit delete confirmation, remove confirmed notes immediately after persistence succeeds, and preserve the note when deletion is canceled or fails.

**Independent Test**: Seed or create a note, trigger delete, cancel once to confirm the note remains, then confirm deletion and verify it disappears from list and active view.

### Tests for User Story 4 (REQUIRED) ⚠️

- [x] T032 [P] [US4] Write a fail-first UI contract test for delete confirmation, cancel, and failure behavior in `tests/contract/ui-delete.contract.test.tsx`
- [x] T033 [P] [US4] Write fail-first unit tests for delete confirmation state and post-delete selection fallback in `tests/unit/notes-delete.test.ts`
- [x] T034 [P] [US4] Write a fail-first delete-note integration test for confirm, cancel, and error paths in `tests/integration/delete-note-flow.test.tsx`

### Implementation for User Story 4

- [x] T035 [P] [US4] Implement delete confirmation data and remove-note persistence behavior in `src/features/notes/model/note.ts` and `src/features/notes/storage/localNotesStorage.ts`
- [x] T036 [US4] Implement delete confirmation reducer transitions and selection fallback rules in `src/features/notes/state/notesReducer.ts`
- [x] T037 [P] [US4] Implement the inline delete confirmation UI in `src/features/notes/components/DeleteConfirmation.tsx` and `src/features/notes/components/NotesList.tsx`
- [x] T038 [US4] Wire confirmed delete, cancellation, and delete error messaging in `src/App.tsx` and `src/features/notes/components/NotesWorkspace.tsx`

**Checkpoint**: All four user stories are independently testable and satisfy the required CRUD behavior for one user.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Finish traceability, rollback notes, and full feature validation.

- [x] T039 [P] Add the end-to-end traceability matrix for `US1`-`US4`, `FR-001`-`FR-012`, and `IC-001`-`IC-006` in `specs/002-notes-app/traceability.md`
- [x] T040 [P] Document final quickstart verification steps and local-storage rollback guidance in `specs/002-notes-app/quickstart.md` and `specs/002-notes-app/contracts/storage-contract.md`
- [x] T041 Run the full build and test validation from `package.json` scripts and record the results in `specs/002-notes-app/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1: Setup** → no dependencies
- **Phase 2: Foundational** → depends on Phase 1 and blocks all user stories
- **Phase 3: US1** → depends on Phase 2
- **Phase 4: US2** → depends on Phase 2 and can be tested with seeded local storage even before US1 is merged
- **Phase 5: US3** → depends on Phase 2; practical UI wiring is easiest after US2 because note selection is already in place
- **Phase 6: US4** → depends on Phase 2; practical UI wiring is easiest after US2 because delete acts on listed or selected notes
- **Phase 7: Polish** → depends on all completed user stories

### User Story Dependency Graph

```text
Setup -> Foundational -> US1 -> US2 -> US3 -> US4 -> Polish
                         └------> US2
                         └--------------> US3
                         └----------------------> US4
```

### Within Each User Story

- Write contract, unit, and integration tests first.
- Confirm tests fail before changing production code.
- Implement model/storage behavior before reducer wiring.
- Implement reducer behavior before final UI wiring.
- Validate the story independently before moving to the next priority slice.

### Parallel Opportunities

- `T004` can run while setup files from `T001`-`T003` are being finalized.
- `T006`-`T008` can run in parallel after `T005` establishes shared domain types.
- For every user story, all test tasks marked `[P]` can run in parallel.
- Within each user story, component work and storage/model work marked `[P]` can run in parallel once the tests exist.
- `T039` and `T040` can run in parallel after story implementation stabilizes.

---

## Parallel Example: User Story 1

```text
T011 [US1] tests/contract/ui-create.contract.test.tsx
T012 [US1] tests/unit/notes-create.test.ts
T013 [US1] tests/integration/create-note-flow.test.tsx
```

```text
T014 [US1] src/features/notes/model/note.ts + src/features/notes/storage/localNotesStorage.ts
T016 [US1] src/features/notes/components/NoteEditor.tsx
```

## Parallel Example: User Story 2

```text
T018 [US2] tests/contract/storage-notes.contract.test.ts
T019 [US2] tests/unit/notes-list-and-storage.test.ts
T020 [US2] tests/integration/list-and-persist-flow.test.tsx
```

```text
T021 [US2] src/features/notes/storage/localNotesStorage.ts
T022 [US2] src/features/notes/model/note.ts + src/features/notes/utils/noteSorting.ts
T023 [US2] src/features/notes/components/NotesList.tsx + src/features/notes/components/EmptyState.tsx
```

## Parallel Example: User Story 3

```text
T025 [US3] tests/contract/ui-update.contract.test.tsx
T026 [US3] tests/unit/notes-update.test.ts
T027 [US3] tests/integration/edit-note-flow.test.tsx
```

```text
T028 [US3] src/features/notes/storage/localNotesStorage.ts + src/features/notes/model/note.ts
T030 [US3] src/features/notes/components/NoteEditor.tsx
```

## Parallel Example: User Story 4

```text
T032 [US4] tests/contract/ui-delete.contract.test.tsx
T033 [US4] tests/unit/notes-delete.test.ts
T034 [US4] tests/integration/delete-note-flow.test.tsx
```

```text
T035 [US4] src/features/notes/model/note.ts + src/features/notes/storage/localNotesStorage.ts
T037 [US4] src/features/notes/components/DeleteConfirmation.tsx + src/features/notes/components/NotesList.tsx
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Setup.
2. Complete Foundational work.
3. Complete User Story 1.
4. Validate the create-note flow independently.
5. Stop and demo the MVP before adding list, edit, or delete behavior.

### Incremental Delivery

1. Setup + Foundational establish the shared shell, reducer, and storage boundaries.
2. Deliver **US1** for note capture.
3. Deliver **US2** for list, open, and persistence visibility.
4. Deliver **US3** for updates with stable note identity.
5. Deliver **US4** for confirmed deletion and cleanup.
6. Finish with traceability, rollback notes, and full validation.

### Readiness for `/speckit.implement`

- All tasks use the required checklist format.
- All user stories include fail-first unit, contract, and integration tests.
- File paths are explicit for every task.
- Dependencies, parallel work, MVP scope, and constitution traceability are defined.

