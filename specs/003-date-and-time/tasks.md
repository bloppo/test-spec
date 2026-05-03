# Tasks: Date and Time Display

**Input**: Design documents from `/specs/003-date-and-time/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/ui-date-time-contract.md`, `quickstart.md`

**Tests**: Test tasks are required per story by constitution/test-first requirements in `spec.md` and `plan.md`.

**Organization**: Tasks are grouped by user story so each story can be implemented and validated independently.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Prepare shared test harness and feature workspace for predictable date/time behavior.

- [x] T001 Confirm feature scope and traceability anchors in specs/003-date-and-time/plan.md
- [x] T002 Create deterministic fake-time helper utilities in tests/helpers/dateTimeHarness.ts
- [x] T003 [P] Create Notes workspace render helper for date/time scenarios in tests/helpers/renderNotesWorkspace.tsx

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Establish shared primitives and layout hooks required by all stories.

**⚠️ CRITICAL**: Complete this phase before starting user story implementation.

- [x] T004 Define shared local date/time formatting API in src/features/notes/utils/dateTime.ts
- [x] T005 [P] Add stable date-time mount region and selectors in src/features/notes/components/NotesWorkspace.tsx
- [x] T006 [P] Add base header/date-time layout classes and tokens in src/App.css

**Checkpoint**: Foundational utilities and layout hooks are ready.

---

## Phase 3: User Story 1 - See the Current Date and Time Immediately (Priority: P1) 🎯 MVP

**Goal**: Show current local date and time immediately on the existing main screen header.

**Independent Test**: Launch app and verify date/time are visible instantly on the main screen without navigation.

### Tests for User Story 1 (write first, expect failures)

- [x] T007 [P] [US1] Add unit tests for immediate locale-aware formatting outputs in tests/unit/date-time.test.ts
- [x] T008 [P] [US1] Add contract test for immediate date/time visibility on main screen in tests/contract/ui-date-time.contract.test.tsx

### Implementation for User Story 1

- [x] T009 [P] [US1] Implement initial date/time display markup with accessible labels in src/features/notes/components/DateTimeDisplay.tsx
- [x] T010 [US1] Mount DateTimeDisplay into existing header without new routes in src/features/notes/components/NotesWorkspace.tsx
- [x] T011 [US1] Wire formatter helpers and machine-readable datetime attributes in src/features/notes/components/DateTimeDisplay.tsx
- [x] T012 [US1] Record US1 requirement-to-test mapping updates in specs/003-date-and-time/traceability.md

**Checkpoint**: US1 works independently and satisfies FR-001/FR-002/FR-005.

---

## Phase 4: User Story 2 - See the Time Update Automatically (Priority: P2)

**Goal**: Keep displayed time/date current with automatic minute-boundary refresh while mounted.

**Independent Test**: Keep app open until the next minute boundary and verify time changes automatically; verify date updates when local midnight is crossed.

### Tests for User Story 2 (write first, expect failures)

- [x] T013 [P] [US2] Add integration fake-timer test for minute-boundary refresh and midnight rollover in tests/integration/date-time-flow.test.tsx
- [x] T014 [P] [US2] Extend contract assertions for refresh cadence and cleanup on unmount in tests/contract/ui-date-time.contract.test.tsx

### Implementation for User Story 2

- [x] T015 [US2] Implement 1000ms interval tick and cleanup lifecycle in src/features/notes/components/DateTimeDisplay.tsx
- [x] T016 [US2] Recompute display values from local system context on each tick in src/features/notes/components/DateTimeDisplay.tsx
- [x] T017 [US2] Update US2 traceability links for FR-003/FR-004/FR-008 coverage in specs/003-date-and-time/traceability.md

**Checkpoint**: US2 refresh behavior works independently and meets IC-002/IC-003.

---

## Phase 5: User Story 3 - Read the Display Clearly on Desktop and Mobile (Priority: P3)

**Goal**: Keep date/time display readable and visually consistent across desktop and narrow mobile widths.

**Independent Test**: Verify desktop and 320-360px widths keep display readable, aligned, and free of horizontal scrolling or control overlap.

### Tests for User Story 3 (write first, expect failures)

- [x] T018 [P] [US3] Add contract viewport/readability assertions for date-time layout in tests/contract/ui-date-time.contract.test.tsx
- [x] T019 [P] [US3] Add integration checks for no overlap and no horizontal scrolling in tests/integration/date-time-flow.test.tsx

### Implementation for User Story 3

- [x] T020 [P] [US3] Implement responsive date-time card styles for desktop/mobile readability in src/App.css
- [x] T021 [US3] Apply semantic responsive class structure for display containers in src/features/notes/components/DateTimeDisplay.tsx
- [x] T022 [US3] Adjust header alignment to preserve notes controls visibility in src/features/notes/components/NotesWorkspace.tsx
- [x] T023 [US3] Update US3 layout consistency traceability references in specs/003-date-and-time/traceability.md

**Checkpoint**: US3 layout/readability passes responsive compatibility expectations.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, documentation sync, and regression confidence across all stories.

- [x] T024 [P] Run and document quickstart verification outcomes in specs/003-date-and-time/quickstart.md
- [x] T025 [P] Refine component comments and remove dead styling hooks in src/features/notes/components/DateTimeDisplay.tsx
- [x] T026 Verify rollback notes reflect final file touchpoints in specs/003-date-and-time/quickstart.md
- [x] T027 Sync 003 documentation time-label wording to `Time` across spec and linked artifacts

---

## Dependencies & Execution Order

### Phase Dependencies

- Phase 1 → Phase 2 → Phase 3 (US1) → Phase 4 (US2) → Phase 5 (US3) → Phase 6
- User stories depend on Foundational completion; execute in priority order for MVP delivery.

### User Story Dependencies

- **US1 (P1)**: Starts after Phase 2; no dependency on other stories.
- **US2 (P2)**: Starts after Phase 2; functionally extends US1 display behavior but remains independently testable.
- **US3 (P3)**: Starts after Phase 2; can be implemented independently with shared header/display structure.

### Within Each User Story

- Tests first (must fail before implementation).
- Component/layout implementation after tests.
- Traceability/doc updates after behavior is complete.

### Dependency Graph

- `US1 -> US2 -> US3` (recommended delivery order)
- `US1`, `US2`, and `US3` all require `Phase 2` foundation.

---

## Parallel Execution Examples

### User Story 1

- Run T007 and T008 in parallel (unit + contract files are independent).
- Run T009 in parallel with non-conflicting prep work, then complete T010/T011 sequentially.

### User Story 2

- Run T013 and T014 in parallel (integration + contract test files).
- T015 and T016 are sequential in the same component file.

### User Story 3

- Run T018 and T019 in parallel (contract + integration tests).
- Run T020 in parallel with initial review, then complete T021 and T022 sequentially.

---

## Implementation Strategy

### MVP First (US1 only)

1. Complete Phase 1 and Phase 2.
2. Deliver Phase 3 (US1).
3. Validate US1 independently before continuing.

### Incremental Delivery

1. Foundation ready (Phases 1-2).
2. Deliver US1 (MVP), then US2 (live refresh), then US3 (responsive polish).
3. Finish with Phase 6 cross-cutting validation.

### Parallel Team Strategy

1. Team completes Phases 1-2 together.
2. Split by story after foundation: one owner per US phase.
3. Merge after each story checkpoint with regression tests.

---

## Notes

- Every task follows required checklist format: checkbox + ID + optional `[P]` + required story label in story phases + explicit file path.
- No optional extension hook commands were executed.


