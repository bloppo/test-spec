# Tasks: Weather Report Page

**Input**: Design documents from `/specs/006-weather-report-page/`
**Prerequisites**: plan.md ✓, spec.md ✓, research.md ✓, data-model.md ✓, contracts/ ✓, quickstart.md ✓
**Feature**: Add a static/mock-data Weather Report page with header navigation and preserved route behavior

**Tests**: Contract, integration, and unit tests are REQUIRED by the plan and MUST be written before implementation tasks.

**Organization**: Tasks are grouped by user story for independent delivery, with shared scaffolding and foundational routing completed first.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the weather feature and test scaffolding referenced by the design artifacts.

- [X] T001 Create weather feature source files at `src/features/weather/data/mockWeatherReport.ts`, `src/features/weather/model/weatherReport.ts`, `src/features/weather/components/WeatherReportPanel.tsx`, and `src/features/weather/pages/WeatherReportPage.tsx`
- [X] T002 [P] Create weather test files at `tests/contract/header-nav-weather.contract.test.tsx`, `tests/contract/weather-route.contract.test.tsx`, `tests/contract/weather-display.contract.test.tsx`, `tests/integration/weather-navigation-flow.test.tsx`, `tests/integration/weather-route-regression.test.tsx`, and `tests/unit/weather-view-model.test.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Add shared route and weather-domain primitives that all user stories depend on.

**⚠️ CRITICAL**: Complete this phase before starting user story work.

- [X] T003 Add the `WEATHER` route constant to `src/features/navigation/routes.ts`
- [X] T004 [P] Define `WeatherReportSnapshot`, `WeatherReportViewModel`, and availability-state helpers in `src/features/weather/model/weatherReport.ts`
- [X] T005 [P] Register the `/weather` route in `src/features/navigation/router/AppRouter.tsx`

**Checkpoint**: Route and domain foundations are ready for story implementation.

---

## Phase 3: User Story 1 - Reach Weather Page from Navigation (Priority: P1) 🎯 MVP

**Goal**: Users can discover and open the Weather Report page from the existing top navigation.

**Independent Test**: From Notes, About, Terms of Service, or Privacy, click `Weather` and confirm `/weather` renders the Weather Report page with the header still visible.

### Tests for User Story 1 (REQUIRED) ⚠️

> **NOTE**: Write these tests first and confirm they fail before implementation.

- [X] T006 [P] [US1] Write header navigation contract coverage for the `Weather` link in `tests/contract/header-nav-weather.contract.test.tsx`
- [X] T007 [P] [US1] Write route-shell contract coverage for `/weather` in `tests/contract/weather-route.contract.test.tsx`
- [X] T008 [P] [US1] Write navigation-flow integration coverage from existing top-level pages to Weather in `tests/integration/weather-navigation-flow.test.tsx`

### Implementation for User Story 1

- [X] T009 [US1] Add the `Weather` nav link and active-state behavior in `src/features/navigation/components/AppHeaderNav.tsx`
- [X] T010 [US1] Implement the Weather Report page shell heading in `src/features/weather/pages/WeatherReportPage.tsx`

**Checkpoint**: User Story 1 is independently testable from the shared header navigation.

---

## Phase 4: User Story 2 - View Current Weather Report (Priority: P1)

**Goal**: Users can read a labeled current-weather summary with graceful partial and unavailable states.

**Independent Test**: Open `/weather` and verify location, condition, temperature, and last-updated labels render from bundled mock data, while incomplete payloads still show readable fallback content.

### Tests for User Story 2 (REQUIRED) ⚠️

- [X] T011 [P] [US2] Write weather display contract tests for available, partial, and unavailable payloads in `tests/contract/weather-display.contract.test.tsx`
- [X] T012 [P] [US2] Write availability normalization unit tests in `tests/unit/weather-view-model.test.ts`

### Implementation for User Story 2

- [X] T013 [US2] Implement availability normalization and fallback messages in `src/features/weather/model/weatherReport.ts`
- [X] T014 [P] [US2] Populate the bundled mock weather snapshot in `src/features/weather/data/mockWeatherReport.ts`
- [X] T015 [P] [US2] Build the labeled weather summary panel in `src/features/weather/components/WeatherReportPanel.tsx`
- [X] T016 [US2] Connect `WeatherReportPage` to mock data and `WeatherReportPanel` in `src/features/weather/pages/WeatherReportPage.tsx`

**Checkpoint**: User Story 2 shows full, partial, and unavailable weather states without any API dependency.

---

## Phase 5: User Story 3 - Preserve Existing Route Behavior (Priority: P2)

**Goal**: Existing routes continue to work, `/weather` supports direct load and refresh, and unknown routes still redirect to `/`.

**Independent Test**: Direct-load `/weather`, refresh on `/weather`, navigate across Notes/About/Terms/Privacy/Weather, and confirm `/weather/unknown` still redirects to `/`.

### Tests for User Story 3 (REQUIRED) ⚠️

- [X] T017 [P] [US3] Write route-regression integration coverage for direct load, refresh, and existing route preservation in `tests/integration/weather-route-regression.test.tsx`
- [X] T018 [P] [US3] Extend unknown-route redirect contract coverage for `/weather/unknown` in `tests/contract/unknown-route-redirect.contract.test.tsx`

### Implementation for User Story 3

- [X] T019 [US3] Preserve `/weather` direct-entry and wildcard redirect behavior in `src/features/navigation/router/AppRouter.tsx`
- [X] T020 [US3] Update repeat-render test support for `/weather` refresh scenarios in `tests/helpers/renderNotesWorkspace.tsx`

**Checkpoint**: User Story 3 confirms weather routing does not regress current navigation and fallback behavior.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final accessibility, regression, and release validation across all stories.

- [X] T021 [P] Refine weather accessibility labels and fallback copy in `src/features/weather/components/WeatherReportPanel.tsx` and `src/features/weather/pages/WeatherReportPage.tsx`
- [X] T022 [P] Run targeted weather contract, integration, and unit validation from `package.json` against `tests/contract/`, `tests/integration/`, and `tests/unit/weather-view-model.test.ts`
- [X] T023 Run full `npm test` and `npm run build` validation from `package.json`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1: Setup** → no dependencies
- **Phase 2: Foundational** → depends on Phase 1 and blocks all user stories
- **Phase 3: US1** → depends on Phase 2
- **Phase 4: US2** → depends on Phase 2; can run in parallel with US1 after foundational work completes
- **Phase 5: US3** → depends on US1 and US2 because it validates the integrated route set
- **Phase 6: Polish** → depends on all user stories

### User Story Dependencies

- **US1 (P1)**: Starts after Foundational; no dependency on other stories
- **US2 (P1)**: Starts after Foundational; no dependency on other stories
- **US3 (P2)**: Starts after US1 and US2

### Within Each User Story

- Tests must be written and fail before implementation.
- Shared model work precedes page wiring for US2.
- Route-regression fixes follow routed-page availability in US3.

### Dependency Graph

`Setup → Foundational → {US1, US2} → US3 → Polish`

### Parallel Opportunities

- `T002`, `T004`, and `T005` can run in parallel once file scaffolding exists.
- `T006`, `T007`, and `T008` can run in parallel for US1.
- `T011` and `T012` can run in parallel for US2; `T014` and `T015` can also run in parallel after `T013` is defined.
- `T017` and `T018` can run in parallel for US3.
- `T021` and `T022` can run in parallel during Polish.

---

## Parallel Example: User Story 1

```text
Run together after Phase 2:
- T006 [US1] tests/contract/header-nav-weather.contract.test.tsx
- T007 [US1] tests/contract/weather-route.contract.test.tsx
- T008 [US1] tests/integration/weather-navigation-flow.test.tsx
```

## Parallel Example: User Story 2

```text
Run together after Phase 2:
- T011 [US2] tests/contract/weather-display.contract.test.tsx
- T012 [US2] tests/unit/weather-view-model.test.ts

Then run together after T013:
- T014 [US2] src/features/weather/data/mockWeatherReport.ts
- T015 [US2] src/features/weather/components/WeatherReportPanel.tsx
```

## Parallel Example: User Story 3

```text
Run together after US1 and US2 complete:
- T017 [US3] tests/integration/weather-route-regression.test.tsx
- T018 [US3] tests/contract/unknown-route-redirect.contract.test.tsx
```

---

## Implementation Strategy

### MVP First

1. Complete Phase 1 and Phase 2.
2. Deliver Phase 3 (US1) so Weather is reachable from the header.
3. Validate US1 independently before continuing.

### Incremental Delivery

1. Add shared scaffolding and foundational routing.
2. Deliver US1 for discoverability.
3. Deliver US2 for the full static/mock weather experience.
4. Deliver US3 for regression safety.
5. Finish with Polish validation.

### Recommended MVP Scope

- **Primary MVP**: US1 only
- **Demo-ready MVP+**: US1 + US2 for a fully visible static weather page

---

## Validation Summary

- Total tasks: 23
- User story task counts: **US1 = 5**, **US2 = 6**, **US3 = 4**
- Parallelizable tasks: **14** (`T002`, `T004`, `T005`, `T006`, `T007`, `T008`, `T011`, `T012`, `T014`, `T015`, `T017`, `T018`, `T021`, `T022`)
- Checklist format validation: All tasks use sequential `T###` IDs, optional `[P]` parallelization markers, required `[US#]` labels for story-phase tasks, and at least one exact file path per task
- Test-first validation: All story phases start with required test tasks before implementation tasks
