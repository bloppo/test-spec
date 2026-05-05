# Quickstart: Weather Report Page

## Goal
Implement the static/mock-data Weather Report page without changing existing route behavior.

## Prerequisites
- Node.js 20+
- npm 10+
- Repo root: `C:\Users\parba\TS\test-spec`

## Test-first implementation order

### 1. Add fail-first contract tests
Create or update tests for:
- Header navigation exposes `Weather` and links to `/weather`
- Direct render at `/weather`
- Weather display shows labeled fields from bundled mock data
- Partial/unavailable display behavior

### 2. Add fail-first integration tests
Create or update tests for:
- Notes/About/Terms/Privacy → Weather navigation flow
- Direct entry and refresh on `/weather`
- Unknown weather sub-route still redirects to `/`
- Existing route behavior remains unchanged after Weather is added

### 3. Implement production code
Recommended file additions/updates:
- `src/features/navigation/routes.ts`
- `src/features/navigation/components/AppHeaderNav.tsx`
- `src/features/navigation/router/AppRouter.tsx`
- `src/features/weather/data/mockWeatherReport.ts`
- `src/features/weather/model/weatherReport.ts`
- `src/features/weather/components/WeatherReportPanel.tsx`
- `src/features/weather/pages/WeatherReportPage.tsx`

### 4. Verify locally
From repo root:

```bash
npm test
npm run build
```

## Story-based acceptance check
- **US1**: Weather link is available from every top-level page and becomes active on `/weather`.
- **US2**: `/weather` shows location, condition, temperature, and last-updated labels from bundled mock data; partial/unavailable states remain readable.
- **US3**: Existing routes still work, direct load/refresh on `/weather` succeeds, and unknown routes still redirect to `/`.

## Rollback plan
- Remove `src/features/weather/`
- Remove `Weather` from navigation route constants and header links
- Remove the `/weather` route entry from `AppRouter`
- Re-run tests to confirm the app returns to the prior route set

