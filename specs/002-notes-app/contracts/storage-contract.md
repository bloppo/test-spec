# Storage Contract: Small Notes App

## Scope

This contract defines how the app persists notes locally in the same browser with no backend.

## Storage Surface

- **Medium**: `window.localStorage`
- **Key**: `notes-app:notes:v1`
- **Format**:

```json
{
  "version": 1,
  "notes": [
    {
      "id": "string",
      "title": "string",
      "body": "string",
      "createdAt": "ISO-8601 string",
      "updatedAt": "ISO-8601 string"
    }
  ]
}
```

## Read Contract

**Traceability**: FR-002, IC-002, IC-006

- On app startup, the storage adapter reads the full value at `notes-app:notes:v1`.
- If the key is missing, the adapter returns an empty envelope.
- If JSON parsing fails or the shape is invalid, the adapter returns a recoverable error state for the UI to surface.
- The adapter must not silently coerce malformed note records into valid data.

## Write Contract

**Traceability**: FR-001, FR-005, FR-007, IC-001, IC-003, IC-004

- Create, update, and delete operations write the full envelope atomically through one adapter call.
- Successful create appends the new note, then persisted data is re-sorted by `updatedAt` descending when shown in the UI.
- Successful update replaces the existing note with the same `id` and a newer `updatedAt`.
- Successful delete removes the note from the persisted `notes` array.

## Failure Behavior

**Traceability**: FR-009, IC-001, IC-003, IC-004

- Storage exceptions must be returned as explicit failures.
- Caller keeps the current draft visible when create or update persistence fails.
- Caller keeps the last known saved note visible when delete persistence fails.
- No operation may report success before local storage write completes.

## Compatibility and Rollback Notes

**Traceability**: IC-005, IC-006

- Version `1` is the baseline schema for this feature.
- The current implementation leaves malformed or unreadable data untouched and surfaces an error instead of overwriting it.
- Manual rollback for local testing is to remove the `notes-app:notes:v1` key from browser local storage.
- Any future breaking change to note fields or storage shape must either:
  1. introduce a new versioned key and migration path, or
  2. migrate old data in a documented, test-covered read path.
- Migration guidance must be added before release of any breaking storage change.

