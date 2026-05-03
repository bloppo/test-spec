# Research: Date and Time Display

## Decision 1: Render date/time as a dedicated header component

- **Decision**: Use a focused `DateTimeDisplay` component placed in the existing `NotesWorkspace` header.
- **Rationale**: Keeps scope small, keeps feature reversible, and satisfies FR-005/IC-001 without route or layout rewrites.
- **Alternatives considered**:
  - Inline logic directly in `NotesWorkspace` — less reusable and harder to test in isolation.
  - Global app-level timer context — unnecessary complexity for one display.

## Decision 2: Use `setInterval` at 1000 ms with cleanup on unmount

- **Decision**: Start a `window.setInterval` timer that updates a `Date` state on a steady cadence and clear it in effect cleanup.
- **Rationale**: Meets FR-003 and FR-008 with predictable refresh behavior and safe lifecycle handling.
- **Alternatives considered**:
  - `requestAnimationFrame` — too frequent for minute-level display updates.
  - Re-render only on user interaction — violates automatic refresh requirements.

## Decision 3: Format values with `Intl.DateTimeFormat` local defaults

- **Decision**: Use locale-aware `Intl.DateTimeFormat` helpers for full-date output and short local time output (`timeStyle: 'short'`).
- **Rationale**: Meets FR-004 and edge-case expectations for 12/24-hour conventions and local time zone behavior.
- **Label note**: The user-facing time label text is `Time`; only label wording changes, not local system time sourcing or short-time formatting behavior.
- **Alternatives considered**:
  - Manual string formatting — fragile and locale-inaccurate.
  - Third-party date library — unnecessary dependency for native-capable formatting.

## Decision 4: Keep responsive readability via existing CSS system

- **Decision**: Style date/time cards with existing tokens, and use mobile media-query stacking to prevent clipping/overflow.
- **Rationale**: Meets FR-006 and FR-007 while preserving established visual language.
- **Alternatives considered**:
  - Separate mobile-only component — duplicate markup and maintenance cost.
  - Fixed-width desktop-only styles — fails narrow-screen readability goals.

## Decision 5: Verify behavior with fake-timer-driven tests

- **Decision**: Cover feature with unit (`dateTime.ts`), contract (`ui-date-time.contract`), and integration (`date-time-flow`) tests using fake timers/system time.
- **Rationale**: Satisfies constitution test-first gate and validates immediate render + continuous refresh behavior.
- **Alternatives considered**:
  - Manual-only QA — insufficient for repeatable regression checks.
  - E2E browser automation only — heavier than needed for this feature scope.

