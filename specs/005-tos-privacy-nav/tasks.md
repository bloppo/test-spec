# Tasks: Legal Pages & Navigation

**Input**: Design documents from `/specs/005-tos-privacy-nav/`
**Prerequisites**: plan.md ✓, spec.md ✓
**Feature**: Add Terms of Service and Privacy Policy pages with header navigation links

**Tests**: Contract and integration tests are REQUIRED for each user story and MUST be written before implementation tasks.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story. All tasks follow strict checklist format with task ID, parallelization marker, story label, and exact file paths.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and routing framework baseline

**Checkpoint Goal**: Project structure ready for route implementation

- [x] T001 Create legal pages feature directory structure at `src/features/legal/`
- [x] T002 Create navigation management directory at `src/features/navigation/`
- [x] T003 [P] Create test directories for contracts and integration tests at `tests/contract/` and `tests/integration/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core routing and header infrastructure that ALL user stories depend on

**⚠️ CRITICAL**: This phase MUST complete before any user story implementation can begin

**Checkpoint Goal**: Header component supports dynamic navigation links; routing framework handles `/tos` and `/privacy` routes

- [x] T004 Implement React Router setup for new legal routes in `src/App.tsx` (add route configuration for `/tos`, `/privacy` with route fallback to `/notes`)
- [x] T005 Create Header component type definitions in `src/features/navigation/types/nav.ts` (HeaderLink type with label, path, active state)
- [x] T006 [P] Create Header component with static navigation links in `src/features/navigation/components/AppHeaderNav.tsx` (Notes, About, ToS, Privacy labels; all inactive initially)
- [x] T007 [P] Create legal page component shells in `src/features/legal/components/TermsOfService.tsx` and `PrivacyPolicy.tsx` (placeholder content)
- [x] T008 [P] Create static content data files at `src/features/legal/content/tos.md` and `privacy.md` (sample legal text for testing)
- [x] T009 Setup error boundary or fallback route handler to redirect unknown routes to `/` root in `src/App.tsx`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Access Terms of Service Page (Priority: P1) 🎯 MVP

**Goal**: Users can access the Terms of Service page via header link or direct URL navigation and see the ToS content on page load and refresh.

**Independent Test**: Can be fully tested by navigating to `/tos` link from header and via direct URL access, confirming the ToS page loads and renders correctly.

### Tests for User Story 1 (REQUIRED) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T010 [P] [US1] Write contract test for Header Navigation to `/tos` in `tests/contract/header-nav-tos.contract.test.tsx` (verify header has `/tos` link; link click navigates to `/tos`)
- [x] T011 [P] [US1] Write contract test for ToS route rendering in `tests/contract/tos-route.contract.test.tsx` (verify `/tos` route renders ToS component with content)
- [x] T012 [P] [US1] Write contract test for direct load/refresh behavior in `tests/contract/direct-load-tos.contract.test.tsx` (verify direct URL and page refresh load ToS content)
- [x] T013 [P] [US1] Write integration test for ToS access flow in `tests/integration/tos-access-flow.test.tsx` (user navigates from home to ToS; content displays; refresh maintains page)

### Implementation for User Story 1

- [x] T014 [P] [US1] Load and parse ToS content from markdown in `src/features/legal/content/tos.md` (create parser utility at `src/features/legal/utils/contentLoader.ts`)
- [x] T015 [P] [US1] Implement TermsOfService component layout in `src/features/legal/components/TermsOfService.tsx` (render ToS content, title, styling)
- [x] T016 [US1] Add TermsOfService route to React Router in `src/App.tsx` (map `/tos` to TermsOfService component)
- [x] T017 [US1] Add active state logic to Header component in `src/features/navigation/components/AppHeaderNav.tsx` (highlight "Terms of Service" link when on `/tos`)
- [x] T018 [US1] Add `/tos` link to Header navigation in `src/features/navigation/components/AppHeaderNav.tsx` (label: "Terms of Service", path: "/tos")

**Checkpoint**: User Story 1 is fully functional and independently testable - can deploy ToS page with header link

---

## Phase 4: User Story 2 - Access Privacy Policy Page (Priority: P1)

**Goal**: Users can access the Privacy Policy page via header link or direct URL navigation and see the Privacy content on page load and refresh.

**Independent Test**: Can be fully tested by navigating to `/privacy` link from header and via direct URL access, confirming the Privacy Policy page loads and renders correctly.

### Tests for User Story 2 (REQUIRED) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T019 [P] [US2] Write contract test for Header Navigation to `/privacy` in `tests/contract/header-nav-privacy.contract.test.tsx` (verify header has `/privacy` link; link click navigates to `/privacy`)
- [x] T020 [P] [US2] Write contract test for Privacy route rendering in `tests/contract/privacy-route.contract.test.tsx` (verify `/privacy` route renders Privacy component with content)
- [x] T021 [P] [US2] Write contract test for direct load/refresh behavior in `tests/contract/direct-load-privacy.contract.test.tsx` (verify direct URL and page refresh load Privacy content)
- [x] T022 [P] [US2] Write integration test for Privacy access flow in `tests/integration/privacy-access-flow.test.tsx` (user navigates from any page to Privacy; content displays; refresh maintains page)

### Implementation for User Story 2

- [x] T023 [P] [US2] Load and parse Privacy content from markdown in `src/features/legal/content/privacy.md` (reuse contentLoader utility from US1)
- [x] T024 [P] [US2] Implement PrivacyPolicy component layout in `src/features/legal/components/PrivacyPolicy.tsx` (render Privacy content, title, styling)
- [x] T025 [US2] Add PrivacyPolicy route to React Router in `src/App.tsx` (map `/privacy` to PrivacyPolicy component)
- [x] T026 [US2] Add active state logic for Privacy link in `src/features/navigation/components/AppHeaderNav.tsx` (highlight "Privacy Policy" link when on `/privacy`)
- [x] T027 [US2] Add `/privacy` link to Header navigation in `src/features/navigation/components/AppHeaderNav.tsx` (label: "Privacy Policy", path: "/privacy")

**Checkpoint**: User Stories 1 AND 2 are both fully functional - both legal pages accessible via header and direct URL

---

## Phase 5: User Story 3 - Navigate Between Legal Pages and Existing Sections (Priority: P2)

**Goal**: Users can move seamlessly between all sections (Notes, About, ToS, Privacy) using header navigation. All links work consistently and existing functionality remains intact.

**Independent Test**: Can be fully tested by clicking all navigation links in sequence (Notes → Privacy → About → ToS → Notes) and verifying each page loads correctly and header updates appropriately.

### Tests for User Story 3 (REQUIRED) ⚠️

- [x] T028 [P] [US3] Write integration test for cross-page navigation in `tests/integration/cross-page-nav.test.tsx` (navigate: Notes → Privacy → About → ToS → Notes; verify each loads correctly; verify header active state updates)
- [x] T029 [P] [US3] Write integration test for header consistency in `tests/integration/header-consistency.test.tsx` (verify header layout/styling consistent across all four pages; all four links visible on each page)
- [x] T030 [US3] Write integration test for Notes functionality preservation in `tests/integration/notes-functionality-preserved.test.tsx` (navigate to Notes from ToS; verify notes features work unchanged)

### Implementation for User Story 3

- [x] T031 [US3] Refactor Header component to fetch active route state in `src/features/navigation/components/AppHeaderNav.tsx` (use React Router useLocation hook to track current page; update active states dynamically)
- [x] T032 [US3] Add CSS styling for header link active states in `src/features/navigation/components/Header.css` (visual indicator for current page)
- [x] T033 [US3] Test and verify existing navigation (Notes, About) still works unchanged after header refactor

**Checkpoint**: All four pages accessible via header; navigation is consistent; existing functionality preserved

---

## Phase 6: User Story 4 - Route Behavior and Unknown Routes (Priority: P2)

**Goal**: System handles invalid/unknown routes gracefully by redirecting to Notes home page. New routes do not interfere with existing redirect behavior.

**Independent Test**: Can be fully tested by attempting navigation to non-existent routes (e.g., `/invalid`, `/unknown`) and verifying redirect to `/notes` (or `/` if it redirects) works as before.

### Tests for User Story 4 (REQUIRED) ⚠️

- [x] T034 [P] [US4] Write contract test for unknown route handling in `tests/contract/unknown-route-redirect.contract.test.tsx` (navigate to `/invalid`, `/random`, `/nonexistent`; verify redirect to `/notes`)
- [x] T035 [P] [US4] Write integration test for route fallback behavior in `tests/integration/route-fallback.test.tsx` (attempt invalid routes; verify Notes page loads; verify navigation links still functional)
- [x] T036 [US4] Write edge case test for root path redirect in `tests/integration/root-path-behavior.test.tsx` (verify `/` still redirects to `/notes` or shows Notes page)

### Implementation for User Story 4

- [x] T037 [US4] Verify route fallback handler in `src/App.tsx` properly catches unknown routes and redirects to `/notes` (review/enhance React Router configuration from Phase 2)
- [x] T038 [US4] Test edge cases: visit `/invalid`, then click Notes link; verify Notes loads. Visit `/tos`, enter invalid URL, verify redirect to `/notes`. Verify existing redirect behavior unchanged.
- [x] T039 [US4] Add error logging for unknown route attempts in `src/features/navigation/utils/routeLogger.ts` (log invalid routes for debugging; no user-facing changes)

**Checkpoint**: All edge cases handled; routing system robust; no regressions in existing behavior

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements, documentation, and validation across all user stories

**Checkpoint Goal**: Feature complete, tested, documented, and ready for production

- [x] T040 [P] Run all contract tests to verify nav link functionality across pages in `tests/contract/` (ensure T010-T036 all pass)
- [x] T041 [P] Run all integration tests to verify end-to-end flows across pages in `tests/integration/` (ensure T013, T022, T028-T030, T035-T036 all pass)
- [x] T042 [P] Add unit tests for content loader and utility functions in `tests/unit/content-loader.test.ts` (test markdown parsing, error handling)
- [x] T043 [P] Update existing unit tests to verify no regressions in Notes or About functionality
- [ ] T044 Verify header CSS/layout responsive on desktop, tablet, mobile in `src/features/navigation/components/Header.css` (no layout shifts; all four links visible on narrow widths)
- [x] T045 Create documentation for adding future legal pages in `specs/005-tos-privacy-nav/IMPLEMENTATION_NOTES.md` (how-to guide for extending pattern to new pages)
- [x] T046 Update feature README at `specs/005-tos-privacy-nav/README.md` (summary of implementation, routing structure, component hierarchy)
- [ ] T047 Verify rollback safety: test git revert of feature branch; ensure all routes and components cleanly removed
- [x] T048 Run final validation: open app → click Notes → click ToS → click Privacy → click About → refresh on Privacy → verify all steps work

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion ✓ → BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion ✓ - Can run in parallel with US2 after Foundational
- **User Story 2 (Phase 4)**: Depends on Foundational completion ✓ - Can run in parallel with US1 after Foundational
- **User Story 3 (Phase 5)**: Depends on US1 + US2 completion - Tests navigation between all pages
- **User Story 4 (Phase 6)**: Depends on US1 + US2 completion - Tests edge cases with all routes active
- **Polish (Phase 7)**: Depends on US1, US2, US3, US4 completion

### User Story Dependencies

- **US1 (P1)**: Can start immediately after Foundational (Phase 2) - No dependencies on other stories ✓
- **US2 (P1)**: Can start immediately after Foundational (Phase 2) - Independent of US1; can run in parallel ✓
- **US3 (P2)**: Requires US1 + US2 complete - Tests cross-story navigation
- **US4 (P2)**: Requires US1 + US2 complete - Tests with all routes active

### Within Each User Story

1. Write contract and integration tests FIRST (mark with [REQUIRED] and ensure they FAIL before implementation)
2. Implement components/functionality to make tests PASS
3. Complete story independently
4. Verify story works in isolation before moving to next

### Parallel Opportunities

**After Foundational Phase completes**, these can run in parallel:

```
Developer A          Developer B          Developer C
US1: ToS Page  →  US2: Privacy Page  →  Both complete → US3+US4: Navigation & Edge Cases
```

**Within US1 testing (T010-T013)**:
- T010, T011, T012 can run in parallel (different test files)

**Within US1 implementation (T014-T018)**:
- T014, T015 can run in parallel (different component files)
- T016, T017, T018 depend on earlier tasks but can overlap

**Within US2 testing (T019-T022)**:
- T019, T020, T021 can run in parallel

**Within US2 implementation (T023-T027)**:
- T023, T024 can run in parallel (reuse of existing utilities)

**Within Polish (T040-T043)**:
- T040, T041, T042, T043 can run in parallel (isolated test scopes)

---

## Parallel Example: User Story 1 (ToS Implementation)

```
Start Time 0:00
├── T010: Header Nav Contract Test (write & fail)
├── T011: ToS Route Contract Test (write & fail)
├── T012: Direct Load Contract Test (write & fail)
└── T013: ToS Access Flow Integration Test (write & fail)

Start Time 0:30 (after tests written & failing)
├── T014: Load ToS content parser
├── T015: Implement ToS component
└── (T016 starts as soon as T015 completes)
    └── T016: Add ToS route
        └── T017: Update Header active state
            └── T018: Add /tos link to header

End Time 2:00 (all tests passing)
```

---

## Parallel Example: US1 & US2 Parallel Execution

```
Team Setup: Developer A handles US1, Developer B handles US2
Both start after Foundational (Phase 2) completes

Developer A (US1)              Developer B (US2)
0:00 T010-T013 write tests    0:00 T019-T022 write tests (parallel)
0:30 T014-T018 implement      0:30 T023-T027 implement (parallel)
1:30 US1 complete/passing     1:30 US2 complete/passing
      ↓                              ↓
2:00 Both meet: Start US3+US4 together
     T028-T039 (cross-story integration tests & edge cases)
2:30 Feature complete ✓
```

---

## Implementation Strategy

### MVP First (Deploy ToS + Privacy with Header Navigation)

**Deliverable**: Users can access ToS and Privacy pages via header; existing functionality preserved

```
Week 1:
  - Setup + Foundational (Phase 1-2): 1 day
  - US1 Complete (Phase 3): 2-3 days (ToS page functional)
  - US2 Complete (Phase 4): 2-3 days (Privacy page functional)
  - Polish (Phase 7): 1 day
  ✓ MVP Ready: Both legal pages accessible, header navigation works, no regressions
```

### Incremental Delivery

```
Release 1 (MVP): Phases 1-4 + selected Polish (T040-T043)
  - Both legal pages accessible
  - Header links work
  - Existing functionality intact
  - Ready for user testing

Release 2 (v1.1): Phase 5 (Enhanced Navigation)
  - Cross-page navigation fully verified
  - Header consistency validated
  - User experience optimized

Release 3 (v1.2): Phase 6 (Robustness)
  - Edge case handling complete
  - Unknown route behavior verified
  - System reliability confirmed

Release 4 (v1.3+): Phase 7 (Documentation & Polish)
  - Feature documentation complete
  - Team knowledge transfer
  - Future extension patterns documented
```

### Parallel Team Strategy (With 2-3 Developers)

```
Weeks 1-2:
  Sprint 1: Team A, B, C together
    - Setup (T001-T003)
    - Foundational (T004-T009)
    ✓ Foundation ready → Stories can diverge

Week 1.5 onwards:
  Sprint 2: Team diverges
    - Team A (Developer 1): US1 ToS (T010-T018) → Delivers by Day 5
    - Team B (Developer 2): US2 Privacy (T019-T027) → Delivers by Day 5
    - Team C: Code review, integration validation

Weeks 2-3:
  Sprint 3: Teams converge
    - All together: US3+US4 (T028-T039)
    - Cross-story integration testing
    - Polish & validation (T040-T048)
    ✓ Feature complete & shipped
```

---

## Success Criteria Verification

Each task group maps to acceptance scenarios from spec.md:

| Phase | Task Group | Acceptance Scenarios | Success Criteria |
|-------|-----------|---------------------|-----------------|
| US1   | T010-T018 | Spec 1.1-1.3 | SC-001, SC-002, SC-003, SC-004, SC-005 |
| US2   | T019-T027 | Spec 2.1-2.3 | SC-001, SC-002, SC-003, SC-004, SC-005 |
| US3   | T028-T033 | Spec 3.1-3.3 | SC-001, SC-002, SC-005, SC-007 |
| US4   | T034-T039 | Spec 4.1-4.3 | SC-006, SC-007 |
| Polish| T040-T048 | All edge cases | SC-001-008 |

---

## Task Checklist Format

**All tasks follow strict format**: `- [ ] [TaskID] [P?] [Story?] Description with file path`

**Examples in this plan**:
- ✅ `- [ ] T001 Create legal pages feature directory structure at src/features/legal/` (Setup, no parallelization needed)
- ✅ `- [ ] T006 [P] Create Header component with static navigation links in src/features/navigation/components/AppHeaderNav.tsx` (Setup, parallelizable)
- ✅ `- [ ] T010 [P] [US1] Write contract test for Header Navigation to /tos in tests/contract/header-nav-tos.contract.test.tsx` (US1 test, parallelizable)
- ✅ `- [ ] T016 [US1] Add TermsOfService route to React Router in src/App.tsx` (US1 implementation, depends on earlier tasks)

---

## Notes & Constraints

- **[P] marker**: Task uses different files and has no blocking dependencies - safe to run in parallel
- **[US] label**: Task belongs to specific user story for traceability (required for all story phase tasks)
- **File paths**: All relative to repository root (`src/`, `tests/`, etc.)
- **Test-first**: All contract and integration tests written and FAILING before implementation begins
- **Reversibility**: Feature can be removed via single git revert with no migrations or state changes
- **MVP scope**: Complete Phases 1-4 + partial Phase 7 (T040-T043) for minimum deployable product
- **Avoid**: Vague descriptions, same file conflicts, cross-story hard dependencies that break independence
- **Commit strategy**: After each task or logical group; use test-driven verification before each commit
- **Validation**: Stop at each checkpoint to verify story works independently before continuing








