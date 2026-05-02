# UI Contract: Small Notes App

## Scope

This contract defines the user-facing behavior for create, list/open, update, and delete flows in the single-page notes app.

## 1. Create Note

**Traceability**: US1, FR-001, FR-008, FR-009, IC-001

**Input**
- `title: string`
- `body: string`

**Preconditions**
- App is loaded.
- User is in create mode or has cleared selection.

**Success behavior**
- Save creates a new note with stable `id`, `createdAt`, and `updatedAt`.
- New note appears in the notes list immediately.
- New note becomes the selected note after save.
- Notes list order updates so the saved note is shown according to most-recently-updated sort.

**Failure behavior**
- Empty trimmed title blocks save.
- Validation error message is shown inline and body text remains intact.
- Storage save failure shows a clear user-visible error and preserves the full draft.

## 2. List and Open Notes

**Traceability**: US2, FR-002, FR-003, FR-004, FR-010, FR-011, IC-002

**Input**
- Existing persisted notes from the local storage contract.
- User selection of a note entry.

**Success behavior**
- App loads all saved notes on startup.
- When no notes exist, app shows a clear empty state and an affordance to create the first note.
- Notes render in descending `updatedAt` order.
- Each list entry exposes enough identifying information to choose the intended note.
- Selecting a note loads its full saved title and body into the editor/view state.

**Failure behavior**
- Invalid or unreadable persisted data shows a clear load error.
- App must avoid silent data loss; if recovery is not possible, it falls back to empty state while preserving the error message.

## 3. Update Note

**Traceability**: US3, FR-005, FR-009, IC-003

**Input**
- Existing `noteId`
- Edited `title` and `body`

**Success behavior**
- Save updates the existing note with the same `id`.
- `updatedAt` changes; `createdAt` does not.
- Updated values appear in both editor and notes list immediately.
- Updated note reorders in the list if required by most-recently-updated sorting.

**Failure behavior**
- Validation or storage failures keep the last persisted note unchanged.
- Unsaved edits remain visible so the user can retry.

## 4. Delete Note

**Traceability**: US4, FR-006, FR-007, IC-004

**Input**
- Existing `noteId`
- Explicit confirm or cancel action

**Success behavior**
- Delete requires a confirmation step before removal.
- Confirmed delete removes the note from list and active view immediately after persistence succeeds.
- If the deleted note was selected, selection moves to another note or to a blank create state.

**Failure behavior**
- Cancel leaves the note unchanged.
- Storage delete failure leaves the note visible and shows a clear user-visible error.

## Compatibility Notes

- Any future change to required note fields, note ordering, or delete confirmation behavior must update this contract first.
- Any user-visible breaking change must document migration or transition guidance alongside the storage contract.

