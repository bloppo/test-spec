# Quickstart: Date and Time Display

## Goal

Validate the `003-date-and-time` feature: immediate local date/time visibility, automatic minute-boundary refresh, and responsive readability on the existing notes main screen.

## Prerequisites

- Node.js 20+ (validated on Node 22)
- npm 10+

## Setup

```bash
npm install
```

## Commands

```bash
npm run dev
npm test
npm run build
```

## Local Verification Flow

1. Run `npm run dev` and open the app.
2. Confirm the header immediately shows both **Date** and **Time**.
3. Leave the app open until the next minute boundary and confirm the displayed time changes automatically.
4. Resize to narrow mobile width (around 320-360 px) and confirm no horizontal scrolling and no overlap with notes controls.
5. Keep the app open across a minute or midnight boundary (or simulate with fake timers in tests) and confirm time/date continue to update.

## Automated Validation

Validated on 2026-05-03 from repository root:

```bash
npm test
npm run build
```

Results:
- `npm test` passed: 15 files, 31 tests.
- `npm run build` passed: Vite production build emitted to `dist/`.

## Rollback Guidance

- Remove `DateTimeDisplay` from `NotesWorkspace` header and remove references in:
  - `src/features/notes/components/NotesWorkspace.tsx`
  - `src/features/notes/components/DateTimeDisplay.tsx`
  - `src/features/notes/utils/dateTime.ts`
  - `src/App.css`
  - `tests/unit/date-time.test.ts`
  - `tests/contract/ui-date-time.contract.test.tsx`
  - `tests/integration/date-time-flow.test.tsx`
- No storage migration or persisted data rollback is required for this feature.


