# Data Model: Markdown Inspector Page

## Entity: MarkdownInputState

Represents the user's current raw text input. This is session-only React state; it is never persisted, serialized, or written to storage.

| Field | Type | Required | Validation | Notes |
|---|---|---:|---|---|
| `rawContent` | string | Yes | Any string including empty string | Sourced from `<textarea>` `onChange` event |

### Lifecycle rules
- Initialised to `''` (empty string) when the page mounts.
- Updated on every `onChange` event from the textarea (unthrottled capture; debounce applies only to the render pass).
- Cleared to `''` on page unmount, browser refresh, or navigation away (no `localStorage` or `sessionStorage` write).

---

## Entity: MarkdownRenderResult

Produced by `parseMarkdown(rawContent: string)`. Represents the outcome of one markdown-to-HTML parse pass.

| Field | Type | Required | Validation | Notes |
|---|---|---:|---|---|
| `html` | string | Yes | Valid HTML string or `''` on total failure | Injected into preview pane via `dangerouslySetInnerHTML` |
| `hasErrors` | boolean | Yes | Derived from `errors.length > 0` | Drives info alert visibility |
| `errors` | `MarkdownParseError[]` | Yes | Zero or more entries | Empty array when parse is clean |

### Derivation rules
- `hasErrors` is `true` if `errors` contains at least one entry, regardless of `html` content.
- When `hasErrors` is `true`, the preview pane still renders `html`; error suppression is never total.
- `html` is `''` only when `marked.parse()` throws an unrecoverable exception; in all other cases partial output is returned.

---

## Entity: MarkdownParseError

One detected structural anomaly in the markdown input. Produced by the pre-scan pass in `parseMarkdown.ts`.

| Field | Type | Required | Validation | Notes |
|---|---|---:|---|---|
| `message` | string | Yes | Non-empty user-facing description | Example: `Unclosed code fence detected` |
| `lineHint` | number \| null | No | 1-based line number or `null` if unknown | Best-effort; null when error source cannot be located |
| `severity` | `'warning' \| 'error'` | Yes | One of defined literals | `'error'` for exceptions; `'warning'` for structural anomalies |

### Known anomalies detected by pre-scan
| Anomaly | Detection method | Severity |
|---|---|---|
| Unclosed code fence (odd ` ``` ` count) | Count triple-backtick occurrences | `warning` |
| Unmatched opening HTML tag in source | Lightweight regex scan | `warning` |
| `marked.parse()` exception | try/catch | `error` |

---

## Entity: MarkdownPreviewAlert

The non-blocking, dismissible info alert displayed at the top of the preview pane when `hasErrors` is `true` (FR-013).

| Field | Type | Required | Validation | Notes |
|---|---|---:|---|---|
| `visible` | boolean | Yes | Derived from `hasErrors && !dismissed` | Hidden when user dismisses or when no errors |
| `dismissed` | boolean | Yes | User-controlled local state | Resets when `rawContent` changes and produces new errors |
| `summaryText` | string | Yes | Non-empty | Example: `Some markdown syntax could not be parsed. Problematic sections are highlighted below.` |

### State transitions

| Current state | Trigger | Next state | Expected behavior |
|---|---|---|---|
| `visible: false` | Parse produces errors | `visible: true` | Alert appears at top of preview pane |
| `visible: true` | User dismisses alert | `dismissed: true, visible: false` | Alert hidden; red highlights remain |
| `visible: true` | User edits content; new parse is clean | `hasErrors: false, visible: false` | Alert and highlights cleared |
| `dismissed: true` | User edits content; new parse still has errors | `dismissed: false, visible: true` | Alert reappears for new error set |
| `dismissed: true` | User edits content; new parse is clean | `dismissed: false, visible: false` | Alert stays hidden; highlights cleared |

---

## Entity: NavigationDestination

Follows the existing pattern from 006-weather-report-page. Includes the new `Markdown` destination.

| Field | Type | Required | Validation | Notes |
|---|---|---:|---|---|
| `label` | string | Yes | Non-empty | Includes new `Markdown` label |
| `path` | string | Yes | Valid app route | `/markdown` for this feature |
| `isActive` | boolean | Derived | Router-controlled | Uses current `NavLink` active-state pattern |

---

## Derived rules

- The debounce hook separates raw input capture from the render pass: `rawContent` updates immediately; `MarkdownRenderResult` is computed 300 ms after the last keystroke.
- The preview pane is always rendered (never null); it displays an empty state when `rawContent === ''`.
- Red-outline CSS class is applied to the preview pane container (not individual nodes) when `hasErrors` is `true`, providing the required visual indicator without DOM diffing.
- `MarkdownRenderResult` is stateless and referentially pure: the same `rawContent` always produces the same result. No caching layer is needed at this scope.
- No entity in this model is persisted, serialized, or transmitted; all lifecycles are bounded by the React component mount/unmount cycle.

