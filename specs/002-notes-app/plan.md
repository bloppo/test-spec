# Implementation Plan: Small Notes App

**Branch**: `002-notes-app` | **Date**: 2026-05-02 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-notes-app/spec.md`

## Summary

Build a very small single-page notes app for one personal user. The user can create, review,
edit, and delete plain-text notes. Each note has a required title and an optional body. Notes
persist in browser `localStorage` under a versioned key and survive page refresh and browser
restart. A CSS-only visual refresh (FR-013 to FR-016) adds two-column layout, distinct visual
states for all actions, responsive layout down to 320 px, and readable handling of long content —
delivered with no new runtime dependencies. Delivery is sliced into four independently testable
story increments: capture, review/persist, edit, and delete.

## Technical Context

**Language/Version**: TypeScript 5.6 with Node 22 LTS  
**Primary Dependencies**: React 18, ReactDOM 18 (runtime only); Vite 8, Vitest 4,
@vitejs/plugin-react, React Testing Library + user-event, jsdom (dev only)  
**Storage**: `window.localStorage`, key `notes-app:notes:v1`, versioned JSON envelope  
**Testing**: Vitest + React Testing Library + user-event; unit, contract, and integration test types  
**Target Platform**: Modern evergreen browsers (Chrome, Firefox, Safari, Edge); responsive to 320 px  
**Project Type**: Single-page web application — no backend, no server, no routing  
**Performance Goals**: All UI interactions feel instant; localStorage reads/writes complete
synchronously well within a perceptible frame for note counts under 1000  
**Constraints**: No backend, no network calls, no authentication, no external state library;
runtime bundle stays minimal (React + ReactDOM only)  
**Scale/Scope**: Single user, single device/browser, plain text, up to ~1000 notes;
no multi-user, no sync, no cloud

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Initial Gate — 2026-05-02

**I. Spec-First Delivery** — **PASS**  
`spec.md` (status: Approved, 2026-05-02) defines four prioritized user stories. Every planned
workstream (capture, review/persist, edit, delete, visual polish) maps to at least one user story
and requirement (FR-001 to FR-016).

**II. Contracted Interfaces** — **PASS**  
`contracts/ui-contract.md` and `contracts/storage-contract.md` are defined before implementation.
IC-001 to IC-007 cover all four CRUD flows plus visual-state and responsive-behavior compatibility
expectations. The UI contract carries an explicit Visual States section covering FR-014 behavior.

**III. Test-First Changes** — **PASS**  
Each user story has fail-first unit, contract, and integration test tasks in `tasks.md` ordered
before their implementation tasks. Visual requirements (FR-013 to FR-016) are covered by UI
contract tests asserting focus indicators, button role distinction, selected-state contrast, and
responsive layout at 320 px, 768 px, and desktop widths.

**IV. End-to-End Traceability** — **PASS**  
All spec requirement IDs (FR-001 to FR-016, IC-001 to IC-007, SC-001 to SC-009) appear in
`data-model.md`, UI and storage contracts, `tasks.md` story labels, and `traceability.md`.

**V. Keep It Small and Reversible** — **PASS**  
Delivery is sliced along user story boundaries. Visual changes are CSS-only with no structural
component changes to existing React components required for FR-013 to FR-016, making them
trivially revertable. The versioned storage key supports future migration without breaking data.

### Post-Design Re-check — 2026-05-02

All five gates remain **PASS**. No waivers required.

## Project Structure

### Documentation (this feature)

```text
specs/002-notes-app/
├── plan.md                  # This file
├── spec.md                  # Approved feature specification
├── research.md              # Technical decisions (Phase 0)
├── data-model.md            # Entity definitions (Phase 1)
├── quickstart.md            # Dev setup, commands, and acceptance checklist
├── traceability.md          # Requirement-to-code-to-test matrix
├── tasks.md                 # Ordered task list (speckit.tasks output)
├── checklists/
│   └── requirements.md
└── contracts/
    ├── ui-contract.md
    └── storage-contract.md
```

### Source Code (repository root)

```text
src/
├── App.tsx                          # Root component: state, storage wiring, layout shell
├── App.css                          # Two-column workspace grid and panel card styles
├── main.tsx                         # Vite entry point (imports index.css)
├── index.css                        # Design tokens, global reset, base typography
├── vite-env.d.ts
└── features/notes/
    ├── components/
    │   ├── NotesWorkspace.tsx       # Workspace shell: list panel + editor panel
    │   ├── NotesList.tsx            # Scrollable list with selected-state highlight
    │   ├── NoteEditor.tsx           # Title/body form; primary save, danger delete buttons
    │   ├── EmptyState.tsx           # Zero-note prompt and create affordance
    │   └── DeleteConfirmation.tsx   # Inline confirm/cancel widget
    ├── model/
    │   └── note.ts
    ├── state/
    │   └── notesReducer.ts
    ├── storage/
    │   └── localNotesStorage.ts
    └── utils/
        ├── noteSorting.ts
        └── noteValidation.ts

tests/
├── contract/
├── integration/
├── unit/
└── helpers/
```

**Structure Decision**: Single project rooted at the repository root. Notes feature code is
isolated under `src/features/notes/`. Visual polish is fully contained to `src/index.css` and
`src/App.css` with no structural component changes required for FR-013 to FR-016.

## Visual Design Decisions (FR-013 to FR-016)

### Layout and hierarchy — FR-013
Two-column layout on desktop: `280px` fixed list panel left, editor fills remaining width right.
Both panels are card surfaces with a subtle border and drop shadow. On viewports narrower than
`640px`, columns stack vertically (list above editor) with no horizontal scrolling.

### Visual states — FR-014
| Element | State | Treatment |
|---|---|---|
| Save / Update note | Default | Solid primary fill, white text |
| Save / Update note | Hover | Brightness 0.93 |
| Delete note | Default | White bg, danger border + text |
| Delete note | Hover | Light danger tint bg |
| Note list item | Selected | Left-border accent, light primary tint bg |
| Note list item | Hover | Subtle background lift |
| Title / body field | Focus | Primary-color 3 px border ring |
| Validation / error | Any | Danger-color text, `role="alert"`, visually distinct |

All focus indicators use a visible ring; browser defaults are never removed without a replacement.

### Responsive behavior — FR-015
Grid collapses to single column at `640px`. All controls reachable at `320px` minimum width.
List title previews use `text-overflow: ellipsis` on a single line. Editor `textarea` scrolls
vertically; no horizontal overflow at any supported width.

### Readable content — FR-016
List entries: title truncated to one line with ellipsis; muted `updatedAt` timestamp shown.
Editor textarea: `min-height: 240px`, flexible vertical growth, `white-space: pre-wrap` to
preserve line breaks and special characters. Critical controls (Save, Delete, Cancel) never
clip or overlap content.

## Complexity Tracking

No constitution violations. No complexity justification required.
