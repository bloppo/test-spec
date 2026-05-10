# Research: Weather City Dropdown Navigation

## Decision 1: Use disclosure navigation pattern (`button` + list of `NavLink`s)

- **Decision**: Implement Weather as a click/keyboard-triggered disclosure control in `AppHeaderNav`: a `button` toggles a `<ul>` containing `Phoenix` and `Flagstaff` `NavLink` entries.
- **Rationale**: This directly matches clarified requirements (FR-010, FR-014, FR-015, FR-017): no hover trigger, no focus trap, keyboard compatibility, and consistent header presence across all viewport widths.
- **Alternatives considered**:
  - Hover-triggered menu: rejected because clarification explicitly disallows hover behavior.
  - Focus-trapped menu/dialog: rejected because Tab must move naturally and Tab-out must not auto-close.
  - Replace with a mobile-specific hamburger variant: rejected because one disclosure pattern is required for all breakpoints.

## Decision 2: Parent-active Weather trigger should derive from route prefix match

- **Decision**: Apply `app-header-nav__link--active` (or equivalent parent-active modifier) to the Weather trigger when `location.pathname` matches `/weather/` city routes.
- **Rationale**: Clarified behavior requires Weather to appear active for any `/weather/*` route, independent of which city item is active.
- **Alternatives considered**:
  - Active only when dropdown open: rejected; active state must reflect route, not menu state.
  - Active only for exact `/weather`: rejected because `/weather` becomes a redirect, not the canonical destination.

## Decision 3: Keep route topology explicit with two city routes and one legacy redirect

- **Decision**: Define canonical routes `/weather/phoenix` and `/weather/flagstaff`, plus a deterministic redirect `/weather -> /weather/phoenix`. Keep global unknown-route fallback behavior intact so unknown weather sub-routes still resolve to `/`.
- **Rationale**: This satisfies FR-003/004/011/012 and protects direct-entry/refresh behavior while keeping routing minimal.
- **Alternatives considered**:
  - Dynamic param route `/weather/:city` with runtime validation: rejected for this scope because only two cities are allowed and explicit routes are simpler and clearer.
  - Keep `/weather` as a standalone page plus nested city pages: rejected because spec defines `/weather` as legacy redirect destination only.

## Decision 4: Extend existing weather model with city-keyed snapshots, preserve panel contract

- **Decision**: Store weather snapshots keyed by city (Phoenix, Flagstaff), pass city-specific snapshot to the existing `createWeatherReportViewModel`, and continue rendering through `WeatherReportPanel`.
- **Rationale**: The existing view-model and panel already support available/partial/unavailable behavior. Reusing this path preserves compatibility and limits risk.
- **Alternatives considered**:
  - Separate page/components per city: rejected because duplicate UI logic would increase maintenance cost.
  - Replace current model with a new schema: rejected because spec requires preserving existing weather display contract shape.

## Decision 5: Explicit close semantics: close on selection, Escape, or outside click only

- **Decision**: Keep dropdown open when focus tabs out; close only on city selection, Escape, or outside click.
- **Rationale**: This is a clarified requirement and must be deterministic for keyboard and pointer users.
- **Alternatives considered**:
  - Auto-close on blur/Tab-out: rejected because clarification explicitly forbids Tab-out auto-close.
  - Keep open on Escape: rejected because Escape must dismiss and return focus to trigger.

## Decision 6: Test-first coverage organized by contract/integration/unit suites

- **Decision**: Add fail-first tests for dropdown semantics and routes (contract), cross-route flows and regressions (integration), and city data lookup/availability derivation (unit).
- **Rationale**: Matches constitution test-first gate and existing repository testing structure.
- **Alternatives considered**:
  - Integration-only checks: rejected because route and UI interaction contracts become less explicit.
  - Snapshot-only UI testing: rejected because behavior and keyboard interactions are the primary risk surface.

