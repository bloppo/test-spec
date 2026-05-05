# Markdown UI Contract

## Contract 1 (IC-001): Primary Navigation to Markdown Inspector

- **Consumer**: End user interacting with the top header navigation.
- **Input**: Select the `Markdown` nav link from any top-level route.
- **Output**:
  - Router navigates to `/markdown`.
  - The `Markdown` link receives the same active-state styling pattern as other `NavLink` entries.
  - Existing Notes, About, Terms of Service, Privacy Policy, and Weather links remain visible and usable.
- **Error behavior**: Selecting `Markdown` while already on `/markdown` does not throw, redirect elsewhere, or duplicate UI state (idempotent navigation).
- **Backward compatibility**: Existing link labels, paths, active-state behavior, and `* -> /` fallback remain unchanged.

---

## Contract 2 (IC-002): Markdown Preview

- **Consumer**: User reading or interacting with the Markdown Inspector preview pane.
- **Input**: User types or pastes markdown content into the input area.
- **Output**:
  - Preview pane renders markdown as formatted HTML within 300 ms of the user stopping input (debounced).
  - Supported syntax includes CommonMark headings, bold, italic, lists, links, code blocks, and block quotes, plus GFM extensions: tables, strikethrough, task lists, and autolinks.
  - Preview updates are cumulative with each debounce interval; no explicit submit action is required.
  - Clearing the input empties the preview pane without errors.
- **Error behavior**:
  - If markdown contains invalid or malformed syntax, the preview pane renders all parseable content.
  - Problematic sections of the preview container receive a visible red outline/highlight (`border` or `outline` styled with a colour meeting 3:1 contrast ratio).
  - A non-blocking, dismissible `<aside role="note">` info alert appears at the top of the preview pane.
  - The alert is dismissed by user action; it reappears if the next debounced parse still produces errors.
  - The input `<textarea>` remains fully editable at all times; no keyboard trap, disabling, or blur is applied.
  - The page does not crash; no unhandled exception propagates to the React error boundary.
- **Backward compatibility**: Introduction of the Markdown preview does not alter the content contracts of Notes, About, Terms, Privacy, or Weather pages.

---

## Contract 3 (IC-003): Route Entry and Refresh

- **Consumer**: Browser history, direct URL entry, and page refresh on `/markdown`.
- **Input**: Initial navigation to `/markdown` or browser refresh while `/markdown` is active.
- **Output**:
  - The Markdown Inspector page renders inside the existing `AppShell` layout.
  - Input area is empty and ready for input.
  - Preview pane is empty and ready to receive rendered content.
  - Header navigation remains fully available.
- **Error behavior**:
  - Unknown nested routes such as `/markdown/unknown` continue to use the global `* -> /` fallback.
  - A rendering failure in the markdown feature does not break route resolution for other routes.
- **Backward compatibility**: Direct entry and refresh behavior for `/`, `/about`, `/tos`, `/privacy`, and `/weather` remain unchanged.

---

## Contract 4 (IC-004): Accessibility and Keyboard Navigation

- **Consumer**: Keyboard-only users, screen reader users, and assistive technology relying on semantic HTML and ARIA.
- **Input**: User operates the Markdown Inspector exclusively via keyboard (Tab, Shift+Tab, text input, Enter, Escape) or via assistive technologies.
- **Output**:
  - All interactive elements — the input textarea, dismiss button on the info alert, any focusable controls in the preview pane — are reachable via Tab / Shift+Tab in a logical order.
  - Visible `:focus-visible` outlines are present on all focused interactive elements.
  - The `<textarea>` has an explicit `<label>` (or `aria-label`) association.
  - The preview pane is wrapped in a landmark element (`<article>` or `<section>`) with `aria-label="Preview"`.
  - Preview content changes are announced to screen readers via `aria-live="polite"` on the preview container.
  - The error info alert uses `role="note"` and is visible to screen readers when present.
- **Error behavior**: No keyboard trap exists; Tab and Shift+Tab always move focus away from any control. Escape on the visible alert dismisses it and returns focus to the triggering element or the textarea.
- **Accessibility compliance**: WCAG 2.1 Level AA — colour contrast ≥ 4.5:1 for normal text, ≥ 3:1 for large text and UI component boundaries; language attribute on `<html>`; semantic heading hierarchy within the page.
- **Backward compatibility**: Accessibility changes to shared navigation components must not reduce the keyboard or screen-reader accessibility of other pages.

---

## Suggested observable selectors for tests

| Behavior | Selector expectation |
|---|---|
| Markdown nav link exists | `getByRole('link', { name: 'Markdown' })` |
| Markdown page visible | `getByRole('heading', { name: /markdown inspector/i })` |
| Input area present | `getByRole('textbox', { name: /markdown input/i })` or `getByLabelText(/markdown/i)` |
| Preview pane present | `getByRole('article', { name: /preview/i })` or `getByLabelText(/preview/i)` |
| Preview renders heading | `getByRole('heading', { level: 1 })` inside preview after GWT input |
| Error alert visible | `getByRole('note')` containing error summary text |
| Alert dismiss button | `getByRole('button', { name: /dismiss/i })` |
| Red highlight on preview | preview container has CSS class indicating error state (e.g. `.preview--has-errors`) |

