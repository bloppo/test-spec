# Research: Markdown Inspector Page

## Decision 1: Use `marked` as the markdown rendering library

- **Decision**: Render markdown using the `marked` library (`marked` npm package, latest stable) configured with the built-in GFM extension. Call `marked.parse()` inside `parseMarkdown.ts` and inject the resulting HTML string into the preview pane via `dangerouslySetInnerHTML`.
- **Rationale**: `marked` is a production-grade CommonMark and GFM renderer that ships native support for tables, strikethrough, task lists, and autolinks — exactly the syntax required by FR-010. It is small (< 20 kB minified), actively maintained, and has no peer-dependency conflicts with the repo's current React 18 + Vite 8 stack. The `marked.use({ gfm: true })` option is a single-line configuration change.
- **Alternatives considered**:
  - `remark` + `remark-html` — rejected because the async plugin chain adds complexity (multi-step AST transformation) that is unnecessary for this stateless, client-only inspection use case.
  - `markdown-it` — viable and CommonMark-compliant, but `marked` has wider adoption in React SPA contexts and a simpler synchronous API that avoids async state management in the debounce hook.
  - `react-markdown` — wraps remark and renders via React reconciler instead of `innerHTML`; rejected because it introduces additional abstraction, increases bundle size, and makes the red-highlight error injection pattern harder to implement.

## Decision 2: Implement debounce as a custom `useDebounce` hook with no additional dependency

- **Decision**: Implement a generic `useDebounce<T>(value: T, delay: number): T` hook in `src/features/markdown/hooks/useMarkdownPreview.ts` (or a shared hooks utility) using `setTimeout` / `clearTimeout` inside a `useEffect`. Pass the debounced markdown string to `parseMarkdown` to produce the render result.
- **Rationale**: The 300 ms debounce requirement (FR-006, SC-002) can be satisfied with eight lines of idiomatic React code. Adding lodash or a separate debounce library solely for this purpose would increase bundle size and dependency surface with no additional benefit at this scale.
- **Alternatives considered**:
  - `lodash.debounce` — rejected; adds a dependency purely to replace eight lines of `useEffect` + `setTimeout`.
  - `use-debounce` npm package — rejected for the same reason; the hook API is identical to the custom implementation.
  - Debounce inside the `onChange` handler without a hook — rejected because managing timers without cleanup in React can cause stale-closure bugs and memory leaks on unmount.

## Decision 3: Side-by-side CSS Flexbox split layout with equal columns

- **Decision**: Render `MarkdownInspectorPage` as a full-height flex container with `flex-direction: row`. The `MarkdownInputArea` (left column) and `MarkdownPreviewPane` (right column) each receive `flex: 1` so they share the viewport width equally. Each column scrolls independently via `overflow-y: auto`.
- **Rationale**: The spec mandates a horizontal split with input-left / preview-right (FR-004, FR-005). CSS Flexbox achieves this with minimal markup and no third-party layout library. Equal columns match the inspection use case: users need an equal field of view for source and rendered output.
- **Alternatives considered**:
  - CSS Grid with `grid-template-columns: 1fr 1fr` — equally valid but Flexbox is already used throughout existing components; consistency within the repo lowers the cognitive overhead.
  - Resizable split pane (e.g., `react-split`) — rejected because dynamic resizing is not a spec requirement and would add an external dependency.
  - Stacked layout on mobile — not required by the spec; fully responsive splitting is out of scope for this increment.

## Decision 4: Error handling via try/catch around `marked.parse()` plus a pre-scan for common structural issues

- **Decision**: Wrap `marked.parse()` in a try/catch inside `parseMarkdown.ts`. On a thrown error, return `{ html: '', hasErrors: true, errors: [{ message, lineHint: null }] }`. Additionally, run a lightweight pre-scan for unclosed code fences (` ``` ` count parity) and unmatched HTML tags. Surface accumulated errors as `MarkdownParseError[]`. In the preview pane, render parseable HTML normally, wrap error-adjacent nodes with a red-outline CSS class, and show a single dismissible `<aside role="note">` alert at the top of the pane.
- **Rationale**: `marked` (like all CommonMark renderers) is highly permissive and rarely throws; most "invalid" markdown is rendered as literal text. The pre-scan catches the most user-noticeable structural anomalies (unclosed fences, mismatched blocks) without building a full parser, satisfying FR-013 and SC-011 without over-engineering the error path.
- **Alternatives considered**:
  - Parse the DOM output with `DOMParser` after render and diff expected vs. actual tag structure — rejected because it is fragile, slower, and produces noisy false positives.
  - Use `marked`'s `walkTokens` hook to flag unrecognised token types — closer to the AST, but token flagging for GFM edge cases (task lists, tables) requires significant token-shape knowledge and produces false positives on valid GFM syntax.
  - Ignore error reporting and rely only on graceful render — rejected because SC-011 requires a visible red highlight and info alert.

## Decision 5: Extend the existing navigation and router modules following the 006 pattern

- **Decision**: Add `MARKDOWN: '/markdown'` to `NAVIGATION_ROUTES` in `routes.ts`, extend `AppHeaderNav` with a `Markdown` `NavLink`, and register `MarkdownInspectorPage` in `AppRouter` under the existing `AppShell` — identical to how `/weather` was introduced in 006.
- **Rationale**: The routing infrastructure already centralises link paths, active-state styling with `NavLink`, and the `* -> /` fallback redirect. Reusing this path ensures US3 (route preservation) and US1 (navigation discoverability) are handled by proven, tested code rather than custom logic.
- **Alternatives considered**:
  - Create a separate markdown-only sub-router — rejected; unnecessary indirection for a single top-level route.
  - Hard-code the path string in JSX and `AppRouter` directly — rejected; breaks the shared route-constant pattern established and tested across Notes, About, Terms, Privacy, and Weather.

## Decision 6: WCAG 2.1 Level AA via semantic HTML, ARIA roles, and visible focus indicators

- **Decision**: Use a `<textarea>` with an explicit `<label>` for the input area, `<article>` or `<section>` with `aria-label="Preview"` for the preview pane, `role="note"` on the error alert, and `aria-live="polite"` to announce preview updates to screen readers. Ensure all interactive elements have visible `:focus-visible` outlines meeting 3:1 contrast ratio. Validate color choices for 4.5:1 normal-text contrast.
- **Rationale**: IC-004 mandates WCAG 2.1 Level AA and full keyboard navigation. Semantic HTML with ARIA enhancements achieves this without a third-party accessibility library. `aria-live="polite"` avoids interrupting screen reader flow during rapid typing but announces the debounced final render.
- **Alternatives considered**:
  - `aria-live="assertive"` for the preview pane — rejected because rapid preview updates would constantly interrupt screen reader narration.
  - Purely visual focus styling via existing CSS — sufficient but needs explicit verification; `:focus-visible` is preferred to avoid focus rings on mouse clicks while preserving keyboard-triggered rings.

