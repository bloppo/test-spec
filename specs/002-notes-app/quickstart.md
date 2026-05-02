# Quickstart: Small Notes App

## Goal

Run the `002-notes-app` feature as a very small Vite + React + TypeScript single-page app with browser-local persistence and no backend.

## Prerequisites

- Node.js 20 LTS or newer
- npm 10 or newer

## Setup

```bash
npm install
```

## Commands

```bash
npm run dev
npm test
npm run build
npm run preview
```

## Local Verification Flow

1. Start the app with `npm run dev`.
2. Create a note with a title and optional body.
3. Try saving with a blank title and confirm the inline validation error keeps the draft text.
4. Create multiple notes and confirm the list shows the most recently updated note first.
5. Reload the page and confirm the notes remain available.
6. Edit an existing note and confirm the same note updates in place.
7. Delete a note, cancel once, then confirm deletion and verify the next note or blank draft becomes active.

## Storage Key

- `notes-app:notes:v1`

## Rollback / Recovery Guidance

- To reset the app, remove the `notes-app:notes:v1` entry from browser local storage.
- If malformed local data is detected, the app shows an error and avoids silently overwriting unreadable content.
- Future breaking storage changes must use a new versioned key or include a documented migration path.

## Recorded Validation

Validated on 2026-05-02 from the repository root:

```bash
npm test
npm run build
```

Results:
- `npm test` passed: 12 test files, 22 tests.
- `npm run build` passed and emitted the production bundle to `dist/`.

