# Tasks: Weather City Dropdown Navigation

**Input**: Design documents from `/specs/008-weather-city-dropdown/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md, contracts/weather-city-dropdown-ui-contract.md

**Tests**: Contract, integration, and unit tests are required. Foundational behavior-changing work is covered by fail-first tests before implementation, and each user story keeps its own tests before its implementation tasks.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Prepare test scaffolding for weather dropdown delivery.

- [X] T001 Create contract test suite scaffold in `tests/contract/README.md`
- [X] T002 [P] Create reusable weather city fixtures in `tests/helpers/weatherCityFixtures.ts`
- [X] T003 [P] Create route/navigation assertion helpers in `tests/helpers/navigationAssertions.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Write fail-first tests for shared route/data/layout behavior, then implement the foundational changes they cover.

### Foundational Tests (write and fail first)

- [X] T004 [P] Add unit tests for `WeatherCity` literals and deterministic ordering in `tests/unit/weather-city.test.ts`
- [X] T005 [P] Add unit tests for weather route resolution constants and `/weather/*` prefix matching in `tests/unit/weather-route-resolution.test.ts`
- [X] T006 [P] Add integration tests for `/weather` redirect and unknown weather fallback in `tests/integration/weather-route-resolution.test.tsx`
- [X] T007 [P] Add responsive layout test for header trigger persistence plus panel viewport constraints/no horizontal overflow (FR-017, SC-010) in `tests/integration/weather-dropdown-responsive.test.tsx`

### Foundational Implementation

- [X] T008 Add weather city route constants and route types in `src/features/navigation/routes.ts`
- [X] T009 [P] Add `WeatherCity` entity, ordering, and validation helpers in `src/features/weather/model/weatherCity.ts`
- [X] T010 [P] Refactor weather mock data to city-keyed snapshots in `src/features/weather/data/mockWeatherReport.ts`
- [X] T011 Add canonical weather city routes (`/weather/phoenix`, `/weather/flagstaff`) in `src/features/navigation/router/AppRouter.tsx`
- [X] T012 [P] Add base Weather dropdown layout and viewport-constrained panel styles in `src/App.css`

**Checkpoint**: Foundational routing, data, and responsive layout behavior are verified by tests before code changes land.

---

## Phase 3: User Story 1 - Navigate to a City Weather Page via Dropdown (Priority: P1) 🎯 MVP

**Goal**: Replace single Weather nav link with a disclosure dropdown that navigates to Phoenix and Flagstaff routes.

**Independent Test**: From any page, open Weather dropdown via click or keyboard, select each city, and verify navigation to `/weather/phoenix` and `/weather/flagstaff`.

### Tests for User Story 1 (write and fail first)

- [X] T013 [P] [US1] Add contract tests for Weather disclosure trigger, city links, click/keyboard open behavior, and close-on-selection in `tests/contract/weather-dropdown.contract.test.tsx`
- [X] T014 [P] [US1] Add integration tests for non-weather-page to city navigation and city-to-city switching in `tests/integration/weather-dropdown-navigation.test.tsx`
- [X] T015 [P] [US1] Add unit tests for dropdown state transitions (open, select-close, Escape-close, outside-click close, Tab-out no-close) in `tests/unit/weather-dropdown-state.test.ts`

### Implementation for User Story 1

- [X] T016 [US1] Replace Weather NavLink with disclosure button and city NavLinks in `src/features/navigation/components/AppHeaderNav.tsx`
- [X] T017 [US1] Implement click/keyboard-only trigger handling (Enter/Space, no hover open) in `src/features/navigation/components/AppHeaderNav.tsx`
- [X] T018 [US1] Implement close semantics (close on selection, Escape, outside click; keep open on Tab-out) in `src/features/navigation/components/AppHeaderNav.tsx`
- [X] T019 [US1] Add dropdown trigger/panel/link interaction styles in `src/App.css`

**Checkpoint**: US1 delivers keyboard and mouse navigation to both city routes through header dropdown.

---

## Phase 4: User Story 2 - View City-Specific Weather Report (Priority: P1)

**Goal**: Render city-attributed weather content with static/mock data and unavailable-state handling.

**Independent Test**: Open `/weather/phoenix` and `/weather/flagstaff` directly and verify city labels plus distinct condition/temperature/updated values; verify unavailable messaging on malformed/missing data.

### Tests for User Story 2 (write and fail first)

- [X] T020 [P] [US2] Add contract tests for city-specific weather rendering and unavailable-state output in `tests/contract/weather-city-report.contract.test.tsx`
- [X] T021 [P] [US2] Add integration tests for direct URL entry and refresh behavior on both city routes in `tests/integration/weather-city-route-entry.test.tsx`
- [X] T022 [P] [US2] Add unit tests for city snapshot lookup and available/partial/unavailable weather view-model derivation in `tests/unit/weather-city-data.test.ts`

### Implementation for User Story 2

- [X] T023 [US2] Add distinct Phoenix and Flagstaff snapshot payloads in `src/features/weather/data/mockWeatherReport.ts`
- [X] T024 [US2] Implement city snapshot resolver and unknown-city guard in `src/features/weather/model/cityWeatherReport.ts`
- [X] T025 [US2] Resolve city from route and render city-attributed weather page headings/content in `src/features/weather/pages/WeatherReportPage.tsx`
- [X] T026 [US2] Add city-aware unavailable/partial messaging integration in `src/features/weather/pages/WeatherReportPage.tsx`

**Checkpoint**: US2 delivers distinct, static city weather pages with resilient unavailable behavior.

---

## Phase 5: User Story 3 - Active State Correctly Reflects Current City (Priority: P2)

**Goal**: Keep city link active styles and parent Weather trigger active highlight aligned with route state.

**Independent Test**: On `/weather/phoenix` verify Phoenix link and Weather trigger are active; on `/weather/flagstaff` verify Flagstaff and Weather trigger are active; on non-weather routes verify trigger is not active.

### Tests for User Story 3 (write and fail first)

- [X] T027 [P] [US3] Add contract tests for parent-active Weather trigger and city link active-state parity in `tests/contract/weather-active-state.contract.test.tsx`
- [X] T028 [P] [US3] Add integration tests for active-state updates across weather and non-weather route transitions in `tests/integration/weather-active-state-flow.test.tsx`
- [X] T029 [P] [US3] Add unit tests for weather-route active matching utility in `tests/unit/weather-route-matcher.test.ts`

### Implementation for User Story 3

- [X] T030 [US3] Implement `/weather/*` active-route matcher utility in `src/features/navigation/utils/isWeatherRouteActive.ts`
- [X] T031 [US3] Apply parent-active class to Weather trigger and active class parity for city NavLinks in `src/features/navigation/components/AppHeaderNav.tsx`
- [X] T032 [US3] Ensure Escape returns focus to trigger while Tab preserves open state in `src/features/navigation/components/AppHeaderNav.tsx`
- [X] T033 [US3] Refine active/focus styles for Weather trigger and city links across breakpoints in `src/App.css`

**Checkpoint**: US3 provides consistent active-state feedback for both parent trigger and city links.

---

## Phase 6: User Story 4 - Preserve All Existing Route Behavior (Priority: P2)

**Goal**: Preserve legacy and wildcard behavior while keeping all existing routes stable.

**Independent Test**: Verify `/weather` redirects to `/weather/phoenix`, unknown `/weather/*` routes redirect to `/`, and existing routes (`/`, `/about`, `/tos`, `/privacy`, `/markdown`) remain functional.

### Tests for User Story 4 (write and fail first)

- [X] T034 [P] [US4] Add contract tests for `/weather` legacy redirect and unknown weather sub-route fallback behavior in `tests/contract/weather-route-redirects.contract.test.tsx`
- [X] T035 [P] [US4] Add integration regression tests for Notes/About/ToS/Privacy/Markdown navigation after dropdown rollout in `tests/integration/navigation-regression-after-weather-dropdown.test.tsx`
- [X] T036 [P] [US4] Add unit tests for weather route resolution helpers (`/weather` default city, unknown weather path fallback) in `tests/unit/weather-route-resolution.test.ts`

### Implementation for User Story 4

- [X] T037 [US4] Add legacy `/weather` redirect to `/weather/phoenix` in `src/features/navigation/router/AppRouter.tsx`
- [X] T038 [US4] Preserve unknown weather sub-route redirect-to-Notes fallback behavior in `src/features/navigation/router/AppRouter.tsx`
- [X] T039 [US4] Update route constants for legacy, canonical city, and weather prefix checks in `src/features/navigation/routes.ts`

**Checkpoint**: US4 confirms no route regressions and preserves all required fallback behavior.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, documentation, and release readiness.

- [X] T040 [P] Run and fix full weather feature tests in `tests/contract/`, `tests/integration/`, and `tests/unit/`
- [X] T041 [P] Update end-to-end validation commands and acceptance checklist in `specs/008-weather-city-dropdown/quickstart.md`
- [X] T042 Update navigation/weather implementation notes in `README.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1) has no dependencies.
- Foundational (Phase 2) depends on Phase 1 and must complete its tests before its implementation tasks.
- User story phases (Phase 3-6) depend on Phase 2 completion.
- Polish (Phase 7) depends on completion of selected stories.

### User Story Dependencies

- **US1 (P1)**: Starts after Foundational; provides dropdown interaction baseline.
- **US2 (P1)**: Starts after Foundational; can run in parallel with US1 but uses shared route/data primitives.
- **US3 (P2)**: Depends on US1 dropdown implementation and route primitives.
- **US4 (P2)**: Depends on foundational routing and is validated after US1/US2 integration to catch regressions.

### Within Each Phase

- Foundational tests must fail before foundational implementation changes.
- Each user story must author contract, integration, and unit tests before implementation.
- Implement UI/data/routing changes only after test failures are confirmed.
- Story checkpoint must pass before moving to next priority.

### Traceability Matrix (FR / IC / SC)

| Story / Scope | Requirements | Interface Contracts | Success Criteria | Task Coverage |
|---|---|---|---|---|
| Foundational routing and responsive baseline | FR-011, FR-012, FR-015, FR-017 | IC-003, IC-004 | SC-003, SC-004, SC-005, SC-010 | T004-T012 (notably T006 `/weather` + fallback routing and T007 responsive overflow/viewport assertions) |
| US1 — Dropdown navigation behavior | FR-001, FR-002, FR-003, FR-004, FR-010, FR-014 | IC-001, IC-002 | SC-001, SC-008, SC-011 | T013-T019 |
| US2 — City report rendering | FR-005, FR-006, FR-007, FR-008 | IC-002, IC-003 | SC-002, SC-009 | T020-T026 |
| US3 — Active-state fidelity | FR-009, FR-016 | IC-001 | SC-007 | T027-T033 |
| US4 — Route preservation/regression safety | FR-011, FR-012, FR-013 | IC-003, IC-004 | SC-003, SC-004, SC-005, SC-006 | T034-T039 |
| Polish and release validation | FR-001 through FR-017 | IC-001 through IC-004 | SC-001 through SC-011 | T040-T042 |

---

## Parallel Opportunities

- **Setup**: T002 and T003 can run in parallel.
- **Foundational tests**: T004, T005, T006, and T007 can run in parallel.
- **Foundational implementation**: T009, T010, and T012 can run in parallel after T008 starts; T011 follows route/data readiness.
- **US1**: T013, T014, and T015 can run in parallel.
- **US2**: T020, T021, and T022 can run in parallel.
- **US3**: T027, T028, and T029 can run in parallel.
- **US4**: T034, T035, and T036 can run in parallel.
- **Polish**: T040 and T041 can run in parallel.

---

## Parallel Example: User Story 1

```bash
# Execute fail-first US1 tests in parallel workstreams:
Task: "T013 [US1] Contract dropdown behavior tests in tests/contract/weather-dropdown.contract.test.tsx"
Task: "T014 [US1] Integration dropdown navigation tests in tests/integration/weather-dropdown-navigation.test.tsx"
Task: "T015 [US1] Unit dropdown state transition tests in tests/unit/weather-dropdown-state.test.ts"
```

## Parallel Example: User Story 2

```bash
Task: "T020 [US2] Contract city weather report tests in tests/contract/weather-city-report.contract.test.tsx"
Task: "T021 [US2] Integration direct-entry/refresh tests in tests/integration/weather-city-route-entry.test.tsx"
Task: "T022 [US2] Unit city weather data tests in tests/unit/weather-city-data.test.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Complete Phase 1 and Phase 2.
2. Complete US1 (Phase 3) fully.
3. Validate US1 independent test criteria before expanding scope.

### Incremental Delivery

1. Deliver US1 dropdown navigation MVP.
2. Add US2 city-specific weather rendering.
3. Add US3 active-state fidelity.
4. Add US4 legacy/fallback regression guarantees.
5. Finish with Polish phase validation and docs updates.

### Suggested MVP Scope

- **MVP**: Phase 1 + Phase 2 + Phase 3 (US1 only).


