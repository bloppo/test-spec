# Traceability Matrix: Date and Time Display

| Story / Requirement | Code Paths | Tests |
|---|---|---|
| US1 | `src/features/notes/components/DateTimeDisplay.tsx`, `src/features/notes/components/NotesWorkspace.tsx`, `src/features/notes/utils/dateTime.ts` | `tests/unit/date-time.test.ts`, `tests/contract/ui-date-time.contract.test.tsx` |
| US2 | `src/features/notes/components/DateTimeDisplay.tsx`, `tests/helpers/dateTimeHarness.ts` | `tests/contract/ui-date-time.contract.test.tsx`, `tests/integration/date-time-flow.test.tsx` |
| US3 | `src/App.css`, `src/features/notes/components/NotesWorkspace.tsx`, `src/features/notes/components/DateTimeDisplay.tsx` | `tests/contract/ui-date-time.contract.test.tsx`, `tests/integration/date-time-flow.test.tsx` |

## Requirement Coverage

| ID | Covered By |
|---|---|
| FR-001 | `DateTimeDisplay` renders current local date with label `Date`; `ui-date-time.contract` |
| FR-002 | `DateTimeDisplay` renders current local time with label `Time` using locale short-time style (`Intl` `timeStyle: 'short'`); `ui-date-time.contract` |
| FR-003 | interval-driven updates in `DateTimeDisplay` with minute-boundary assertions in `date-time-flow` |
| FR-004 | `formatLocalDate` and `formatLocalTime` use local `Intl` defaults; `date-time.test`, `ui-date-time.contract` |
| FR-005 | `NotesWorkspace` places the display on the existing main-screen header (`header-date-time-region`) |
| FR-006 | `App.css` responsive header/date-time styles; `ui-date-time.contract`, `date-time-flow` |
| FR-007 | `App.css` uses existing card, border, spacing, and type scale tokens for consistent styling |
| FR-008 | interval-driven rerender in `DateTimeDisplay`; `date-time-flow` |
| IC-001 | `NotesWorkspace` + `ui-date-time.contract.test.tsx` immediate main-screen assertions |
| IC-002 | `DateTimeDisplay` interval behavior + contract/integration fake timer assertions |
| IC-003 | `dateTime.ts` formatting helpers + `date-time.test.ts` |
| IC-004 | `specs/003-date-and-time/spec.md`, `src/App.css`, `DateTimeDisplay.tsx` |
| SC-001 | `ui-date-time.contract.test.tsx` |
| SC-002 | `date-time-flow.test.tsx` |
| SC-003 | `date-time.test.ts`, `ui-date-time.contract.test.tsx` |
| SC-004 | `App.css` responsive rules, `ui-date-time.contract.test.tsx` |
| SC-005 | `App.css` header/date card styling aligned with existing tokens |

## Validation Summary

- `npm test` ✅ 15 files / 31 tests passed.
- `npm run build` ✅ production build completed.

