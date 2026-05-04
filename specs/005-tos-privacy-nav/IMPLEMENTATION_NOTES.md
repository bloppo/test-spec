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

