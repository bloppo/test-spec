# Data Model: Small Notes App

## Entities

### 1. Note

| Field | Type | Required | Rules | Notes |
|---|---|---:|---|---|
| `id` | string | Yes | Unique per note; generated on create | Use stable identity across edits |
| `title` | string | Yes | Trimmed value must be non-empty | Required by FR-008 |
| `body` | string | Yes | May be empty; preserve line breaks and special characters | Plain text only |
| `createdAt` | string | Yes | ISO-8601 timestamp | Set once on create |
| `updatedAt` | string | Yes | ISO-8601 timestamp | Updated on every successful save |

**Relationships**
- One `Note` produces one derived `NotesListEntry` view.
- One `Note` may be the current selected note in the app state.

**Validation rules**
- `title.trim().length > 0`
- `body` may be empty
- Editing a note must preserve `id`
- Saving a failed edit must not overwrite the last persisted valid `Note`

**State transitions**
- `draft` → `saved`
- `saved` → `updated`
- `saved` → `deleted`

### 2. NoteDraft

| Field | Type | Required | Rules | Notes |
|---|---|---:|---|---|
| `title` | string | Yes | Can be empty while typing; invalid at save time | Preserved on validation/storage failure |
| `body` | string | Yes | Free-form plain text | Preserved exactly |
| `sourceNoteId` | string \| null | No | Null for new note; note id for edit mode | Distinguishes create vs edit |

**Purpose**
- Holds user-entered values before successful persistence.
- Supports FR-009 by preserving unsaved text on failures.

### 3. NotesListEntry

| Field | Type | Required | Rules | Notes |
|---|---|---:|---|---|
| `id` | string | Yes | Mirrors `Note.id` | Selection key |
| `titlePreview` | string | Yes | Derived from full title | UI may truncate visually only |
| `bodyPreview` | string | No | Optional short excerpt from body | Helps identification in list |
| `updatedAt` | string | Yes | Mirrors `Note.updatedAt` | Used for default ordering |

**Purpose**
- Derived UI representation used by the notes list.
- Not persisted separately.

### 4. DeletionConfirmation

| Field | Type | Required | Rules | Notes |
|---|---|---:|---|---|
| `noteId` | string | Yes | Must reference an existing note before confirm | Candidate for deletion |
| `status` | `idle` \| `pending` | Yes | `pending` only after explicit user initiation | Enforces FR-006 |

**State transitions**
- `idle` → `pending` when user initiates delete
- `pending` → `idle` when user cancels
- `pending` → note removed when user confirms and persistence succeeds

### 5. LocalNotesStorageEnvelope

| Field | Type | Required | Rules | Notes |
|---|---|---:|---|---|
| `version` | number | Yes | Starts at `1` | Supports future migration |
| `notes` | `Note[]` | Yes | Array of persisted notes | Source for app rehydration |

**Purpose**
- Defines the persisted storage contract for same-browser note recovery.

## Derived Rules

- Default note order is descending `updatedAt`, with deterministic fallback when timestamps match.
- Empty state is shown when persisted notes count is zero.
- Deleting the selected note should move selection to the next available note or to a blank create state when none remain.
- Save, load, and delete failures must leave the last valid persisted envelope unchanged.

## Traceability

- **US1 / FR-001 / FR-008 / FR-009**: `Note`, `NoteDraft`
- **US2 / FR-002 / FR-003 / FR-004 / FR-010 / FR-011**: `Note`, `NotesListEntry`, `LocalNotesStorageEnvelope`
- **US3 / FR-005 / FR-009**: `Note`, `NoteDraft`
- **US4 / FR-006 / FR-007**: `DeletionConfirmation`, `Note`

