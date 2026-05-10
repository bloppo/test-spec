# Quickstart: Weather City Dropdown Navigation

## Goal
Implement Weather header dropdown navigation with city routes (`/weather/phoenix`, `/weather/flagstaff`) and `/weather -> /weather/phoenix` redirect while preserving existing route fallback behavior.

## Prerequisites
- Node.js 20+
- npm 10+
- Repo root: `C:\Users\parba\TS\test-spec`

## Test-first implementation order

### 1. Add fail-first contract tests
Create or update tests for:
- Weather trigger renders as a button and opens disclosure list with Phoenix/Flagstaff links
- Trigger receives parent-active highlight on `/weather/*` routes
- City link active state follows current city route
- Dropdown closes only on city selection, Escape, or outside click
- Tab-out keeps dropdown open
- `/weather` redirects to `/weather/phoenix`
- `/weather/unknown` still resolves to `/` through existing fallback

### 2. Add fail-first integration tests
Create or update tests for:
- Navigation flow from non-weather pages to each city route via dropdown
- City-to-city switching (`/weather/phoenix` ↔ `/weather/flagstaff`)
- Direct URL entry and refresh behavior on both city routes
- Regression checks that Notes/About/ToS/Privacy/Markdown routes still work

### 3. Add fail-first unit tests
Create or update tests for:
- City snapshot resolution helper (known city vs unknown city)
- Weather view-model derivation for available, partial, unavailable city payloads
- Optional dropdown state utility behavior (outside-click and Escape semantics)

### 4. Implement production code
Recommended file updates:

```text
src/features/navigation/routes.ts
src/features/navigation/components/AppHeaderNav.tsx
src/features/navigation/router/AppRouter.tsx
src/features/weather/data/mockWeatherReport.ts
src/features/weather/pages/WeatherReportPage.tsx
src/App.css
```

### 5. Verify locally
From repo root:

```bash
npm test
npm run build
```

## Story-based acceptance check
- **US1**: Dropdown trigger opens city options and navigates to selected city route with keyboard and mouse.
- **US2**: Each city page shows city-attributed static/mock weather content and unavailable fallback behavior.
- **US3**: Active styles are correct for both city links and Weather parent trigger on all `/weather/*` routes.
- **US4**: Existing routes remain stable; `/weather` redirects to Phoenix; unknown weather sub-routes continue to `/` fallback.

## Validation commands

```bash
npm test
npm run build
```

## Rollback plan
- Restore single Weather `NavLink` in `AppHeaderNav`
- Remove city route constants and explicit city routes from router
- Remove `/weather` redirect behavior
- Revert city-keyed mock data changes back to single weather payload
- Re-run tests to confirm original weather route behavior is restored


