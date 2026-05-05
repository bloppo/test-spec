# Weather UI Contract

## Contract 1 (IC-001): Primary Navigation to Weather

- **Consumer**: End user interacting with the top header navigation.
- **Input**: Select the `Weather` nav link from any top-level route.
- **Output**:
  - Router navigates to `/weather`.
  - The `Weather` link receives the same active-state styling pattern as other `NavLink` entries.
  - Existing Notes, About, Terms of Service, and Privacy Policy links remain visible and usable.
- **Error behavior**: Selecting `Weather` while already on `/weather` does not throw, redirect elsewhere, or duplicate UI state.
- **Backward compatibility**: Existing link labels, paths, and fallback behavior stay unchanged.

## Contract 2 (IC-002): Weather Report Display

- **Consumer**: User reading the Weather Report page.
- **Input**: Bundled static/mock weather payload.
- **Output**:
  - Page title identifies the Weather Report page.
  - Labeled values are presented for location, condition, temperature, and last-updated time when present.
  - If only some fields are present, the page still renders available values and identifies unavailable ones.
  - If no usable payload exists, the page shows a user-friendly unavailable-state message.
- **Error behavior**: The page must never render a blank content area because a field is missing.
- **Backward compatibility**: No external API calls, timers, or storage writes are introduced in this increment.

## Contract 3 (IC-003): Weather Route Entry and Refresh

- **Consumer**: Browser history, direct URL entry, and page refresh on `/weather`.
- **Input**: Initial route `/weather` or browser refresh while `/weather` is active.
- **Output**:
  - The weather page renders inside the existing `AppShell` layout.
  - Header navigation remains available.
  - Weather content or fallback content is visible on first render without a live network dependency.
- **Error behavior**:
  - Unknown nested routes such as `/weather/unknown` continue to use the global `* -> /` fallback.
  - Missing weather data does not break route resolution.
- **Backward compatibility**: Direct entry and refresh behavior for `/`, `/about`, `/tos`, and `/privacy` remain unchanged.

## Suggested observable selectors for tests

| Behavior | Selector expectation |
|---|---|
| Weather nav link exists | `getByRole('link', { name: 'Weather' })` |
| Weather page visible | `getByRole('heading', { name: /weather report/i })` |
| Location field visible | labeled text containing `Location` |
| Condition field visible | labeled text containing `Condition` |
| Temperature field visible | labeled text containing `Temperature` |
| Freshness field visible | labeled text containing `Last updated` |
| Unavailable state visible | text matching `/weather report unavailable/i` or agreed final copy |

