# Tasks: Markdown AST Graph

**Input**: Design documents from `/specs/009-markdown-ast-graph/`
**Prerequisites**: plan.md ✓, spec.md ✓, research.md ✓, data-model.md ✓, contracts/ ✓, quickstart.md ✓
**Feature**: Parse markdown into a safe AST model, visualize it with React Flow on `/markdown`, preserve existing editor/preview behavior, and add regression-safe interaction handling.

**Tests**: Contract, integration, and unit tests are REQUIRED for this feature. Write story tests first, confirm they fail, then implement the story.

**Organization**: Tasks are grouped by user story so each increment remains traceable, testable, and executable with exact file paths.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install the graph dependency and create the source/test scaffolding used by all stories.

- [X] T001 Install `@xyflow/react` and update dependency manifests in `package.json` and `package-lock.json`
- [X] T002 [P] Create AST graph source scaffolds in `src/features/markdown/model/markdownAstTypes.ts`, `src/features/markdown/services/markdownAstAdapter.ts`, `src/features/markdown/hooks/useMarkdownAstGraph.ts`, `src/features/markdown/components/MarkdownAstGraph.tsx`, and `src/features/markdown/components/MarkdownNodeDetails.tsx`
- [X] T003 [P] Create AST graph test scaffolds in `tests/unit/markdown-ast-adapter.test.ts`, `tests/unit/markdown-graph-state.test.ts`, `tests/integration/markdown-ast-graph.integration.test.tsx`, and `tests/helpers/markdownAstFixtures.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Define the shared AST/graph contracts, styling hooks, and reusable fixtures that every story depends on.

**⚠️ CRITICAL**: Complete this phase before starting user story work.

- [X] T004 Define shared AST graph entities, relationship types, parse metadata, and node-details contracts in `src/features/markdown/model/markdownAstTypes.ts`
- [X] T005 [P] Extend shared markdown parse result contracts for graph-safe token/metadata handling in `src/features/markdown/model/markdownTypes.ts`
- [X] T006 [P] Import React Flow base styles in `src/main.tsx` and add markdown graph panel layout primitives in `src/App.css`
- [X] T007 [P] Add reusable markdown graph fixtures and expected node/edge snapshots in `tests/helpers/markdownAstFixtures.ts`

**Checkpoint**: Shared types, fixtures, and base graph styling are ready; user story implementation can now proceed.

---

## Phase 3: User Story 1 - View the Markdown AST Graph (Priority: P1) 🎯 MVP

**Goal**: Users can enter markdown on `/markdown` and immediately see a graph that reflects the current document structure.

**Independent Test**: Open `/markdown`, enter headings, paragraphs, and lists, and verify the page renders a graph with ordered parent-child relationships that updates after edits and falls back to an empty/minimal state when the input is cleared.

### Tests for User Story 1 (REQUIRED) ⚠️

> **NOTE**: Write these tests first and confirm they FAIL before implementation.

- [X] T008 [P] [US1] Add AST normalization unit tests for deterministic IDs, hierarchy ordering, empty input, and malformed-token fallback in `tests/unit/markdown-ast-adapter.test.ts`
- [X] T009 [P] [US1] Extend markdown display contract coverage for graph panel rendering, empty state, and debounced graph refresh in `tests/contract/markdown-display.contract.test.tsx`
- [X] T010 [P] [US1] Add parse-to-graph integration coverage for headings, paragraphs, lists, and edit refresh behavior in `tests/integration/markdown-ast-graph.integration.test.tsx`

### Implementation for User Story 1

- [X] T011 [US1] Extend markdown parsing to expose safe lexer/token metadata alongside preview HTML in `src/features/markdown/hooks/useMarkdownParser.ts`
- [X] T012 [US1] Implement token-to-AST normalization, deterministic path IDs, summaries, and parent-child edges in `src/features/markdown/services/markdownAstAdapter.ts`
- [X] T013 [P] [US1] Implement graph derivation and empty/fallback state handling in `src/features/markdown/hooks/useMarkdownAstGraph.ts`
- [X] T014 [P] [US1] Build the read-only React Flow graph panel with nodes, edges, and empty-state messaging in `src/features/markdown/components/MarkdownAstGraph.tsx`
- [X] T015 [US1] Integrate `MarkdownAstGraph` into `src/features/markdown/pages/MarkdownInspectorPage.tsx` and add graph panel presentation styles in `src/App.css`

**Checkpoint**: User Story 1 is independently testable with visible AST graph rendering and safe empty-state behavior.

---

## Phase 4: User Story 2 - Interact with the Node Graph (Priority: P2)

**Goal**: Users can pan, zoom, select, and clear selection on the AST graph without changing the markdown text.

**Independent Test**: Load a moderately complex markdown sample on `/markdown`, pan and zoom the graph, select a node to inspect its type and summary, then clear selection and confirm the markdown editor value stays unchanged.

### Tests for User Story 2 (REQUIRED) ⚠️

> **NOTE**: Write these tests first and confirm they FAIL before implementation.

- [X] T016 [P] [US2] Add graph view-state unit tests for selection, invalid selection fallback, clear-selection, and node-details derivation in `tests/unit/markdown-graph-state.test.ts`
- [X] T017 [US2] Extend markdown display contract coverage for selected-node styling, details output, and clear-selection controls in `tests/contract/markdown-display.contract.test.tsx`
- [X] T018 [US2] Extend graph interaction integration coverage for pan/zoom controls, node selection, and read-only behavior in `tests/integration/markdown-ast-graph.integration.test.tsx`

### Implementation for User Story 2

- [X] T019 [US2] Implement selection state, clear-selection actions, viewport state, and details derivation in `src/features/markdown/hooks/useMarkdownAstGraph.ts`
- [X] T020 [P] [US2] Build the selected-node details panel with type, summary, source fragment, child count, and clear action in `src/features/markdown/components/MarkdownNodeDetails.tsx`
- [X] T021 [US2] Enhance graph interaction callbacks, selected-node styling, and read-only React Flow behavior in `src/features/markdown/components/MarkdownAstGraph.tsx`
- [X] T022 [US2] Wire graph interaction state and `MarkdownNodeDetails` into `src/features/markdown/pages/MarkdownInspectorPage.tsx`

**Checkpoint**: User Story 2 is independently testable with pan/zoom/select/clear behavior and no markdown mutation from graph interactions.

---

## Phase 5: User Story 3 - Preserve Existing Markdown Page Behavior (Priority: P2)

**Goal**: The `/markdown` page keeps the existing editor, preview, route behavior, and debounced updates while adding the new AST graph panel.

**Independent Test**: Open or refresh `/markdown`, verify the existing editor and preview still work, confirm preview output remains responsive while the graph updates, and navigate across the app without losing current markdown route behavior.

### Tests for User Story 3 (REQUIRED) ⚠️

> **NOTE**: Write these tests first and confirm they FAIL before implementation.

- [X] T023 [P] [US3] Extend `/markdown` route contract coverage for AppShell rendering, page heading, editor, preview, and graph presence in `tests/contract/markdown-route.contract.test.tsx`
- [X] T024 [P] [US3] Extend markdown route regression coverage for direct load, refresh, preview parity, navigation return, and non-blocking editing in `tests/integration/markdown-route-regression.test.tsx`
- [X] T025 [US3] Extend parser regression coverage so preview HTML behavior remains stable while AST metadata is added in `tests/unit/markdown-parser.test.ts`

### Implementation for User Story 3

- [X] T026 [US3] Refactor `src/features/markdown/pages/MarkdownInspectorPage.tsx` so raw markdown remains the single source of truth for editor, preview, and graph updates through the shared 300 ms debounce
- [X] T027 [P] [US3] Preserve preview alert behavior and non-blocking editor updates in `src/features/markdown/components/MarkdownPreview.tsx` and `src/features/markdown/components/MarkdownEditor.tsx`
- [X] T028 [P] [US3] Finalize responsive three-panel layout, overflow handling, and existing preview/editor affordances in `src/App.css`

**Checkpoint**: User Story 3 confirms the new graph panel does not regress existing markdown editor, preview, or route behavior.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, documentation alignment, and release readiness across all stories.

- [X] T029 [P] Update validation steps and story-specific commands in `specs/009-markdown-ast-graph/quickstart.md`
- [X] T030 [P] Run targeted markdown AST suites from `package.json` against `tests/contract/markdown-display.contract.test.tsx`, `tests/contract/markdown-route.contract.test.tsx`, `tests/integration/markdown-ast-graph.integration.test.tsx`, `tests/integration/markdown-route-regression.test.tsx`, `tests/unit/markdown-ast-adapter.test.ts`, `tests/unit/markdown-graph-state.test.ts`, and `tests/unit/markdown-parser.test.ts`
- [X] T031 Run full `npm test` and `npm run build` from `package.json` and resolve any remaining issues in `src/features/markdown/pages/MarkdownInspectorPage.tsx`, `src/features/markdown/components/MarkdownAstGraph.tsx`, and `src/features/markdown/services/markdownAstAdapter.ts`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1: Setup** → no dependencies; start immediately.
- **Phase 2: Foundational** → depends on Phase 1; blocks all story work.
- **Phase 3: US1** → depends on Phase 2; establishes the AST graph rendering baseline.
- **Phase 4: US2** → depends on US1; interaction work builds on the rendered graph.
- **Phase 5: US3** → depends on US1 and US2; regression validation is most meaningful once the full markdown graph experience exists.
- **Phase 6: Polish** → depends on all desired stories being complete.

### User Story Dependencies

- **US1 (P1)**: Starts after Foundational; no dependency on other user stories.
- **US2 (P2)**: Starts after US1; requires rendered graph nodes and edges.
- **US3 (P2)**: Starts after US1 and US2; verifies compatibility after graph rendering and interaction are in place.

### Within Each User Story

- Tests must be written and observed failing before implementation begins.
- Parsing/adapter logic before graph hook wiring.
- Graph hook/state before UI integration.
- UI integration before regression hardening.

### Dependency Graph

`Setup → Foundational → US1 → US2 → US3 → Polish`

### Parallel Opportunities

- **Setup**: T002 and T003 can run in parallel after T001.
- **Foundational**: T005, T006, and T007 can run in parallel after T004 starts.
- **US1**: T008, T009, and T010 can run in parallel; T013 and T014 can run in parallel after T012.
- **US2**: T016 can run in parallel with T017 and T018; T020 can run in parallel with T021 after T019.
- **US3**: T023 and T024 can run in parallel; T027 and T028 can run in parallel after T026.
- **Polish**: T029 and T030 can run in parallel.

---

## Parallel Example: User Story 1

```text
Run together after Phase 2:
- T008 [US1] tests/unit/markdown-ast-adapter.test.ts
- T009 [US1] tests/contract/markdown-display.contract.test.tsx
- T010 [US1] tests/integration/markdown-ast-graph.integration.test.tsx

Then sequence:
- T011 [US1] src/features/markdown/hooks/useMarkdownParser.ts
- T012 [US1] src/features/markdown/services/markdownAstAdapter.ts

Then in parallel:
- T013 [US1] src/features/markdown/hooks/useMarkdownAstGraph.ts
- T014 [US1] src/features/markdown/components/MarkdownAstGraph.tsx
```

## Parallel Example: User Story 2

```text
Run together after US1:
- T016 [US2] tests/unit/markdown-graph-state.test.ts
- T017 [US2] tests/contract/markdown-display.contract.test.tsx
- T018 [US2] tests/integration/markdown-ast-graph.integration.test.tsx

Then sequence:
- T019 [US2] src/features/markdown/hooks/useMarkdownAstGraph.ts

Then in parallel:
- T020 [US2] src/features/markdown/components/MarkdownNodeDetails.tsx
- T021 [US2] src/features/markdown/components/MarkdownAstGraph.tsx
```

## Parallel Example: User Story 3

```text
Run together after US2:
- T023 [US3] tests/contract/markdown-route.contract.test.tsx
- T024 [US3] tests/integration/markdown-route-regression.test.tsx

Then sequence:
- T025 [US3] tests/unit/markdown-parser.test.ts
- T026 [US3] src/features/markdown/pages/MarkdownInspectorPage.tsx

Then in parallel:
- T027 [US3] src/features/markdown/components/MarkdownPreview.tsx + src/features/markdown/components/MarkdownEditor.tsx
- T028 [US3] src/App.css
```

---

## Implementation Strategy

### MVP First

1. Complete Phase 1 and Phase 2.
2. Deliver Phase 3 (US1) to parse markdown and render the AST graph.
3. Validate US1 independently before adding interaction and regression work.

### Incremental Delivery

1. **Setup + Foundational**: Install React Flow, define shared graph types, and prepare test fixtures.
2. **US1**: Add parse-to-AST normalization and graph rendering on `/markdown`.
3. **US2**: Add read-only graph interactions and node inspection details.
4. **US3**: Harden editor/preview/route compatibility and regression safety.
5. **Polish**: Re-run quickstart, targeted suites, full tests, and production build.

### Suggested MVP Scope

- **Primary MVP**: Phase 1 + Phase 2 + Phase 3 (US1 only).
- **Demo-ready scope**: US1 + US2.

### Parallel Team Strategy

```text
Developer A: T008-T015 (US1 graph rendering)
Developer B: T016-T022 (US2 graph interaction) after US1 baseline is merged
Developer C: T023-T028 (US3 regression hardening) after US2 integration stabilizes
```

---

## Validation Summary

- **Total tasks**: 31
- **Task count by area**: Setup = 3, Foundational = 4, US1 = 8, US2 = 7, US3 = 6, Polish = 3
- **Parallelizable tasks**: 18 (`T002`, `T003`, `T005`, `T006`, `T007`, `T008`, `T009`, `T010`, `T013`, `T014`, `T016`, `T020`, `T023`, `T024`, `T027`, `T028`, `T029`, `T030`)
- **Independent test criteria**:
  - **US1**: Markdown input renders ordered AST nodes/edges, updates after edits, and shows safe empty state on clear.
  - **US2**: Users can pan, zoom, select, inspect, and clear graph state without changing markdown text.
  - **US3**: `/markdown` still supports direct load, refresh, editor input, preview rendering, and shared route behavior.
- **Suggested MVP scope**: US1 only.
- **Checklist format validation**: All 31 tasks use `- [ ]`, sequential `T###` IDs, optional `[P]`, required `[US#]` labels for story tasks, and exact file paths.


