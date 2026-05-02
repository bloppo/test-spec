# Research: Small Notes App

## Decision 1: Use the Vite React TypeScript starter

- **Decision**: Build the feature as a Vite + React + TypeScript single-page app.
- **Rationale**: This matches the explicit implementation constraints, keeps setup small, provides fast local iteration, and avoids framework features the spec does not need.
- **Alternatives considered**:
  - Create React App — heavier and less current than Vite.
  - Next.js — adds routing and server-oriented behavior outside scope.
  - Plain TypeScript without React — increases manual UI state wiring for no clear benefit.

## Decision 2: Keep the app to one route and one main screen

- **Decision**: Use a single-screen layout with a notes list, an editor area, and inline delete confirmation behavior.
- **Rationale**: The spec only requires fast create, review, edit, and delete flows for one user. A single screen minimizes navigation friction and keeps the design reversible.
- **Alternatives considered**:
  - Multi-route UI — unnecessary complexity for four small flows.
  - Modal-only editing — risks extra state complexity and slower note switching.

## Decision 3: Use React-managed local state with a reducer and a thin localStorage adapter

- **Decision**: Keep active app state in React via `useReducer`, then persist the saved-note collection through a dedicated `localStorage` adapter.
- **Rationale**: This satisfies the user constraint to keep state in-browser and local first while still meeting FR-002 persistence requirements. A reducer makes create, update, delete, selection, and error transitions explicit and easy to unit test.
- **Alternatives considered**:
  - Context + reducer — unnecessary for a very small single-page app.
  - Redux/Zustand — extra dependency and abstraction beyond current scope.
  - localStorage as the direct source of truth — harder to test and less predictable for UI transitions.

## Decision 4: Store notes in a versioned local storage envelope

- **Decision**: Persist data under a single versioned key, such as `notes-app:notes:v1`, with an envelope that contains schema version and notes.
- **Rationale**: A versioned envelope keeps the implementation small now while reserving a simple migration path for any future breaking change, supporting IC-005 and IC-006.
- **Alternatives considered**:
  - Multiple keys per note — more write paths and cleanup cases.
  - Unversioned raw array — simpler today but weaker for compatibility and migration guidance.

## Decision 5: Keep runtime dependencies minimal and use Vitest for test-first delivery

- **Decision**: Limit runtime dependencies to React and ReactDOM, and use Vitest + React Testing Library + user-event as development-time test tools.
- **Rationale**: This preserves a minimal production bundle while supporting the constitution requirement for fail-first unit and user-flow tests.
- **Alternatives considered**:
  - Cypress or Playwright — strong tools, but heavier than necessary for a small local SPA at planning stage.
  - No integration-style UI tests — violates the constitution.

## Decision 6: Order notes by most recently updated first

- **Decision**: Sort notes descending by `updatedAt`, with stable fallback to `createdAt` and then `id` when timestamps match.
- **Rationale**: This implements the assumption and FR-011 consistently, keeps recently edited notes easy to find, and provides deterministic test coverage.
- **Alternatives considered**:
  - Alphabetical order — easier to scan by title but conflicts with the spec assumption.
  - Creation order only — does not help the user find recently updated notes.

## Decision 7: Treat storage failures as explicit user-visible errors without dropping unsaved edits

- **Decision**: On load/save/delete persistence failures, keep the current draft visible, leave last known saved data unchanged, and surface a clear error message.
- **Rationale**: This is required by FR-009 and the edge-case expectations around temporary failures.
- **Alternatives considered**:
  - Silent retries only — risks hidden data loss and unclear behavior.
  - Clearing the draft on failure — violates the specification.

