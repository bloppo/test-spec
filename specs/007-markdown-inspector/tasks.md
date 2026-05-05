# Tasks: Markdown Inspector Page

**Input**: Design documents from `/specs/007-markdown-inspector/`
**Prerequisites**: plan.md ✓, spec.md ✓, research.md ✓, data-model.md ✓, contracts/ ✓, quickstart.md ✓
**Feature**: Add a stateless Markdown Inspector page at `/markdown` with side-by-side live preview, debounced rendering, error UX, and preserved route behavior

**Tests**: Contract, integration, and unit tests are REQUIRED for each user story and MUST be written before implementation tasks.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story. All tasks follow strict checklist format with task ID, parallelization marker, story label, and exact file paths.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the markdown feature source scaffolding and test stub files referenced by all design artifacts.

- [x] T001 Create markdown feature source files at `src/features/markdown/model/markdownTypes.ts`, `src/features/markdown/hooks/useDebounce.ts`, `src/features/markdown/hooks/useMarkdownParser.ts`, `src/features/markdown/components/MarkdownEditor.tsx`, `src/features/markdown/components/MarkdownPreview.tsx`, and `src/features/markdown/pages/MarkdownInspectorPage.tsx`
- [x] T002 [P] Create markdown test stub files at `tests/contract/header-nav-markdown.contract.test.tsx`, `tests/contract/markdown-route.contract.test.tsx`, `tests/contract/markdown-display.contract.test.tsx`, `tests/integration/markdown-navigation-flow.test.tsx`, `tests/integration/markdown-route-regression.test.tsx`, `tests/unit/markdown-debounce.test.ts`, and `tests/unit/markdown-parser.test.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Install the `marked` library, add the shared route constant, define domain types, and register the `/markdown` route — primitives that all three user stories depend on.

**⚠️ CRITICAL**: Complete this phase before starting any user story work.

- [x] T003 Install `marked` dependency and update `package.json` by running `npm install marked` from repo root (verify `@types/marked` if needed; use bundled types if the separate package is unavailable)
- [x] T004 Add `MARKDOWN: '/markdown'` constant to `NAVIGATION_ROUTES` in `src/features/navigation/routes.ts`
- [x] T005 [P] Define `MarkdownInputState`, `MarkdownRenderResult`, `MarkdownParseError`, and `MarkdownPreviewAlert` TypeScript types in `src/features/markdown/model/markdownTypes.ts` (per data-model.md entities)
- [x] T006 [P] Register the `/markdown` route under the existing `AppShell` in `src/features/navigation/router/AppRouter.tsx` (follow the `/weather` registration pattern from 006)

**Checkpoint**: `marked` installed, route constant exported, domain types defined, and `/markdown` route registered — user story implementation can now begin in parallel.

---

## Phase 3: User Story 1 - Access Markdown Inspector Page from Navigation (Priority: P1) 🎯 MVP

**Goal**: Users can discover and open the Markdown Inspector page from the top header navigation from any existing page.

**Independent Test**: From Notes, About, Terms of Service, Privacy, or Weather, click the `Markdown` header link and confirm the app navigates to `/markdown`, the page heading "Mark Down Inspector" is visible, and all existing navigation links remain available.

### Tests for User Story 1 (REQUIRED) ⚠️

> **NOTE**: Write these tests first and confirm they FAIL before implementation.

- [x] T007 [P] [US1] Write header navigation contract test for the `Markdown` link in `tests/contract/header-nav-markdown.contract.test.tsx` (verify header renders a link with name "Markdown" that navigates to `/markdown` and receives active-state styling; existing links remain visible — per IC-001 and Contract 1 selector `getByRole('link', { name: 'Markdown' })`)
- [x] T008 [P] [US1] Write route shell contract test for `/markdown` in `tests/contract/markdown-route.contract.test.tsx` (verify `/markdown` renders the Markdown Inspector page inside `AppShell` with heading matching `/markdown inspector/i` — per IC-003 selector `getByRole('heading', { name: /markdown inspector/i })`)
- [x] T009 [P] [US1] Write navigation-flow integration test from all existing top-level pages to Markdown in `tests/integration/markdown-navigation-flow.test.tsx` (navigate from Notes → Markdown, About → Markdown, Terms → Markdown, Privacy → Markdown, Weather → Markdown; verify `/markdown` renders each time and header links stay visible — per US1 acceptance scenarios 1–3)

### Implementation for User Story 1

- [x] T010 [US1] Add the `Markdown` `NavLink` with active-state behavior to `src/features/navigation/components/AppHeaderNav.tsx` (use `NAVIGATION_ROUTES.MARKDOWN` constant; follow existing Notes/About/Weather NavLink pattern; active state via `NavLink` `className` callback)
- [x] T011 [US1] Implement the Markdown Inspector page shell with page title "Mark Down Inspector" in `src/features/markdown/pages/MarkdownInspectorPage.tsx` (render `<h1>` heading; placeholder layout content; page is reachable via the registered `/markdown` route from T006)

**Checkpoint**: User Story 1 is independently testable — Markdown is reachable from every header page and T007–T009 pass.

---

## Phase 4: User Story 2 - View and Preview Markdown Content (Priority: P1)

**Goal**: Users can enter markdown in a left-hand input area and see a debounced live preview of rendered HTML in a right-hand pane, with graceful error UX for invalid or malformed markdown.

**Independent Test**: Open `/markdown` directly, verify an input textarea (left) and a preview pane (`<article aria-label="Preview">`, right) are visible in a side-by-side Flexbox layout; type `# Hello` and confirm a rendered `<h1>` appears in the preview within 300 ms; type an unclosed code fence and confirm the preview pane gains a red-outline class and a dismissible `<aside role="note">` alert appears at the top of the preview.

### Tests for User Story 2 (REQUIRED) ⚠️

> **NOTE**: Write these tests first and confirm they FAIL before implementation.

- [x] T012 [P] [US2] Write markdown display contract test in `tests/contract/markdown-display.contract.test.tsx` (verify input area present via `getByRole('textbox')` or `getByLabelText(/markdown/i)`; preview pane present via `getByRole('article', { name: /preview/i })`; typing markdown updates preview HTML; error alert appears via `getByRole('note')` on malformed input; dismiss button via `getByRole('button', { name: /dismiss/i })` hides alert; red-outline CSS class applied to preview container on error — per Contract 2 and IC-002)
- [x] T013 [P] [US2] Write unit tests for `useMarkdownParser` in `tests/unit/markdown-parser.test.ts` (verify `parseMarkdown('')` returns `{ html: '', hasErrors: false, errors: [] }`; `parseMarkdown('# Hello')` returns rendered heading HTML with `hasErrors: false`; unclosed code fence returns `hasErrors: true` and one `MarkdownParseError` with `severity: 'warning'`; `marked.parse()` exception returns `{ html: '', hasErrors: true, errors: [{ severity: 'error' }] }` — per data-model.md derivation rules)
- [x] T014 [P] [US2] Write unit tests for `useDebounce` hook in `tests/unit/markdown-debounce.test.ts` (use Vitest fake timers; verify debounced value does not update before 300 ms elapses; updates after 300 ms; cleanup clears pending timer on unmount — per research Decision 2)

### Implementation for User Story 2

- [x] T015 [US2] Implement `parseMarkdown` wrapper and `useMarkdownParser` hook in `src/features/markdown/hooks/useMarkdownParser.ts` (wrap `marked.parse()` in try/catch; run lightweight pre-scan for odd ` ``` ` count and unmatched HTML tags; return `MarkdownRenderResult` with `html`, `hasErrors`, and `errors[]`; expose as composable hook accepting raw markdown string — per research Decision 4 and data-model.md)
- [x] T016 [P] [US2] Implement generic `useDebounce<T>(value: T, delay: number): T` hook in `src/features/markdown/hooks/useDebounce.ts` (use `useEffect` with `setTimeout`/`clearTimeout`; cleanup on value change and unmount — per research Decision 2)
- [x] T017 [P] [US2] Build `MarkdownEditor` textarea component in `src/features/markdown/components/MarkdownEditor.tsx` (render `<textarea>` with explicit `<label>` or `aria-label` association for WCAG 2.1 AA; accept `value` and `onChange` props; visible `:focus-visible` outline — per IC-004 and Contract 4)
- [x] T018 [US2] Build `MarkdownPreview` pane component in `src/features/markdown/components/MarkdownPreview.tsx` (render `<article aria-label="Preview">` with `aria-live="polite"`; inject rendered HTML via `dangerouslySetInnerHTML`; apply red-outline CSS class (e.g., `.preview--has-errors`) when `hasErrors` is `true`; render dismissible `<aside role="note">` alert at top of pane with `summaryText` when `hasErrors && !dismissed`; dismiss button calls handler and on dismiss focus returns to textarea — per Contract 2, data-model.md `MarkdownPreviewAlert`, IC-004)
- [x] T019 [US2] Wire `MarkdownInspectorPage` with full side-by-side Flexbox layout in `src/features/markdown/pages/MarkdownInspectorPage.tsx` (compose `MarkdownEditor` left + `MarkdownPreview` right with `flex-direction: row`, each column `flex: 1` and `overflow-y: auto`; connect `useDebounce(rawContent, 300)` to `useMarkdownParser`; manage `dismissed` alert state; reset `dismissed` on new error set — per research Decision 3 and data-model.md `MarkdownPreviewAlert` state transitions)

**Checkpoint**: User Story 2 is independently testable — `/markdown` shows a functional side-by-side inspector with debounced preview, error UX, and T012–T014 all pass.

---

## Phase 5: User Story 3 - Preserve Existing Route Behavior (Priority: P2)

**Goal**: Existing routes continue to work unchanged, `/markdown` supports direct load and browser refresh, and unknown or nested routes still redirect to `/` using the global fallback.

**Independent Test**: Direct-load `/markdown` and confirm the Markdown Inspector page renders with empty input and ready preview; refresh on `/markdown` and confirm the same; navigate across Notes/About/Terms/Privacy/Weather/Markdown in any order and confirm each destination renders correctly; enter `/markdown/unknown` and confirm redirect to `/`.

### Tests for User Story 3 (REQUIRED) ⚠️

> **NOTE**: Write these tests first and confirm they FAIL before implementation.

- [x] T020 [P] [US3] Write route-regression integration test in `tests/integration/markdown-route-regression.test.tsx` (verify direct load of `/markdown` renders Markdown Inspector with empty textarea and empty preview; verify browser refresh on `/markdown` re-renders the same page; verify all existing routes `/`, `/about`, `/tos`, `/privacy`, `/weather` still resolve correctly after Markdown is added — per US3 acceptance scenarios 1–2 and IC-003)
- [x] T021 [P] [US3] Extend unknown-route redirect contract coverage for `/markdown/unknown` in `tests/contract/unknown-route-redirect.contract.test.tsx` (verify `/markdown/unknown` redirects to `/` via the existing `* -> /` wildcard fallback — per US3 acceptance scenario 3 and Contract 3 error behavior)

### Implementation for User Story 3

- [x] T022 [US3] Verify and harden `/markdown` direct-entry and wildcard redirect behavior in `src/features/navigation/router/AppRouter.tsx` (confirm `/markdown` resolves inside `AppShell` on direct entry; confirm nested unknown routes beneath `/markdown` are still caught by the global `* -> /` fallback; make no changes to existing route entries)
- [x] T023 [US3] Update repeat-render test support for `/markdown` refresh scenarios in `tests/helpers/renderNotesWorkspace.tsx` if the helper needs the new route registered to simulate direct load (follow the same pattern used for `/weather` in 006; no change needed if router already covers `/markdown` after T006)

**Checkpoint**: User Story 3 confirms markdown routing does not regress existing navigation and fallback behavior — T020–T021 pass.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility verification, full test suite validation, and build confirmation across all stories.

- [x] T024 [P] Audit and apply WCAG 2.1 Level AA accessibility requirements across `src/features/markdown/components/MarkdownEditor.tsx` and `src/features/markdown/components/MarkdownPreview.tsx` (verify `<label>`/`aria-label` on textarea, `aria-live="polite"` on preview container, `role="note"` on error alert, `Escape` key dismisses alert and returns focus to textarea, visible `:focus-visible` outlines on all interactive elements, colour contrast ≥ 4.5:1 normal text — per IC-004 and Contract 4)
- [x] T025 [P] Run targeted markdown contract, integration, and unit tests from `package.json` against `tests/contract/header-nav-markdown.contract.test.tsx`, `tests/contract/markdown-route.contract.test.tsx`, `tests/contract/markdown-display.contract.test.tsx`, `tests/integration/markdown-navigation-flow.test.tsx`, `tests/integration/markdown-route-regression.test.tsx`, `tests/unit/markdown-parser.test.ts`, and `tests/unit/markdown-debounce.test.ts`
- [x] T026 Run full `npm test` and `npm run build` validation from `package.json` (all tests must pass; build must complete without TypeScript errors)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1: Setup** → no dependencies; can start immediately
- **Phase 2: Foundational** → depends on Phase 1; blocks all user stories
- **Phase 3: US1** → depends on Phase 2; no dependency on US2 or US3
- **Phase 4: US2** → depends on Phase 2; no dependency on US1; can run in parallel with US1 after Foundational completes
- **Phase 5: US3** → depends on US1 and US2 complete (validates the integrated route set)
- **Phase 6: Polish** → depends on all user stories

### User Story Dependencies

- **US1 (P1)**: Starts after Foundational — no dependency on other stories ✓
- **US2 (P1)**: Starts after Foundational — independent of US1; can run in parallel ✓
- **US3 (P2)**: Starts after US1 and US2 — validates cross-story behavior with full route set active

### Within Each User Story

- Write contract/integration/unit tests **first**; confirm they FAIL before implementation begins
- Types and hooks before components
- Components before page composition
- Page composition before route wiring

### Dependency Graph

`Setup → Foundational → {US1 ‖ US2} → US3 → Polish`

### Parallel Opportunities

- T002 can run in parallel with T001 (different output files).
- T005 and T006 can run in parallel after T004 (different files).
- T007, T008, T009 can run in parallel (different test files, no blockers within US1 test phase).
- T013 and T014 can run in parallel (different test files within US2 test phase); T012 can also be written in parallel.
- T016 and T017 can run in parallel after T015 (different component files within US2).
- T020 and T021 can run in parallel (different test files within US3 test phase).
- T024 and T025 can run in parallel during Polish.

---

## Parallel Example: User Story 1

```text
Run together after Phase 2:
- T007 [US1] tests/contract/header-nav-markdown.contract.test.tsx
- T008 [US1] tests/contract/markdown-route.contract.test.tsx
- T009 [US1] tests/integration/markdown-navigation-flow.test.tsx

Then sequentially:
- T010 [US1] src/features/navigation/components/AppHeaderNav.tsx
- T011 [US1] src/features/markdown/pages/MarkdownInspectorPage.tsx
```

## Parallel Example: User Story 2

```text
Run together after Phase 2:
- T012 [US2] tests/contract/markdown-display.contract.test.tsx
- T013 [US2] tests/unit/markdown-parser.test.ts
- T014 [US2] tests/unit/markdown-debounce.test.ts

Then sequentially → T015, then in parallel:
- T016 [US2] src/features/markdown/hooks/useDebounce.ts
- T017 [US2] src/features/markdown/components/MarkdownEditor.tsx

Then sequentially:
- T018 [US2] src/features/markdown/components/MarkdownPreview.tsx
- T019 [US2] src/features/markdown/pages/MarkdownInspectorPage.tsx
```

## Parallel Example: User Story 3

```text
Run together after US1 and US2 complete:
- T020 [US3] tests/integration/markdown-route-regression.test.tsx
- T021 [US3] tests/contract/unknown-route-redirect.contract.test.tsx

Then sequentially:
- T022 [US3] src/features/navigation/router/AppRouter.tsx
- T023 [US3] tests/helpers/renderNotesWorkspace.tsx
```

---

## Implementation Strategy

### MVP First

1. Complete Phase 1 (Setup) and Phase 2 (Foundational).
2. Deliver Phase 3 (US1) — Markdown page is reachable from the header.
3. Validate US1 independently before continuing to US2.

### Incremental Delivery

1. **Setup + Foundational** — scaffold files, install `marked`, register route constant and router entry.
2. **US1** — header link and page shell; independently deployable.
3. **US2** — full inspector experience: live preview, debounce, error UX; independently deployable.
4. **US3** — route-regression safety; validates the integrated feature set.
5. **Polish** — accessibility audit, full test + build validation.

### Recommended MVP Scope

- **Primary MVP**: US1 only (header link + page shell visible)
- **Demo-ready MVP+**: US1 + US2 (fully functional markdown inspection with live preview and error UX)

### Parallel Team Strategy (2 Developers)

```text
Developer A (US1)                    Developer B (US2)
0:00 T007–T009 write tests           0:00 T012–T014 write tests (parallel)
0:30 T010–T011 implement             0:30 T015–T019 implement (parallel)
1:30 US1 complete/passing            2:00 US2 complete/passing
      ↓                                     ↓
2:30 Both meet: Start US3 together (T020–T023) → Polish (T024–T026)
```

---

## Validation Summary

- **Total tasks**: 26
- **Task counts by story**: Setup = 2, Foundational = 4, **US1 = 5**, **US2 = 8**, **US3 = 4**, Polish = 3
- **Parallelizable tasks**: 15 (`T002`, `T005`, `T006`, `T007`, `T008`, `T009`, `T012`, `T013`, `T014`, `T016`, `T017`, `T020`, `T021`, `T024`, `T025`)
- **Independent test criteria**:
  - US1: Click `Markdown` from any page → `/markdown` renders with heading "Mark Down Inspector"; existing links visible
  - US2: `/markdown` shows side-by-side layout; typing `# Hello` produces rendered `<h1>` within 300 ms; unclosed code fence triggers red-outline + dismissible `<aside role="note">` alert
  - US3: Direct load and refresh on `/markdown` succeed; all existing routes unchanged; `/markdown/unknown` redirects to `/`
- **Suggested MVP scope**: US1 (Phase 3) for minimum discoverability; US1 + US2 for demo-ready feature
- **Checklist format validation**: All 26 tasks use sequential `T###` IDs, optional `[P]` parallelization markers, required `[US#]` labels for all story-phase tasks, and at least one exact file path per task ✓

