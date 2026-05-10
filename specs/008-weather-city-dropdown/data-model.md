# Data Model: Weather City Dropdown Navigation

## Entity: WeatherCity

Represents the supported city destinations exposed by the Weather dropdown.

| Field | Type | Required | Validation | Notes |
|---|---|---:|---|---|
| `id` | `'phoenix' \| 'flagstaff'` | Yes | Must be one of two literals | Canonical route segment |
| `label` | string | Yes | Non-empty display text | Header dropdown item text |
| `path` | string | Yes | `/weather/{id}` | Used by `NavLink` |

### Derived rules
- Exactly two instances are allowed in this feature increment.
- Ordering in dropdown is deterministic: Phoenix first, Flagstaff second.

---

## Entity: WeatherDropdownState

UI state for disclosure behavior in the header.

| Field | Type | Required | Validation | Notes |
|---|---|---:|---|---|
| `isOpen` | boolean | Yes | `true` or `false` | Controls panel visibility |
| `isWeatherRouteActive` | boolean | Yes | Derived from current path prefix `/weather/` | Drives parent-active trigger style |
| `triggerElement` | `HTMLButtonElement \| null` | No | Nullable until mount | Used for Escape close focus return |

### State transitions

| Current state | Trigger | Next state | Expected behavior |
|---|---|---|---|
| `isOpen: false` | Trigger click / Enter / Space | `isOpen: true` | Panel opens below trigger |
| `isOpen: true` | City selected | `isOpen: false` | Navigation occurs, panel closes |
| `isOpen: true` | Escape key | `isOpen: false` | Panel closes, focus returns to trigger |
| `isOpen: true` | Outside click | `isOpen: false` | Panel closes, route unchanged |
| `isOpen: true` | Tab focus leaves panel | `isOpen: true` | Panel remains open (no auto-close) |

---

## Entity: WeatherRouteResolution

Encodes deterministic route outcomes for weather paths.

| Input route | Output route | Required behavior |
|---|---|---|
| `/weather` | `/weather/phoenix` | Legacy redirect |
| `/weather/phoenix` | `/weather/phoenix` | City page render |
| `/weather/flagstaff` | `/weather/flagstaff` | City page render |
| `/weather/<unknown>` | `/` | Existing wildcard fallback preserved |

---

## Entity: CityWeatherSnapshotMap

City-keyed static/mock weather payloads consumed by weather page rendering.

| Field | Type | Required | Validation | Notes |
|---|---|---:|---|---|
| `phoenix` | `WeatherReportSnapshot` | Yes | Reuses existing snapshot contract | Distinct city values |
| `flagstaff` | `WeatherReportSnapshot` | Yes | Reuses existing snapshot contract | Distinct city values |

### Relationship to existing entities
- `CityWeatherSnapshotMap` values are transformed via existing `createWeatherReportViewModel`.
- `WeatherReportViewModel`/`WeatherReportPanel` remain unchanged contracts.

---

## Entity: CityWeatherView

Resolved display state for the active city weather page.

| Field | Type | Required | Validation | Notes |
|---|---|---:|---|---|
| `city` | `WeatherCity['id']` | Yes | `phoenix` or `flagstaff` | Route-derived |
| `report` | `WeatherReportViewModel` | Yes | Derived from city snapshot | Drives UI and unavailable messaging |
| `heading` | string | Yes | Contains city label | Distinguishes city pages |

### Derived rules
- Missing/partial city payload follows existing availability logic (`available` / `partial` / `unavailable`).
- City attribution must remain visible in heading/labels even when data is unavailable.

