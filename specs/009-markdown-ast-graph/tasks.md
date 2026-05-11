---
description: "Task list for Markdown AST Graph keyboard navigation refresh"
---

# Tasks: Markdown AST Graph

**Input**: Design documents from `/specs/009-markdown-ast-graph/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/markdown-ast-graph-contract.md`, `quickstart.md`

**Tests**: Test-first workflow is mandatory. For every user story phase, test tasks must be written and observed failing before implementation tasks begin.

**Organization**: Tasks are grouped by user story for independent implementation and verification.

## Format: `[ID] [P?] [Story?] Description`

- `[P]` = parallelizable task (different files, no blocking dependency)
- `[Story]` = user story label (`[US1]`, `[US2]`, `[US3]`, `[US4]`) for story phases only
- Every task includes an explicit file path

---

## Phase 1: Setup (Refresh Baseline)

**Purpose**: Reconfirm the updated planning scope and current behavior baseline before new keyboard-navigation work.

- [X] T001 Re-validate FR-021..FR-024, SC-008, and IC-003 mappings against `specs/009-markdown-ast-graph/spec.md` and `specs/009-markdown-ast-graph/contracts/markdown-ast-graph-contract.md`
- [X] T002 Run the focused markdown suite defined in `specs/009-markdown-ast-graph/quickstart.md` against `tests/contract/markdown-display.contract.test.tsx`, `tests/contract/markdown-route.contract.test.tsx`, `tests/integration/markdown-ast-graph.integration.test.tsx`, `tests/integration/markdown-route-regression.test.tsx`, and `tests/unit/markdown-graph-state.test.ts`
- [X] T003 Capture current expand/return behavior assumptions in `specs/009-markdown-ast-graph/traceability.md` before keyboard-navigation changes

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Prepare shared keyboard navigation primitives and state wiring used by all story phases.

**⚠️ CRITICAL**: User story implementation starts only after T004-T007 complete.

- [X] T004 Extend graph interaction types for keyboard commands (`Arrow*`, `Home`, `End`) in `src/features/markdown/model/markdownAstTypes.ts`
- [X] T005 [P] Add reusable keyboard pan math and bounds-clamp helpers in `src/features/markdown/hooks/graphKeyboardPan.ts`
- [X] T006 Refactor viewport state helpers for mode-aware keyboard updates in `src/features/markdown/hooks/useGraphViewState.ts`
- [X] T007 [P] Add keyboard-navigation state fixture coverage scaffolding in `tests/unit/markdown-graph-state.test.ts`

**Checkpoint**: Foundation complete; user story phases can execute in dependency order.

---

## Phase 3: User Story 1 - Expand the AST Graph for Focused Review (Priority: P1)

**Goal**: Preserve existing full-page expand behavior as a protected baseline while keyboard navigation is added.

**Independent Test**: From standard layout, expand the graph and verify full-page workspace plus selected-node continuity still work.

### Tests for User Story 1 (write first, fail first)

- [X] T008 [P] [US1] Add regression assertions for expand control and full-page graph workspace in `tests/contract/markdown-display.contract.test.tsx`
- [X] T009 [P] [US1] Add integration regression for selected-node continuity during expand in `tests/integration/markdown-ast-graph.integration.test.tsx`

### Implementation for User Story 1

- [X] T010 [US1] Enforce single expand-control rendering guard in `src/features/markdown/components/GraphWorkspaceWrapper.tsx`
- [X] T011 [US1] Preserve expanded layout behavior (graph primary workspace, editor/preview hidden) in `src/features/markdown/pages/MarkdownInspectorPage.tsx`

**Checkpoint**: Full-page expand remains stable and test-protected.

---

## Phase 4: User Story 2 - Return to the Standard Markdown Workspace (Priority: P1)

**Goal**: Preserve existing return behavior and repeated-toggle stability while preparing for keyboard additions.

**Independent Test**: Enter expanded mode, return to standard layout, and verify editor/preview/graph restoration without content loss across repeated cycles.

### Tests for User Story 2 (write first, fail first)

- [X] T012 [P] [US2] Add regression integration for return action restoring standard workspace in `tests/integration/markdown-ast-graph.integration.test.tsx`
- [X] T013 [P] [US2] Add repeated expand/return stability regression checks in `tests/integration/markdown-route-regression.test.tsx`

### Implementation for User Story 2

- [X] T014 [US2] Harden idempotent return-to-standard state transition in `src/features/markdown/hooks/useGraphViewState.ts`
- [X] T015 [US2] Preserve return-control wiring from `GraphWorkspaceWrapper` to page layout restoration in `src/features/markdown/pages/MarkdownInspectorPage.tsx`

**Checkpoint**: Expand/return loop remains stable before keyboard-specific implementation.

---

## Phase 5: User Story 3 - Inspect and Navigate the Graph in Either View (Priority: P2) 🎯 Keyboard Navigation Increment

**Goal**: Deliver Arrow/Home/End keyboard viewport navigation in standard and expanded views with focus scoping, boundary safety, and no markdown mutation.

**Independent Test**: Focus graph viewport in each layout; verify Arrow/Home/End pan behavior, boundary clamping, and no page-scroll or markdown-content side effects.

### Tests for User Story 3 (write first, fail first)

- [X] T016 [P] [US3] Add IC-003 keyboard contract assertions (focus-scoped Arrow/Home/End behavior) in `tests/contract/markdown-display.contract.test.tsx`
- [X] T017 [P] [US3] Add integration scenarios for Arrow/Home/End panning in both layouts in `tests/integration/markdown-ast-graph.integration.test.tsx`
- [X] T018 [P] [US3] Add unit tests for key-command mapping, bounds clamping, and no-op-at-edge behavior in `tests/unit/markdown-graph-state.test.ts`

### Implementation for User Story 3

- [X] T019 [P] [US3] Implement keyboard command translation and viewport target calculation in `src/features/markdown/hooks/graphKeyboardPan.ts`
- [X] T020 [US3] Implement focus-gated `keyboardPan` state action with per-mode viewport updates in `src/features/markdown/hooks/useGraphViewState.ts`
- [X] T021 [US3] Add focusable viewport keyboard event handling (`onKeyDown`, `onFocus`, `onBlur`) in `src/features/markdown/components/MarkdownAstGraph.tsx`
- [X] T022 [US3] Prevent unintended page-level scrolling for handled graph keys in `src/features/markdown/components/MarkdownAstGraph.tsx`
- [X] T023 [US3] Thread keyboard navigation handlers through `src/features/markdown/components/GraphWorkspaceWrapper.tsx`
- [X] T024 [US3] Wire keyboard navigation callbacks and selection-preservation safeguards in `src/features/markdown/pages/MarkdownInspectorPage.tsx`

**Checkpoint**: FR-021..FR-024, SC-008, and IC-003 behavior is implemented and independently testable.

---

## Phase 6: User Story 4 - Preserve Existing Markdown Page Behavior (Priority: P2)

**Goal**: Lock regression protections so keyboard navigation does not alter default route/layout behavior or editor/preview workflows.

**Independent Test**: Load `/markdown`, confirm standard default layout, verify editor typing and preview updates, and ensure keyboard navigation affects graph only when graph viewport is focused.

### Tests for User Story 4 (write first, fail first)

- [X] T025 [P] [US4] Add default-layout and route-compatibility regression checks in `tests/contract/markdown-route.contract.test.tsx`
- [X] T026 [P] [US4] Add integration regression for editor typing isolation when graph is unfocused in `tests/integration/markdown-route-regression.test.tsx`
- [X] T027 [P] [US4] Add integration regression ensuring keyboard graph actions never mutate markdown content in `tests/integration/markdown-ast-graph.integration.test.tsx`

### Implementation for User Story 4

- [X] T028 [US4] Enforce viewport-focus gating before keyboard pan dispatch in `src/features/markdown/hooks/useGraphViewState.ts`
- [X] T029 [US4] Preserve safe empty/partial graph rendering after keyboard handler integration in `src/features/markdown/components/MarkdownAstGraph.tsx`

**Checkpoint**: Existing markdown behavior remains intact with keyboard navigation enabled.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final verification, traceability updates, and release readiness.

- [X] T030 [P] Update requirement traceability for FR-021..FR-024, SC-008, and IC-003 in `specs/009-markdown-ast-graph/traceability.md`
- [X] T031 [P] Refresh manual keyboard-navigation validation steps in `specs/009-markdown-ast-graph/quickstart.md`
- [X] T032 [P] Re-run focused markdown suites listed in `specs/009-markdown-ast-graph/quickstart.md`
- [X] T033 [P] Run full validation (`npm test -- --run` and `npm run build`) from `package.json`
- [X] T034 Record final implementation notes and completion status in `specs/009-markdown-ast-graph/tasks.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- Phase 1 -> Phase 2 -> Phase 3 -> Phase 4 -> Phase 5 -> Phase 6 -> Phase 7
- Phase 2 blocks all story phases.
- Phase 5 (keyboard delivery) depends on preserved baselines from Phases 3-4.

### User Story Dependency Graph

- **US1 (P1)**: Baseline expand regression guard; starts after Foundational.
- **US2 (P1)**: Baseline return regression guard; depends on US1 guard completion.
- **US3 (P2)**: Keyboard navigation implementation; depends on US1+US2 baselines.
- **US4 (P2)**: Regression hardening; depends on US3 implementation.

### Within Each User Story

- Tests first and failing before implementation.
- State/hook changes before component wiring.
- Component wiring before page-level integration.

---

## Parallel Execution Examples

### US1

- Run T008 and T009 in parallel (`tests/contract/markdown-display.contract.test.tsx`, `tests/integration/markdown-ast-graph.integration.test.tsx`).

### US2

- Run T012 and T013 in parallel (`tests/integration/markdown-ast-graph.integration.test.tsx`, `tests/integration/markdown-route-regression.test.tsx`).

### US3

- Run T016, T017, T018 in parallel across contract/integration/unit suites.
- Run T019 in parallel with UI event-wiring prep in T021 (merge after T020).

### US4

- Run T025, T026, T027 in parallel across contract/integration suites.

---

## Implementation Strategy

### MVP First

1. Complete Setup + Foundational (Phases 1-2).
2. Preserve expand/return baselines (Phases 3-4).
3. Deliver keyboard navigation (Phase 5) as the primary updated scope increment.
4. Validate regressions (Phase 6), then finalize polish (Phase 7).

### Incremental Delivery

1. Baseline lock: US1 + US2.
2. Feature increment: US3 (Arrow/Home/End).
3. Regression increment: US4.
4. Release validation: Polish.
