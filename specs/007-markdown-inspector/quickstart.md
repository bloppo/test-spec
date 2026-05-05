# Quickstart: Markdown Inspector Page

## Goal
Implement the Markdown Inspector page — a stateless side-by-side markdown editor and live preview — without changing existing route behavior.

## Prerequisites
- Node.js 20+
- npm 10+
- Repo root: `C:\Users\parba\TS\test-spec`

## Install new dependency

```bash
npm install marked
npm install --save-dev @types/marked
```

> **Note**: `marked` ships its own TypeScript types in recent versions. If `@types/marked` is not found in the registry, omit it; the package's bundled types will be used automatically.

## Test-first implementation order

### 1. Add fail-first contract tests

Create or update tests for:
- Header navigation exposes `Markdown` link and routes to `/markdown`
- Direct render at `/markdown` shows the Markdown Inspector page
- Input area is present and accepts text
- Preview pane updates with rendered HTML after debounce
- Invalid markdown triggers a visible info alert with red highlight on the preview pane

### 2. Add fail-first integration tests

Create or update tests for:
- Notes / About / Terms / Privacy / Weather → Markdown navigation flow
- Direct entry and browser refresh on `/markdown`
- Unknown nested route `/markdown/unknown` still redirects to `/`
- Existing route behavior (`/`, `/about`, `/tos`, `/privacy`, `/weather`) remains unchanged after Markdown is added

### 3. Add fail-first unit tests

Create or update tests for:
- `parseMarkdown('')` returns `{ html: '', hasErrors: false, errors: [] }`
- `parseMarkdown('# Hello')` returns rendered heading HTML without errors
- `parseMarkdown` with an unclosed code fence returns `hasErrors: true` and a `MarkdownParseError` entry
- `useMarkdownPreview` hook debounces updates by 300 ms (use fake timers in Vitest)

### 4. Implement production code

Recommended file additions/updates (in dependency order):

```text
# Extend shared navigation
src/features/navigation/routes.ts                          # add MARKDOWN: '/markdown'
src/features/navigation/components/AppHeaderNav.tsx        # add Markdown NavLink
src/features/navigation/router/AppRouter.tsx               # register /markdown route

# New markdown feature module
src/features/markdown/utils/parseMarkdown.ts               # marked.parse wrapper + pre-scan
src/features/markdown/hooks/useMarkdownPreview.ts          # useDebounce + parseMarkdown integration
src/features/markdown/components/MarkdownInputArea.tsx     # <textarea> with label
src/features/markdown/components/MarkdownPreviewPane.tsx   # HTML render + error alert + highlight
src/features/markdown/pages/MarkdownInspectorPage.tsx      # split layout page composition
```

### 5. Verify locally

From repo root:

```bash
npm test
npm run build
```

All tests must pass. Build must complete without TypeScript errors.

## Story-based acceptance check

- **US1**: Markdown link is available from every top-level page and becomes active on `/markdown`; existing links remain visible and usable.
- **US2**: `/markdown` shows a side-by-side layout with a textarea input on the left and a live preview on the right; preview updates within 300 ms; invalid markdown shows a red-highlighted preview area and a dismissible info alert without crashing; clearing input empties the preview without errors.
- **US3**: Existing routes still work; direct load and refresh on `/markdown` succeed with an empty input and ready preview; unknown routes still redirect to `/`.

## Rollback plan
- Remove `src/features/markdown/`
- Remove `Markdown` from `NAVIGATION_ROUTES` in `src/features/navigation/routes.ts`
- Remove the Markdown `NavLink` from `src/features/navigation/components/AppHeaderNav.tsx`
- Remove the `/markdown` route entry from `src/features/navigation/router/AppRouter.tsx`
- Uninstall `marked` (`npm uninstall marked`)
- Re-run tests to confirm the app returns to the prior route set

