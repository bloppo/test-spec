# Weather City Dropdown UI Contract

## Contract 1 (IC-001): Header Weather Dropdown Interaction

- **Consumer**: End user interacting with primary header navigation.
- **Input**: Activate `Weather` trigger via click, Enter, or Space.
- **Output**:
  - Disclosure panel opens below trigger.
  - Panel contains exactly two city links: `Phoenix`, `Flagstaff`.
  - Trigger shows parent-active style on any `/weather/*` route.
- **Error behavior**:
  - Repeated open/close actions must not corrupt navigation state.
  - Hover must not open or close the panel.
- **Backward compatibility**: Existing non-weather nav links remain visible, ordered, and functional.

## Contract 2 (IC-002): City Selection and Close Semantics

- **Consumer**: User choosing a city from Weather dropdown.
- **Input**: Select a city link, press Escape while panel is open, click outside panel, or Tab away.
- **Output**:
  - City selection navigates to city route and closes panel.
  - Escape closes panel and returns focus to trigger.
  - Outside click closes panel without route change.
  - Tab-out does not auto-close panel.
- **Error behavior**: No focus trap; keyboard navigation continues through normal document order.
- **Backward compatibility**: Existing `NavLink` active-state conventions are preserved for city items.

## Contract 3 (IC-003): City Weather Route Entry and Refresh

- **Consumer**: Browser route resolution for direct entry and refresh.
- **Input**: `/weather/phoenix` or `/weather/flagstaff` direct load or browser refresh.
- **Output**:
  - Matching city weather page renders in existing `AppShell`.
  - City-specific weather content is visible using bundled static/mock data.
- **Error behavior**:
  - Missing/malformed city payload shows unavailable-state messaging rather than blank UI.
- **Backward compatibility**: Existing route behavior for `/`, `/about`, `/tos`, `/privacy`, `/markdown` remains unchanged.

## Contract 4 (IC-004): Legacy and Unknown Weather Routes

- **Consumer**: Browser route resolver and navigation transitions.
- **Input**: `/weather` or unknown sub-route under `/weather/*`.
- **Output**:
  - `/weather` redirects to `/weather/phoenix`.
  - Unknown weather sub-routes resolve through existing wildcard fallback to `/`.
- **Error behavior**: No broken/blank route state.
- **Backward compatibility**: Global wildcard route behavior is preserved.

## Suggested observable selectors for tests

| Behavior | Selector expectation |
|---|---|
| Weather trigger exists | `getByRole('button', { name: 'Weather' })` |
| Dropdown city link exists | `getByRole('link', { name: 'Phoenix' })`, `getByRole('link', { name: 'Flagstaff' })` |
| Parent-active trigger | Trigger has `app-header-nav__link--active` (or agreed parent-active class) on `/weather/*` |
| Active city link | Matching city link has active class, non-matching does not |
| Redirect from `/weather` | Location becomes `/weather/phoenix` |
| Unknown weather sub-route fallback | Location becomes `/` |

