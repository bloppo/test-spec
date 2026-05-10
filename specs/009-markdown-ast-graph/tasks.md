---
description: "Task list for Markdown AST Graph — full-page expand/return feature"
---

# Tasks: Markdown AST Graph

**Input**: Design documents from `/specs/009-markdown-ast-graph/`
**Prerequisites**: spec.md ✅ | plan.md ✅ | research.md ✅ | data-model.md ✅ | contracts/markdown-ast-graph-contract.md ✅ | quickstart.md ✅

**Tests**: Test tasks are written FIRST (fail-first per Decision 6 in research.md). Each story's tests MUST fail before implementation begins.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no inter-task dependencies)
- **[Story]**: Which user story this task belongs to (US1–US4)
- Exact file paths are included in each task description

## Path Conventions

Inferred from quickstart.md test paths and research.md component references:

```text
src/
├── types/            # Shared TypeScript interfaces and entity types
├── hooks/            # React state hooks (useGraphViewState)
├── services/         # Pure logic (AST adapter, parse pipeline)
├── components/       # UI components (MarkdownAstGraph, GraphWorkspaceWrapper)
└── pages/            # Page-level components (MarkdownInspectorPage)

tests/
├── contract/         # Contract tests (fail-first)
├── integration/      # Integration tests (fail-first)
└── unit/             # Unit tests (fail-first)
```

---

## Phase 1: Setup (Codebase Orientation)

**Purpose**: Establish a shared understanding of the existing codebase and confirm the current baseline passes before any changes are introduced.

- [X] T001 Identify the existing `MarkdownInspectorPage`, `MarkdownAstGraph` component, and marked-based AST adapter in `src/` and document their public props and event interfaces
- [X] T002 Run the full existing markdown test suite (`npm test -- tests/contract/markdown-display.contract.test.tsx tests/contract/markdown-route.contract.test.tsx tests/integration/markdown-ast-graph.integration.test.tsx tests/integration/markdown-route-regression.test.tsx tests/unit/markdown-graph-state.test.ts`) and confirm all tests are green on the unmodified codebase
- [X] T003 [P] Review `specs/009-markdown-ast-graph/quickstart.md` and confirm the local dev server starts at `http://localhost:5173/markdown`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared types and state infrastructure required by every user story. No story-phase work begins until this phase is complete.

**⚠️ CRITICAL**: All four user story phases depend on T004–T007 being complete.

- [X] T004 Define TypeScript entity types (`MarkdownAstNode`, `AstRelationship`, `GraphLayoutMode`, `GraphViewState`, `GraphViewportSnapshot`, `NodeDetails`) per `specs/009-markdown-ast-graph/data-model.md` in `src/types/markdown-ast-graph.types.ts`
- [X] T005 [P] Implement `useGraphViewState` hook with initial state (`layoutMode: 'standard'`, `selectedNodeId: null`, `viewportByMode` keyed by `'standard' | 'expanded'`, `lastStableMode: 'standard'`) in `src/hooks/useGraphViewState.ts`
- [X] T006 [P] Implement or verify the `markdownToAstNodes` adapter (reusing the existing `marked` pipeline per Decision 2) that returns `MarkdownAstNode[]` and `AstRelationship[]` with a safe empty/partial fallback in `src/services/markdownAstAdapter.ts`
- [X] T007 Integrate `useGraphViewState` into `MarkdownInspectorPage` in `src/pages/MarkdownInspectorPage.tsx` and thread `layoutMode`, `selectedNodeId`, and `viewportByMode` as props down to graph components so the hook is the single source of truth

**Checkpoint**: Foundation complete — all user story phases can now proceed (in parallel or in priority order).

---

## Phase 3: User Story 1 — Expand the AST Graph for Focused Review (Priority: P1) 🎯 MVP

**Goal**: Provide a clearly labeled expand control in the standard layout that switches the page to a full-page graph workspace while preserving the current markdown content and node selection.

**Independent Test**: Open `/markdown` with a populated graph, activate the expand action, and verify that the graph fills the primary workspace and continues to reflect the current markdown structure; if a node was selected, confirm it remains selected.

**Contracts covered**: Contract B (IC-002), Contract D (IC-004) — expand direction
**Requirements**: FR-001, FR-002, FR-003, FR-014, FR-015, FR-016
**Success criteria**: SC-001, SC-002, SC-004

### Tests for User Story 1 (write first — MUST FAIL before T010)

- [X] T008 [P] [US1] Add assertions for expand-control visibility and full-page graph rendering to `tests/contract/markdown-display.contract.test.tsx` (must fail before T010 is started)
- [X] T009 [P] [US1] Add expand-action and selection-preserved-on-expand integration scenarios to `tests/integration/markdown-ast-graph.integration.test.tsx` (must fail before T010 is started)

### Implementation for User Story 1

- [X] T010 [US1] Create `GraphWorkspaceWrapper` component with a mode-aware header: renders an **Expand** button when `layoutMode === 'standard'` and a **Return** button when `layoutMode === 'expanded'` in `src/components/GraphWorkspaceWrapper.tsx` (depends on T004, T007)
- [X] T011 [US1] Implement `expandGraph` action in `useGraphViewState` that sets `layoutMode` to `'expanded'` and preserves `selectedNodeId` and the current standard viewport snapshot in `src/hooks/useGraphViewState.ts` (depends on T005)
- [X] T012 [US1] Implement full-page CSS layout for expanded mode in `src/components/GraphWorkspaceWrapper.tsx` so the graph fills the primary viewport and the editor/preview panels are hidden (depends on T010)
- [X] T013 [US1] Wire `MarkdownInspectorPage` to render `GraphWorkspaceWrapper`, passing `layoutMode` and `onExpand` handler, and conditionally suppress editor and preview panels when `layoutMode === 'expanded'` in `src/pages/MarkdownInspectorPage.tsx` (depends on T010, T011, T012)
- [X] T014 [US1] Add mutual-exclusion guard confirming the expand control is absent in expanded mode and the return control is absent in standard mode in `src/components/GraphWorkspaceWrapper.tsx` (depends on T013)

**Checkpoint**: User Story 1 fully functional — expand action opens the full-page graph with selection preserved. Run T008 and T009 tests; they should now pass.

---

## Phase 4: User Story 2 — Return to the Standard Markdown Workspace (Priority: P1)

**Goal**: Provide a clear return action in the expanded view that restores the standard layout (editor, preview, graph) without loss of markdown content, stable through repeated toggle cycles.

**Independent Test**: From expanded mode, activate the return action; confirm the standard editor, preview, and graph layout are restored, markdown content is unchanged, and repeated expand/return cycles produce no duplicate controls or stale state.

**Contracts covered**: Contract D (IC-004) — return direction, Contract E (IC-005)
**Requirements**: FR-013, FR-017, FR-018, FR-019, FR-020
**Success criteria**: SC-002, SC-003, SC-006

### Tests for User Story 2 (write first — MUST FAIL before T018)

- [X] T015 [P] [US2] Add return-action and stable-repeated-toggle integration scenarios to `tests/integration/markdown-ast-graph.integration.test.tsx` (must fail before T018)
- [X] T016 [P] [US2] Add return-restores-standard-layout and no-content-loss assertions to `tests/integration/markdown-route-regression.test.tsx` (must fail before T018)
- [X] T017 [P] [US2] Add `returnToStandard` state-machine tests covering `lastStableMode` restoration and repeated-toggle idempotency to `tests/unit/markdown-graph-state.test.ts` (must fail before T018)

### Implementation for User Story 2

- [X] T018 [US2] Implement `returnToStandard` action in `useGraphViewState` that sets `layoutMode` to `'standard'`, restores `lastStableMode`, and applies the saved standard viewport snapshot in `src/hooks/useGraphViewState.ts` (depends on T005, T011)
- [X] T019 [US2] Add repeated-toggle guard to `useGraphViewState` preventing duplicate state emissions when the user rapidly triggers expand/return in `src/hooks/useGraphViewState.ts` (depends on T018)
- [X] T020 [US2] Wire the **Return** button in `GraphWorkspaceWrapper` to the `onReturn` handler and propagate it through `MarkdownInspectorPage` in `src/components/GraphWorkspaceWrapper.tsx` and `src/pages/MarkdownInspectorPage.tsx` (depends on T014, T018)
- [X] T021 [US2] Verify that `MarkdownDocument.rawContent` and the rendered preview are identical before and after a complete expand/return cycle in `src/pages/MarkdownInspectorPage.tsx` (depends on T020)

**Checkpoint**: User Stories 1 and 2 both independently functional. Run T015–T017 tests; they should now pass.

---

## Phase 5: User Story 3 — Inspect the Graph in Either View (Priority: P2)

**Goal**: Pan, zoom, select nodes, view node details, and clear selections in both standard and expanded modes, with selected-node context preserved across mode transitions.

**Independent Test**: Use a moderately complex markdown document, pan and zoom in standard mode, expand, repeat interactions in expanded mode, select a node, return, and confirm the selected node is still identifiable with its details intact.

**Contracts covered**: Contract C (IC-003), Contract B (IC-002) — dual-view interaction
**Requirements**: FR-005, FR-006, FR-007, FR-008, FR-016, FR-019
**Success criteria**: SC-001, SC-005

### Tests for User Story 3 (write first — MUST FAIL before T024)

- [X] T022 [P] [US3] Add dual-view pan-zoom and node-selection interaction assertions (standard and expanded) to `tests/integration/markdown-ast-graph.integration.test.tsx` (must fail before T024)
- [X] T023 [P] [US3] Add `selectedNodeId`-preserved-across-mode-change and `clearSelection`-does-not-mutate-content state assertions to `tests/unit/markdown-graph-state.test.ts` (must fail before T024)

### Implementation for User Story 3

- [X] T024 [P] [US3] Implement mode-specific viewport snapshot capture in `useGraphViewState`: update `viewportByMode.expanded` on pan/zoom in expanded mode and `viewportByMode.standard` on pan/zoom in standard mode, initializing missing snapshots from current graph context in `src/hooks/useGraphViewState.ts` (depends on T005)
- [X] T025 [P] [US3] Implement `selectNode` and `clearSelection` actions in `useGraphViewState` with null-safe preservation of `selectedNodeId` across mode transitions (node must still exist after any graph refresh) in `src/hooks/useGraphViewState.ts` (depends on T005)
- [X] T026 [US3] Ensure `MarkdownAstGraph` emits pan, zoom, and node-click events and forwards them to the corresponding `useGraphViewState` actions via props in `src/components/MarkdownAstGraph.tsx` (depends on T024, T025)
- [X] T027 [US3] Render the `NodeDetails` panel in `GraphWorkspaceWrapper` for both `'standard'` and `'expanded'` modes, showing `type`, `summary`, `sourceFragment`, and `childCount` from the selected node in `src/components/GraphWorkspaceWrapper.tsx` (depends on T010, T025)
- [X] T028 [US3] Apply selected-node highlight styling in `MarkdownAstGraph` so the currently selected node is visually distinct in both standard and expanded modes in `src/components/MarkdownAstGraph.tsx` (depends on T026)

**Checkpoint**: All graph interactions work identically in both views. Node context is preserved through mode transitions. Run T022–T023 tests; they should now pass.

---

## Phase 6: User Story 4 — Preserve Existing Markdown Page Behavior (Priority: P2)

**Goal**: Ensure the standard layout remains the default, the editor and preview continue to update correctly, and empty/partial/malformed markdown remains safe in both views with zero regression.

**Independent Test**: Open `/markdown`, change markdown input, confirm the preview and graph update via debounce, navigate away and back, verify the graph is not auto-expanded, and confirm the page recovers safely from malformed input.

**Contracts covered**: Contract A (IC-001), Contract E (IC-005)
**Requirements**: FR-004, FR-009, FR-010, FR-011, FR-012, FR-013, FR-020
**Success criteria**: SC-003, SC-006, SC-007

### Tests for User Story 4 (write first — MUST FAIL before T031)

- [X] T029 [P] [US4] Add default-standard-layout-on-load, no-auto-expand, and debounced-graph-update assertions to `tests/contract/markdown-route.contract.test.tsx` (must fail before T031)
- [X] T030 [P] [US4] Add editor-and-preview-unaffected-by-view-change and malformed-markdown-safe-in-both-views assertions to `tests/integration/markdown-route-regression.test.tsx` (must fail before T031)

### Implementation for User Story 4

- [X] T031 [P] [US4] Confirm `MarkdownInspectorPage` initializes with `layoutMode: 'standard'` (per `GraphLayoutMode.isDefault: true`) and contains no auto-expand trigger on mount in `src/pages/MarkdownInspectorPage.tsx` (depends on T007)
- [X] T032 [P] [US4] Verify the debounced graph update path in `useGraphViewState` does not reset `layoutMode`, clear `selectedNodeId`, or alter `MarkdownDocument.rawContent` when markdown content changes in `src/hooks/useGraphViewState.ts` (depends on T005, T006)
- [X] T033 [US4] Ensure `MarkdownAstGraph` renders a safe empty or partial graph state (no crash, no blank page) when `markdownToAstNodes` returns an empty or incomplete result for malformed input in `src/components/MarkdownAstGraph.tsx` (depends on T006)

**Checkpoint**: All four user stories independently functional. Existing page behavior fully protected. Run T029–T030 tests; they should now pass.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: End-to-end validation, resilience, accessibility, and traceability confirmation across all stories.

- [X] T034 [P] Run the full focused markdown test suite (`npm test -- tests/contract/markdown-display.contract.test.tsx tests/contract/markdown-route.contract.test.tsx tests/integration/markdown-ast-graph.integration.test.tsx tests/integration/markdown-route-regression.test.tsx tests/unit/markdown-graph-state.test.ts`) and confirm all tests pass with zero regressions
- [X] T035 [P] Run full suite and production build (`npm test -- --run && npm run build`) and verify no TypeScript errors or bundle failures
- [X] T036 [P] Execute all manual validation steps from `specs/009-markdown-ast-graph/quickstart.md` for each of the four stories and confirm every scenario passes
- [X] T037 Paste a 10,000-character markdown sample and verify graph refresh plus expand/return transitions complete within the 1-second target (SC-004) in both standard and expanded views
- [X] T038 Resize the browser window while in expanded mode and confirm the **Return** button remains accessible at all tested viewport widths in `src/components/GraphWorkspaceWrapper.tsx`
- [X] T039 Audit `src/hooks/useGraphViewState.ts` and `src/components/MarkdownAstGraph.tsx` to confirm that pan, zoom, node select, clear, and mode toggle operations never write to `MarkdownDocument.rawContent` (FR-013, IC-003 compatibility)
- [X] T040 [P] Add traceability comments to `src/pages/MarkdownInspectorPage.tsx`, `src/components/GraphWorkspaceWrapper.tsx`, and `src/hooks/useGraphViewState.ts` mapping FR-001..FR-020 to implementing functions and referencing `specs/009-markdown-ast-graph/contracts/markdown-ast-graph-contract.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 — **BLOCKS all user story phases**
- **User Story Phases (3–6)**: All depend on Phase 2 completion
  - US1 (Phase 3) and US2 (Phase 4) are P1 — may proceed in parallel after Phase 2
  - US3 (Phase 5) and US4 (Phase 6) are P2 — may proceed in parallel after Phase 2
  - US2 lightly integrates with US1's `GraphWorkspaceWrapper` but remains independently testable
- **Polish (Phase 7)**: Depends on all desired stories being complete

### User Story Dependencies

| Story | Priority | Depends On | Notes |
|-------|----------|-----------|-------|
| US1 | P1 | Phase 2 | Start immediately after Phase 2 |
| US2 | P1 | Phase 2; T010–T011 for wiring | Independently testable |
| US3 | P2 | Phase 2 | Independent of US1/US2 |
| US4 | P2 | Phase 2 | Regression guard; independent |

### Within Each User Story

1. Tests MUST be written and confirmed **failing** before implementation
2. Types and hooks before components
3. Components before page wiring
4. Core implementation before integration validation
5. Story checkpoint before moving to next priority

### Parallel Opportunities

- T005 and T006 (Foundational) — parallel (different files)
- T008 and T009 (US1 tests) — parallel
- T015, T016, T017 (US2 tests) — parallel
- T022 and T023 (US3 tests) — parallel
- T024 and T025 (US3 implementation) — parallel (same file; coordinate commits)
- T029 and T030 (US4 tests) — parallel
- T031 and T032 (US4 implementation) — parallel (different concerns)
- T034, T035, T036 (Polish) — parallel
- US1 + US2 can run in parallel by different developers after Phase 2
- US3 + US4 can run in parallel by different developers after Phase 2

---

## Parallel Execution Examples

### User Story 1

```bash
# Step 1 — Write failing tests in parallel:
T008: Add expand-control assertions → tests/contract/markdown-display.contract.test.tsx
T009: Add expand-integration scenarios → tests/integration/markdown-ast-graph.integration.test.tsx

# Step 2 — Confirm tests fail; begin implementation:
T010: Create GraphWorkspaceWrapper → src/components/GraphWorkspaceWrapper.tsx
T011: Implement expandGraph action → src/hooks/useGraphViewState.ts

# Step 3 — Wire and validate:
T012: Full-page CSS layout → src/components/GraphWorkspaceWrapper.tsx
T013: Wire MarkdownInspectorPage → src/pages/MarkdownInspectorPage.tsx
T014: Mutual-exclusion guard → src/components/GraphWorkspaceWrapper.tsx
```

### User Story 2

```bash
# Step 1 — Write failing tests in parallel:
T015: Return/toggle integration → tests/integration/markdown-ast-graph.integration.test.tsx
T016: Return-restores-layout → tests/integration/markdown-route-regression.test.tsx
T017: returnToStandard unit tests → tests/unit/markdown-graph-state.test.ts

# Step 2 — Implement:
T018: returnToStandard action → src/hooks/useGraphViewState.ts
T019: Repeated-toggle guard → src/hooks/useGraphViewState.ts

# Step 3 — Wire and verify:
T020: Wire Return button → src/components/GraphWorkspaceWrapper.tsx + src/pages/MarkdownInspectorPage.tsx
T021: No-content-mutation check → src/pages/MarkdownInspectorPage.tsx
```

---

## Implementation Strategy

### MVP First (User Stories 1 + 2 — both P1)

1. Complete **Phase 1**: Setup (orientation + green baseline)
2. Complete **Phase 2**: Foundational — **CRITICAL blocker**
3. Complete **Phase 3**: User Story 1 (expand) → validate independently
4. Complete **Phase 4**: User Story 2 (return) → validate independently
5. **STOP AND VALIDATE**: Focused test suite passes; demo expand/return cycle
6. Ship — US3 and US4 can be added as independent increments

### Incremental Delivery

1. Setup + Foundational → shared infrastructure ready
2. US1 → expand action live (MVP)
3. US2 → safe return completes the core loop
4. US3 → full interactive inspection in both views
5. US4 → regression protection locked in
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

After Phase 2 completes:

```
Developer A: Phase 3 (US1 — expand) → Phase 5 (US3 — interactions)
Developer B: Phase 4 (US2 — return) → Phase 6 (US4 — regression guard)
Both:        Phase 7 (Polish) together
```

---

## Notes

- **[P]** tasks = different files or independent concerns; no shared state conflicts
- **[USn]** label maps each task to its user story for full traceability to spec.md
- Tests MUST be added to **existing** test files (per Decision 6 in `research.md`) — do not create new test surfaces
- The `/markdown` route must not change — expanded mode is a page-level layout mode on `MarkdownInspectorPage` (Decision 1)
- The `marked` parser pipeline is reused as-is in both views (Decision 2) — do not replace or duplicate it
- `useGraphViewState` is the single source of truth for `layoutMode`, `selectedNodeId`, and `viewportByMode` (Decision 3)
- Graph context definition per Decision 5: current markdown content + selected node (when still valid) + last stable viewport snapshot per mode
- Rollback plan: remove `GraphWorkspaceWrapper` and the `layoutMode` prop from `MarkdownInspectorPage` — no new routes added, fully reversible
- Commit after each task or logical group; stop at each **Checkpoint** to validate story independently
