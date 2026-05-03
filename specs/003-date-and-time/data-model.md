# Data Model: Date and Time Display

## Entities

### 1. CurrentDateDisplay

| Field | Type | Required | Rules | Notes |
|---|---|---:|---|---|
| `label` | string | Yes | Fixed user-facing label (`Date`) | Accessibility context |
| `value` | string | Yes | Derived from local clock using locale-aware full-date formatting | Visible immediately on load |
| `dateTime` | string | Yes | ISO-8601 timestamp from current `Date` instance | Machine-readable `time` attribute |

**Validation rules**
- `value` must be non-empty whenever the main screen is rendered.
- `dateTime` must parse as a valid ISO timestamp.

### 2. CurrentTimeDisplay

| Field | Type | Required | Rules | Notes |
|---|---|---:|---|---|
| `label` | string | Yes | Fixed user-facing label (`Time`) | Accessibility context |
| `value` | string | Yes | Derived from local clock using locale-aware short local time style (equivalent to `Intl.DateTimeFormat` with `timeStyle: 'short'`) | Must refresh automatically |
| `dateTime` | string | Yes | ISO-8601 timestamp from current `Date` instance | Machine-readable `time` attribute |

**Validation rules**
- `value` must be non-empty on initial render.
- `value` must update automatically when local minute boundaries are crossed while the component is mounted.

### 3. LocalTimeContext

| Field | Type | Required | Rules | Notes |
|---|---|---:|---|---|
| `now` | `Date` | Yes | Set from device/system clock | Source for both date and time values |
| `locale` | string \| undefined | No | Uses browser default when undefined | Supports local convention |
| `timeZone` | string \| undefined | No | Uses system zone when undefined | Required for FR-004 behavior |

**Relationships**
- One `LocalTimeContext` snapshot produces one `CurrentDateDisplay` value and one `CurrentTimeDisplay` value.

## State Transitions

- `mounted` → `tick` every 1000 ms: refresh `LocalTimeContext.now`.
- `tick` before midnight → `tick` after midnight: date value transitions to next local date.
- `mounted` → `unmounted`: timer is cleared; no further updates.

## Derived Rules

- Date/time display is informational only; no persistence or user input state is introduced.
- The display must coexist with existing notes controls without overlap or horizontal scrolling.
- Local clock shifts while open are reflected on next timer tick.

## Traceability

- **US1 / FR-001 / FR-002 / FR-005 / IC-001**: `CurrentDateDisplay`, `CurrentTimeDisplay`
- **US2 / FR-003 / FR-004 / FR-008 / IC-002 / IC-003**: `CurrentTimeDisplay`, `LocalTimeContext`
- **US3 / FR-006 / FR-007 / IC-004**: rendering/layout constraints of `CurrentDateDisplay` + `CurrentTimeDisplay`

