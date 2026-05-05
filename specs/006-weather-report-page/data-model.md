# Data Model: Weather Report Page

## Entity: WeatherReportSnapshot

| Field | Type | Required | Validation | Notes |
|---|---|---:|---|---|
| `locationName` | string | Yes for full state | Non-empty display text | User-facing report location |
| `conditionSummary` | string | Yes for full state | Non-empty display text | Example: `Cloudy` |
| `temperatureDisplay` | string | Yes for full state | Human-readable temperature label | Stored as display-ready text for this static increment |
| `lastUpdatedLabel` | string | Yes for full state | Non-empty display text | User-facing freshness label |
| `source` | `'static-mock'` | Yes | Fixed literal | Documents that the report is bundled data |

### Relationships
- Consumed by `WeatherReportPage`.
- Transformed into a `WeatherReportViewModel` for rendering.

## Entity: WeatherReportViewModel

| Field | Type | Required | Validation | Notes |
|---|---|---:|---|---|
| `availability` | `available \| partial \| unavailable` | Yes | Must be one of defined states | Drives fallback and partial-data copy |
| `locationName` | string \| null | No | Null when unavailable | Labeled field on page |
| `conditionSummary` | string \| null | No | Null when unavailable or missing | Labeled field on page |
| `temperatureDisplay` | string \| null | No | Null when unavailable or missing | Labeled field on page |
| `lastUpdatedLabel` | string \| null | No | Null when unavailable or missing | Labeled field on page |
| `messages` | string[] | Yes | Zero or more user-facing messages | Used for unavailable/partial explanations |

### State transitions

| Current state | Trigger | Next state | Expected behavior |
|---|---|---|---|
| `available` | One or more required fields missing in payload | `partial` | Show present fields and clearly mark unavailable values |
| `available` | Payload missing or invalid | `unavailable` | Show friendly unavailable-state message |
| `partial` | Payload restored with all required fields | `available` | Render full weather summary |
| `partial` | Payload removed entirely | `unavailable` | Render unavailable-state message only |
| `unavailable` | Valid bundled payload restored | `available` or `partial` | Render whichever availability the payload supports |

## Entity: WeatherAvailabilityState

| Value | Meaning | Render expectation |
|---|---|---|
| `available` | All minimum FR-004 fields are present | Show full labeled report |
| `partial` | At least one display field is missing, but some data exists | Show partial report with unavailable-field messaging |
| `unavailable` | No usable weather payload exists | Show friendly fallback state |

## Entity: NavigationDestination

| Field | Type | Required | Validation | Notes |
|---|---|---:|---|---|
| `label` | string | Yes | Non-empty | Includes new `Weather` label |
| `path` | string | Yes | Valid app route | `/weather` for this feature |
| `isActive` | boolean | Derived | Router-controlled | Uses current `NavLink` pattern |

## Derived rules
- Full-weather success requires `locationName`, `conditionSummary`, `temperatureDisplay`, and `lastUpdatedLabel`.
- Partial-state rendering must never blank the entire page when at least one report field is available.
- Unavailable-state rendering must preserve the route and header navigation.
- The weather payload remains read-only in this increment; no create, update, or persistence lifecycle exists.

