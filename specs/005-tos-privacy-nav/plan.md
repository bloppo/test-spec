# Implementation Plan: Legal Pages & Navigation

**Branch**: `005-tos-privacy-nav` | **Date**: 2026-05-03 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/005-tos-privacy-nav/spec.md`

## Summary

Add Terms of Service (`/tos`) and Privacy Policy (`/privacy`) static pages with navigation links in the header. Users can access these legal pages via header links or direct URL navigation. All navigation links (Notes, About, ToS, Privacy) work cohesively with no interference to existing app functionality. Unknown routes continue to redirect to Notes home page.

## Technical Context

**Language/Version**: TypeScript 5.6, React 18, Node 22 LTS  
**Primary Dependencies**: React 18, ReactDOM 18; React Router 6 (client-side routing); Vite 8; Vitest 4; React Testing Library  
**Storage**: N/A (static content only; no database changes)  
**Testing**: Vitest + React Testing Library (unit, contract, integration) with navigation simulation  
**Target Platform**: Evergreen desktop/mobile browsers (Chrome, Firefox, Safari, Edge)  
**Project Type**: Single-page web app (frontend-only)  
**Performance Goals**: Page navigation completes within 1 second; direct URL loads within 2 seconds; page refresh maintains correct content  
**Constraints**: Preserve existing `/notes` and `/about` routes; maintain root `/` redirect to Notes; use client-side routing; no breaking changes to existing navigation API  
**Scale/Scope**: Four navigable pages (Notes, About, ToS, Privacy) with header link management

## Constitution Check

*GATE: Must pass before Phase 2 task generation.*

### Initial Gate — 2026-05-03

**I. Spec-First Delivery** — **PASS**  
`specs/005-tos-privacy-nav/spec.md` is approved and defines four prioritized stories (US1-US4, two P1 + two P2) with FR-001 to FR-013 and SC-001 to SC-008.

**II. Contracted Interfaces** — **PASS**  
Three interface contracts defined in spec (Section "Interface and Compatibility Requirements"):
- **IC-001**: Header Navigation Contract (input: link click → output: page navigation; error: invalid routes redirect)
- **IC-002**: Route Handler Contract (input: `/tos`, `/privacy`, `/notes`, `/about`, invalid → output: correct component renders)
- **IC-003**: Direct Load/Refresh Contract (input: direct URL or refresh → output: correct content loads; error: user-friendly message)

**III. Test-First Changes** — **PASS**  
Task planning will preserve fail-first ordering per story: contract tests for nav links/route rendering, integration tests for browser refresh and multi-tab behavior. Tests cover acceptance scenarios from US1-US4.

**IV. End-to-End Traceability** — **PASS**  
Requirement IDs (FR-001 to FR-013, SC-001 to SC-008) map to user stories and acceptance scenarios. Tasks will link to contracts and test expectations.

**V. Keep It Small and Reversible** — **PASS**  
Scope is isolated: add two new route components (ToS, Privacy), add two header links, add route mapping. Rollback is git revert with no state or schema changes. Existing routes remain untouched.

## Project Structure

### Documentation (this feature)

```text
specs/005-tos-privacy-nav/
├── spec.md
├── plan.md
├── tasks.md                  # Phase 2 output (/speckit.tasks command)
└── checklists/
    └── requirements.md
```

### Source Code (repository root)

```text
src/
├── App.tsx
├── App.css
└── features/
    ├── notes/
    │   ├── components/
    │   │   └── NotesWorkspace.tsx
    │   └── utils/
    │       └── dateTime.ts
    ├── legal/                # NEW: Legal pages feature
    │   ├── components/
    │   │   ├── TermsOfService.tsx
    │   │   └── PrivacyPolicy.tsx
    │   └── content/
    │       ├── tos.md        # Static ToS content (markdown)
    │       └── privacy.md    # Static Privacy content (markdown)
    └── navigation/           # NEW: Header navigation management
        ├── components/
        │   └── Header.tsx
        └── types/
            └── nav.ts

tests/
├── unit/
│   ├── legal-pages.test.ts
│   └── nav-routing.test.ts
├── contract/
│   └── header-nav.contract.test.tsx
│   └── route-handler.contract.test.tsx
│   └── direct-load-refresh.contract.test.tsx
└── integration/
    └── legal-pages-flow.test.tsx
```

**Structure Decision**: Extend single-project SPA with new feature modules for legal pages and navigation. Keep navigation logic centralized for consistency with existing header. Existing notes feature and routing untouched.

## Phase 2 Task Planning Preview

1. **Setup**: Project structure and routing framework integration
2. **Foundational**: Header component enhancement with navigation link management
3. **US1 (P1)**: `/tos` route and Terms of Service page (contract tests → implementation)
4. **US2 (P1)**: `/privacy` route and Privacy Policy page (contract tests → implementation)
5. **US3 (P2)**: Navigation between all pages (integration tests)
6. **US4 (P2)**: Route behavior and unknown route handling (edge case tests)
7. **Polish**: Cross-page consistency and header layout optimization

## Complexity Tracking

No constitution violations. No complexity justification required.


