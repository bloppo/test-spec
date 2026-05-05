# Research: Weather Report Page

## Decision 1: Keep weather data bundled as a typed static module
- **Decision**: Store the mock current-weather payload in `src/features/weather/data/mockWeatherReport.ts` and import it directly into the weather page flow.
- **Rationale**: The spec explicitly limits this increment to static/mock data and forbids live API or background refresh behavior. A bundled module keeps the route deterministic in local, test, and refresh scenarios.
- **Alternatives considered**:
  - Fetch from a live weather API — rejected because it violates FR-011.
  - Load from `localStorage` — rejected because weather is read-only reference data, not user-authored state.
  - Inline values inside the component — rejected because a dedicated data module is easier to test and replace later.

## Decision 2: Extend the existing navigation and router modules instead of adding a new routing layer
- **Decision**: Add `/weather` to `NAVIGATION_ROUTES`, extend `AppHeaderNav`, and register the weather page in `AppRouter` under the existing `AppShell`.
- **Rationale**: Current routes already centralize link paths, active-state behavior, and fallback redirect handling. Reusing that path preserves compatibility for US1 and US3 with minimal change.
- **Alternatives considered**:
  - Create a separate weather-only router — rejected because it adds unnecessary indirection.
  - Hard-code the route only in JSX — rejected because it breaks the current shared-route constant pattern.

## Decision 3: Normalize display into three availability states
- **Decision**: Derive `available`, `partial`, and `unavailable` states from the bundled payload before rendering.
- **Rationale**: The spec requires graceful behavior for missing data and incomplete data. A small view-model or normalization helper provides one place to decide which labels and fallback copy appear.
- **Alternatives considered**:
  - Assume all mock fields are always present — rejected because it fails edge cases.
  - Render raw optional fields directly in JSX — rejected because fallback behavior becomes harder to reason about and test.

## Decision 4: Use contract-first and integration-first testing aligned to existing patterns
- **Decision**: Add fail-first contract tests for the Weather link, `/weather` route rendering, and weather display labels; then add integration coverage for cross-page navigation, direct entry, refresh, and fallback regression.
- **Rationale**: The repo already separates `tests/contract`, `tests/integration`, and `tests/unit`. This matches the constitution requirement for test-first changes and preserves the current testing style.
- **Alternatives considered**:
  - Integration-only coverage — rejected because route and display contracts would be less explicit.
  - Snapshot-only coverage — rejected because behavior and accessibility labels matter more than markup snapshots.

## Decision 5: Keep the implementation small and reversible
- **Decision**: Isolate new production code under `src/features/weather/` and limit shared-file edits to navigation route constants, header links, and router registration.
- **Rationale**: The feature is a single new destination with static content. Isolation reduces regression risk and makes rollback a file-level revert.
- **Alternatives considered**:
  - Fold weather UI into existing notes components — rejected because it mixes unrelated concerns.
  - Introduce a generalized content CMS layer — rejected because it is out of scope for a mock-data page.

