# Feature 005: ToS and Privacy Navigation

## Summary

Implemented legal-page navigation for:
- Notes (`/`)
- About (`/about`)
- Terms of Service (`/tos`)
- Privacy Policy (`/privacy`)

Unknown routes redirect to Notes (`/`).

## Routing Structure

- `src/features/navigation/routes.ts` stores route constants.
- `src/features/navigation/router/AppRouter.tsx` maps route → page component.
- `src/features/navigation/components/AppShell.tsx` renders persistent header + page outlet.

## Component Hierarchy

- `App`
  - `AppRouter`
    - `AppShell`
      - `AppHeaderNav`
      - route page component:
        - `NotesPage`
        - `TermsOfService`
        - `PrivacyPolicy`
        - About placeholder

## Testing Coverage Added

- Contract: unknown route redirect
- Integration: cross-page nav, header consistency, notes-preservation, route fallback, root-path behavior
- Unit: legal content loader + Notes/About regression checks

