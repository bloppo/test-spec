# Tasks: In-App Navigation v1

**Input**: Design documents from `/specs/004-in-app-navigation/`
**Prerequisites**: spec.md (required), existing React + TypeScript + Vite app in `src/` and `tests/`

**Tests**: Test-first tasks are included per story because spec.md explicitly calls for fail-first, independently testable scenarios.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Add minimal routing dependency and feature folders for navigation work.

- [X] T001 Add routing dependency `react-router-dom` to `package.json`
- [X] T002 Create navigation route constants in `src/features/navigation/routes.ts`
- [X] T003 [P] Create navigation feature folders with index files in `src/features/navigation/` and `src/features/about/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build shared app shell and router scaffolding required by all stories.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T004 Refactor note state/orchestration from `src/App.tsx` into `src/features/notes/pages/NotesPage.tsx`
- [X] T005 [P] Create shared application shell with header and outlet in `src/features/navigation/components/AppShell.tsx`
- [X] T006 [P] Create top navigation component skeleton in `src/features/navigation/components/AppHeaderNav.tsx`
- [X] T007 Create base router map and app router component in `src/features/navigation/router/AppRouter.tsx`
- [X] T008 Wire root app export to router in `src/App.tsx` and keep mount path in `src/main.tsx`
- [X] T009 Update shared layout and navigation styles in `src/App.css`
- [X] T010 Update render helper to support route initialization in `tests/helpers/renderNotesWorkspace.tsx`

**Checkpoint**: Foundation ready - user story work can start.

---

## Phase 3: User Story 1 - Access Notes from Header (Priority: P1) 🎯 MVP

**Goal**: Users can always reach Notes through header navigation, with `/` as default landing route.

**Independent Test**: Start on `/about`, click `Notes`, verify route becomes `/` and Notes workspace behavior remains intact.

### Tests for User Story 1

- [X] T011 [P] [US1] Add contract test for `Notes` navigation destination in `tests/contract/ui-navigation-notes.contract.test.tsx`
- [X] T012 [P] [US1] Add integration test for default `/` route rendering Notes workspace in `tests/integration/navigation-notes-default-route.test.tsx`
- [X] T013 [P] [US1] Add integration test for `/about` to `/` Notes navigation in `tests/integration/navigation-notes-from-about.test.tsx`

### Implementation for User Story 1

- [X] T014 [US1] Implement `Notes` nav item route binding and active state in `src/features/navigation/components/AppHeaderNav.tsx`
- [X] T015 [US1] Map `/` route to `NotesPage` in `src/features/navigation/router/AppRouter.tsx`
- [X] T016 [US1] Preserve existing note workspace interactions after route refactor in `src/features/notes/pages/NotesPage.tsx`

**Checkpoint**: US1 is functional and testable on its own.

---

## Phase 4: User Story 2 - View About Page (Priority: P2)

**Goal**: Users can navigate to `/about` and view About content from the same header navigation.

**Independent Test**: Start on `/`, click `About`, verify route becomes `/about` and About content is shown.

### Tests for User Story 2

- [ ] T017 [P] [US2] Add contract test for `About` navigation destination in `tests/contract/ui-navigation-about.contract.test.tsx`
- [ ] T018 [P] [US2] Add integration test for navigating from Notes to About in `tests/integration/navigation-about-flow.test.tsx`
- [ ] T019 [P] [US2] Add refresh-resilience integration test for `/about` in `tests/integration/navigation-about-refresh.test.tsx`

### Implementation for User Story 2

- [ ] T020 [P] [US2] Create About page component content in `src/features/about/components/AboutPage.tsx`
- [ ] T021 [US2] Implement `About` nav item binding and active state in `src/features/navigation/components/AppHeaderNav.tsx`
- [ ] T022 [US2] Map `/about` route to `AboutPage` in `src/features/navigation/router/AppRouter.tsx`

**Checkpoint**: US1 and US2 are independently functional.

---

## Phase 5: User Story 3 - Recover from Invalid Routes (Priority: P3)

**Goal**: Unknown routes consistently redirect to `/` so users always recover to Notes.

**Independent Test**: Open an unknown path (for example `/xyz`) and verify automatic redirect to `/`.

### Tests for User Story 3

- [ ] T023 [P] [US3] Add integration test for unknown route redirect to `/` in `tests/integration/navigation-invalid-route-redirect.test.tsx`
- [ ] T024 [P] [US3] Add integration test for nested invalid route redirect in `tests/integration/navigation-invalid-nested-route-redirect.test.tsx`

### Implementation for User Story 3

- [ ] T025 [US3] Add wildcard route redirect to `/` in `src/features/navigation/router/AppRouter.tsx`
- [ ] T026 [US3] Keep deterministic fallback behavior in shared route constants in `src/features/navigation/routes.ts`

**Checkpoint**: All user stories are independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and cleanup across stories.

- [ ] T027 [P] Update navigation and route behavior documentation in `specs/004-in-app-navigation/quickstart.md`
- [ ] T028 Run full regression suite and record results for navigation and notes behavior in `tests/integration/`
- [ ] T029 [P] Refine accessibility labels/roles for nav landmarks and links in `src/features/navigation/components/AppShell.tsx` and `src/features/navigation/components/AppHeaderNav.tsx`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies.
- **Phase 2 (Foundational)**: Depends on Phase 1; blocks all user stories.
- **Phase 3 (US1)**: Depends on Phase 2.
- **Phase 4 (US2)**: Depends on Phase 2 and integrates with shared nav from US1.
- **Phase 5 (US3)**: Depends on Phase 2; can be implemented after US1 route map exists.
- **Phase 6 (Polish)**: Depends on all targeted stories being complete.

### User Story Dependencies

- **US1 (P1)**: Independent after foundational work; MVP candidate.
- **US2 (P2)**: Independent after foundational work; uses shared header navigation.
- **US3 (P3)**: Independent after foundational work; relies on final route table.

### Within Each User Story

- Write tests first and confirm failure.
- Implement route/component changes.
- Re-run story-specific tests before moving on.

---

## Parallel Execution Examples

### User Story 1

```bash
# Parallel test creation
T011 tests/contract/ui-navigation-notes.contract.test.tsx
T012 tests/integration/navigation-notes-default-route.test.tsx
T013 tests/integration/navigation-notes-from-about.test.tsx
```

### User Story 2

```bash
# Parallelizable test + component work
T017 tests/contract/ui-navigation-about.contract.test.tsx
T018 tests/integration/navigation-about-flow.test.tsx
T020 src/features/about/components/AboutPage.tsx
```

### User Story 3

```bash
# Parallel invalid-route coverage
T023 tests/integration/navigation-invalid-route-redirect.test.tsx
T024 tests/integration/navigation-invalid-nested-route-redirect.test.tsx
```

---

## Implementation Strategy

### MVP First (US1 only)

1. Complete Phase 1 and Phase 2.
2. Deliver Phase 3 (US1).
3. Validate Notes default route and header navigation.
4. Demo/release MVP.

### Incremental Delivery

1. Add US1 (Notes navigation).
2. Add US2 (About page).
3. Add US3 (invalid route redirect).
4. Finish with Phase 6 polish and regression.

### Parallel Team Strategy

1. One developer finalizes foundational router shell.
2. One developer handles US1/US2 tests while another implements About page content.
3. US3 redirect tests and wildcard implementation can run in parallel after route table is stable.
