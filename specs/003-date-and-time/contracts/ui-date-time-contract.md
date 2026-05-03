# UI Contract: Date and Time Display

## Scope

This contract defines the main-screen date/time display behavior for the notes app header.

## 1. Initial Main-Screen Visibility

**Traceability**: US1, FR-001, FR-002, FR-005, IC-001, SC-001

**Input**
- App startup on existing main screen.

**Success behavior**
- The date display uses the user-facing label text `Date`.
- The time display uses the user-facing label text `Time`.
- A visible date value is rendered immediately.
- A visible time value is rendered immediately.
- Display appears in the current main-screen header and requires no navigation.

**Failure behavior**
- App must not hide core notes actions if date/time rendering fails.

## 2. Automatic Refresh Behavior

**Traceability**: US2, FR-003, FR-008, IC-002, SC-002

**Input**
- Main screen remains open for multiple seconds.

**Success behavior**
- Time display refreshes automatically and visibly changes when a new local minute begins.
- Date display refreshes automatically when local date boundary is crossed (e.g., midnight).
- Timer resources are released when the display unmounts.

## 3. Local Time Compatibility

**Traceability**: FR-004, IC-003, SC-003

**Contract rules**
- Date and time values derive from device local clock/time-zone context.
- Time formatting is locale-aware and MUST use short local time style (equivalent to `Intl.DateTimeFormat` with `timeStyle: 'short'`), including support for local 12-hour or 24-hour conventions.
- Changes in system clock/time zone while open are reflected on subsequent refresh ticks.

## 4. Readability and Layout Compatibility

**Traceability**: US3, FR-006, FR-007, IC-004, SC-004, SC-005

**Contract rules**
- Display remains readable on desktop and mobile widths.
- Display does not introduce horizontal scrolling at supported narrow widths.
- Styling remains visually consistent with existing header typography, spacing, and card/border tokens.
- Display must not obscure notes list, editor, or primary action controls.

## Compatibility Notes

- Future changes to placement, refresh cadence, or formatting must update this contract before implementation.
- Any user-visible breaking change must preserve IC-001 to IC-004 expectations or include explicit migration guidance.

