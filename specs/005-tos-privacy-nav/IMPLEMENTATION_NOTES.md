# Implementation Notes: Legal Pages Pattern

## Overview

This feature adds two static legal pages:
- `/tos` → Terms of Service
- `/privacy` → Privacy Policy

Both pages are rendered through shared navigation and route infrastructure.

## How to Add Another Legal Page

1. Add markdown content in `src/features/legal/content/`.
2. Extend loader types in `src/features/legal/utils/contentLoader.ts`.
3. Create a component in `src/features/legal/components/` that loads and renders content.
4. Add a route constant in `src/features/navigation/routes.ts`.
5. Register the route in `src/features/navigation/router/AppRouter.tsx`.
6. Add a header link in `src/features/navigation/components/AppHeaderNav.tsx`.
7. Ensure page container uses `.legal-page` styles from `src/App.css`.
8. Add contract and integration tests for navigation, direct load, and unknown-route behavior.

## Unknown Route Handling

Unknown paths are redirected to the Notes home route (`/`) in `AppRouter`.
Route attempts are logged via `src/features/navigation/utils/routeLogger.ts`.

## Dependency Notes

**React Router upgrade (v6 → v7)**: During the 005 implementation, `react-router-dom` was upgraded from v6 to v7 (`react-router-dom@^7.14.2`). The routing API is broadly compatible, but the v7 package exports and future-flag conventions differ. If you see import or API errors referencing `react-router-dom`, confirm you are on v7+ via `npm list react-router-dom`.
