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

## 5. Visual States

**Traceability**: US2 scenario 4, US3 scenario 3, FR-013, FR-014, FR-015, FR-016, IC-007

**Primary action button (Save note / Update note)**
- MUST render with a visually distinct filled style using a primary color.
- MUST show a hover state that acknowledges user interaction.

**Destructive action button (Delete note / Delete permanently)**
- MUST render with a visually distinct outlined or tinted danger style.
- MUST be visually distinguishable from the primary action without relying on color alone.

**Selected note in list**
- MUST show a visible selected-state treatment (background tint + left-border accent or
  equivalent) distinguishable from non-selected list items.

**Focused form fields (title, body)**
- MUST show a visible focus indicator (colored border ring or equivalent) when focused.
- MUST NOT suppress the browser focus outline without a visible replacement.

**Validation and error messages**
- MUST render in a visually distinct danger/error color.
- MUST use `role="alert"` so the message is programmatically associated with the error condition.
- MUST remain visually distinguishable from normal helper or placeholder text.

**Responsive layout**
- At 320 px, 768 px, and desktop widths, all primary actions MUST remain visible and operable
  without horizontal scrolling.
- List and editor panels MUST stack vertically on narrow screens and display side-by-side on
  wider screens.

## Compatibility Notes

- Any future change to required note fields, note ordering, or delete confirmation behavior must update this contract first.
- Any future change to layout, visual states, or responsive behavior must preserve readability,
  focus visibility, and action clarity per IC-007.
- Any user-visible breaking change must document migration or transition guidance alongside the storage contract.

