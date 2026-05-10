# Feature Specification: Weather City Dropdown Navigation

**Feature Branch**: `008-weather-city-dropdown`  
**Created**: 2026-05-06  
**Status**: Draft  
**Input**: User description: "Change the Weather navigation from a single link to a dropdown menu with entries for Phoenix and Flagstaff. Each city should show its own weather report page using static/mock data. The feature should follow the existing navigation patterns (NavLink, active states, header consistency) and preserve all existing route behavior. Reference specs/006-weather-report-page and specs/007-markdown-inspector as structural and pattern references."

## Clarifications

### Session 2026-05-06

- Q: What active-state behavior should the Weather trigger button show when the user is on a /weather/* sub-route? → A: The trigger button shows a parent-active highlight whenever the current route matches any /weather/* sub-route (Option A).
- Q: What ARIA/keyboard focus model should the Weather dropdown use? → A: Disclosure pattern — `<button>` trigger + `<ul>` of NavLinks; Tab moves naturally through city links; Escape closes the dropdown and returns focus to the trigger; no focus trap is applied.
- Q: What responsive/viewport behavior should the Weather dropdown use across breakpoints? → A: The dropdown trigger stays in the header at all viewport widths; the panel opens below the trigger and is constrained to the viewport width (no horizontal overflow); the same disclosure pattern is used at every breakpoint — no hamburger, sidebar, or alternate layout.
- Q: Hover as trigger mechanism — should the dropdown open/close on hover, or is click/keyboard only sufficient? → A: Click/keyboard only; hover has no effect on the dropdown (Option A).
- Q: When a user presses Tab to move focus outside the dropdown, should the dropdown close automatically, or remain open until explicitly dismissed? → A: The dropdown remains open when Tab moves focus outside the dropdown; it closes only when the user explicitly presses Escape or clicks outside the panel (Option B).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Navigate to a City Weather Page via Dropdown (Priority: P1)

As a user, I can activate the Weather dropdown in the top navigation and select a city (Phoenix or Flagstaff) so I can reach that city's weather report page without memorizing a direct URL.

**Why this priority**: The dropdown replaces the existing single Weather link. Until the dropdown works and leads to city-specific pages, the feature delivers no value. It is foundational to all other stories.

**Independent Test**: From any existing page, open the Weather dropdown and select Phoenix. Confirm the app navigates to `/weather/phoenix` and displays the Phoenix weather report. Repeat the test for Flagstaff (`/weather/flagstaff`). The test is complete and independently useful once both city selections navigate and render correctly.

**Acceptance Scenarios**:

1. **Given** the user is on any page, **When** the user opens the Weather dropdown and selects Phoenix, **Then** the app navigates to `/weather/phoenix` and the Phoenix Weather Report page becomes visible.
2. **Given** the user is on any page, **When** the user opens the Weather dropdown and selects Flagstaff, **Then** the app navigates to `/weather/flagstaff` and the Flagstaff Weather Report page becomes visible.
3. **Given** the user is on `/weather/phoenix`, **When** the user opens the dropdown and selects Flagstaff, **Then** the app navigates to `/weather/flagstaff` without errors.
4. **Given** the user is on `/weather/flagstaff`, **When** the user opens the dropdown and selects the currently active city, **Then** the app remains on the current page without error or unexpected reload.
5. **Given** the user is on any page with keyboard navigation active, **When** the user reaches the Weather dropdown and presses Enter or Space to open it, **Then** the city options become focusable and selectable via keyboard alone.

---

### User Story 2 - View City-Specific Weather Report (Priority: P1)

As a user, I can view the weather report for the city I selected (Phoenix or Flagstaff) so I can see clearly labeled, city-appropriate mock weather data distinct from the other city's report.

**Why this priority**: Having city-specific routes is only meaningful if each page shows distinctly city-attributed data. Without differentiated content, both routes are indistinguishable and the feature fails its core purpose.

**Independent Test**: Open `/weather/phoenix` directly; verify the page titles and report data are labeled for Phoenix. Open `/weather/flagstaff` directly; verify the page titles and report data are labeled for Flagstaff. Each page must independently confirm its city identity through visible labels.

**Acceptance Scenarios**:

1. **Given** the user opens `/weather/phoenix`, **When** the page loads, **Then** the page displays Phoenix as the report location, along with mock condition summary, temperature, and last-updated label.
2. **Given** the user opens `/weather/flagstaff`, **When** the page loads, **Then** the page displays Flagstaff as the report location, along with mock condition summary, temperature, and last-updated label — distinct from Phoenix's values.
3. **Given** mock weather data is bundled for both cities, **When** the user revisits either city page, **Then** the same mock report is shown consistently; no live data refresh occurs.
4. **Given** mock data for a city is missing or malformed at runtime, **When** the user opens that city's page, **Then** a clear unavailable-state message is displayed instead of a blank or broken view.

---

### User Story 3 - Active State Correctly Reflects Current City (Priority: P2)

As a user, the Weather dropdown reflects which city I am currently viewing through a visible active state on the selected city entry, so I always know where I am in the app.

**Why this priority**: Active-state consistency is a navigation contract already established by `AppHeaderNav` (see `getLinkClassName`). Dropping this contract for the dropdown would create a confusing and inconsistent user experience. However, it is not P1 because the app remains functional without it.

**Independent Test**: Navigate to `/weather/phoenix`. Open the Weather dropdown and confirm the Phoenix entry carries the active-link class/indicator. Navigate to `/weather/flagstaff`. Open the Weather dropdown and confirm Flagstaff is marked active and Phoenix is not.

**Acceptance Scenarios**:

1. **Given** the user is on `/weather/phoenix`, **When** the user opens the Weather dropdown, **Then** the Phoenix entry shows the active-state indicator (consistent with `app-header-nav__link--active`) and Flagstaff does not.
2. **Given** the user is on `/weather/flagstaff`, **When** the user opens the Weather dropdown, **Then** the Flagstaff entry shows the active-state indicator and Phoenix does not.
3. **Given** the user is on a non-weather page (e.g., Notes, About, Markdown), **When** the user views the Weather dropdown trigger, **Then** neither city entry carries an active-state indicator.
4. **Given** the user is on any `/weather/*` sub-route, **When** the user views the header, **Then** the Weather trigger button shows a parent-active highlight independent of which specific city entry is active inside the dropdown.

---

### User Story 4 - Preserve All Existing Route Behavior (Priority: P2)

As a user, I can continue using all existing routes (Notes, About, Terms of Service, Privacy Policy, Markdown) without disruption after the Weather dropdown is introduced, and unrecognized routes still redirect to the Notes page.

**Why this priority**: Navigation changes carry regression risk across the entire app. Preserving backward compatibility is required but is lower priority than delivering the new dropdown itself.

**Independent Test**: After implementing the Weather dropdown, navigate to each of `/`, `/about`, `/tos`, `/privacy`, and `/markdown`, then enter an unknown route such as `/weather/unknown`. Confirm all existing pages render correctly and the unknown route redirects to `/`.

**Acceptance Scenarios**:

1. **Given** the Weather dropdown is in place, **When** the user clicks Notes, About, Terms of Service, Privacy Policy, or Markdown in the navigation, **Then** each page renders correctly and no existing navigation destination regresses.
2. **Given** a user directly enters `/weather/phoenix` or `/weather/flagstaff` in the browser address bar, **When** the app loads, **Then** the appropriate city weather page renders without requiring a navigation action.
3. **Given** a user refreshes the browser while on `/weather/phoenix` or `/weather/flagstaff`, **When** the route resolves, **Then** the same city weather page reloads correctly.
4. **Given** a user navigates to `/weather` (the former single weather route), **When** the app resolves the route, **Then** the user is redirected to a defined destination (Phoenix as default city page) rather than a blank or broken view.
5. **Given** a user enters an unknown sub-route such as `/weather/unknown` or `/weather/london`, **When** route resolution runs, **Then** the app redirects to `/` using the same fallback behavior as today.

---

### Edge Cases

- User opens the dropdown and clicks outside it without selecting a city; the dropdown closes and navigation state is unchanged.
- User rapidly opens and closes the dropdown multiple times; no visual artifacts, double navigation events, or state corruption occur.
- User navigates directly to `/weather` (the old single-city route); the app redirects deterministically — Phoenix is the default — rather than showing a not-found state.
- User navigates to `/weather/unknown`; the existing fallback redirect to `/` applies cleanly.
- Mock weather data for one city is present but missing a field (e.g., temperature); the city page renders all available data and labels the missing field as unavailable, consistent with `006-weather-report-page` unavailable-state behavior.
- Both city mock data payloads are missing at runtime; each city page shows its own unavailable-state message independently.
- User resizes the viewport while the dropdown is open; the panel remains anchored below the trigger button, is constrained to the viewport width (no horizontal overflow), and does not shift to an alternate layout — the disclosure pattern is preserved at every breakpoint.
- User opens the dropdown on a narrow mobile viewport; the panel does not extend beyond the viewport edge horizontally; vertical scrolling within the panel is acceptable if content height exceeds the viewport.
- User tabs through the dropdown with keyboard using the disclosure pattern (no focus trap): Tab moves naturally through each city NavLink, and focus exits the dropdown when Tab is pressed past the last city entry; Escape closes the dropdown and returns focus to the trigger button.
- User presses Tab while focus is inside the dropdown (e.g., on the last city entry); focus moves to the next focusable element outside the dropdown, but the dropdown panel remains open — it does not auto-close on Tab-out; the user must explicitly press Escape or click outside the panel to close it.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST replace the existing single `Weather` NavLink in `AppHeaderNav` with a dropdown navigation control labeled `Weather`.
- **FR-002**: The Weather dropdown MUST expose exactly two selectable city entries: `Phoenix` and `Flagstaff`.
- **FR-003**: Selecting `Phoenix` from the dropdown MUST navigate the user to `/weather/phoenix`.
- **FR-004**: Selecting `Flagstaff` from the dropdown MUST navigate the user to `/weather/flagstaff`.
- **FR-005**: System MUST provide a dedicated Phoenix Weather Report page at `/weather/phoenix` displaying Phoenix mock weather data (location, condition summary, temperature, last-updated label).
- **FR-006**: System MUST provide a dedicated Flagstaff Weather Report page at `/weather/flagstaff` displaying Flagstaff mock weather data (location, condition summary, temperature, last-updated label) distinct from Phoenix data.
- **FR-007**: Each city Weather Report page MUST use bundled static/mock data and MUST NOT depend on a live weather API or background data refresh.
- **FR-008**: When weather report data for a city is unavailable or malformed at runtime, the city page MUST display a user-friendly unavailable-state message rather than a blank or broken view.
- **FR-009**: The Weather dropdown MUST apply the active-state class (`app-header-nav__link--active` or equivalent) to the city entry whose route is currently active, consistent with how `NavLink` active states work in `AppHeaderNav`.
- **FR-010**: The Weather dropdown MUST implement the disclosure pattern: a `<button>` trigger opens and closes a `<ul>` of city NavLinks; Tab moves focus naturally through each city entry (no focus trap); Escape closes the dropdown and returns focus to the trigger button; city entries MUST be selectable via keyboard.
- **FR-011**: The route `/weather` (without a city segment) MUST redirect to `/weather/phoenix` as the default city, preserving a landing destination for any bookmarks or prior routes pointing to the old single Weather link.
- **FR-012**: Unknown weather sub-routes (e.g., `/weather/unknown`, `/weather/london`) MUST redirect to `/` using the existing fallback behavior.
- **FR-013**: Existing routes (`/`, `/about`, `/tos`, `/privacy`, `/markdown`) MUST continue to behave exactly as currently defined.
- **FR-014**: The Weather dropdown MUST close when the user selects a city, clicks outside the dropdown, or presses Escape, without leaving residual open state. When Tab moves focus outside the dropdown (after the last city entry), the dropdown remains open; Tab does not auto-close the dropdown — only explicit outside-click, city selection, or Escape closes it.
- **FR-015**: The dropdown trigger label `Weather` MUST remain consistently visible in the header at all times, matching the visual weight and placement of other NavLink entries in `AppHeaderNav`.
- **FR-016**: The Weather dropdown trigger button MUST display a parent-active highlight (using `app-header-nav__link--active` or a designated parent-active variant class) whenever the current route matches any `/weather/*` sub-route, independently of which specific city entry is active inside the dropdown.
- **FR-017**: The Weather dropdown panel MUST open directly below the trigger button at all viewport widths and MUST NOT produce horizontal overflow — panel width is capped to the viewport width. The same disclosure pattern (trigger `<button>` + `<ul>` of city NavLinks) MUST be used at every breakpoint; no alternate layout (hamburger, sidebar, full-screen overlay) is introduced for this dropdown.

### Interface and Compatibility Requirements *(mandatory)*

- **IC-001**: Navigation Contract — Weather Dropdown
  - **Input**: User opens the Weather dropdown and selects a city entry (Phoenix or Flagstaff) via click or keyboard.
  - **Output**: App navigates to the selected city's route (`/weather/phoenix` or `/weather/flagstaff`); dropdown closes; active-state indicator updates.
  - **Error Behavior**: If the selected city route cannot be resolved, the existing fallback redirect to `/` applies.
  - **Backward Compatibility**: All existing NavLink entries (Notes, About, Terms of Service, Privacy Policy, Markdown) retain unchanged placement, behavior, and active-state patterns. The `getLinkClassName` helper or equivalent active-state mechanism remains in use.

- **IC-002**: Weather Report Display Contract — Per City
  - **Input**: Bundled static/mock weather report payload keyed to a specific city (Phoenix or Flagstaff).
  - **Output**: Page displays that city's location name, condition summary, temperature, and last-updated label in clearly labeled form.
  - **Error Behavior**: If payload is absent or incomplete, the page shows a city-attributed unavailable-state message; partial data fields are individually labeled as unavailable.
  - **Backward Compatibility**: The existing `WeatherReportSnapshot` model and `WeatherReportPanel` component contracts are preserved. Changes extend the data layer to add city-keyed payloads without removing or renaming existing snapshot fields.

- **IC-003**: Route Entry and Refresh Contract
  - **Input**: User navigates directly to `/weather/phoenix` or `/weather/flagstaff` by URL, or refreshes the browser on either route.
  - **Output**: The appropriate city Weather Report page renders as the active route.
  - **Error Behavior**: If routing cannot resolve, the existing fallback behavior applies.
  - **Backward Compatibility**: Direct-entry and refresh behavior for all other routes (`/`, `/about`, `/tos`, `/privacy`, `/markdown`) remains unchanged.

- **IC-004**: Legacy Route Redirect Contract
  - **Input**: User or browser navigates to `/weather` (the former single-city route).
  - **Output**: App redirects to `/weather/phoenix` without error; the browser URL reflects the new canonical route.
  - **Error Behavior**: If redirect itself fails, fallback redirect to `/` applies.
  - **Backward Compatibility**: Existing tests or route configurations that reference `/weather` must be updated to reflect the new canonical routes.

### Key Entities *(include if feature involves data)*

- **Weather Dropdown**: A top-level navigation control in `AppHeaderNav` that presents city options and conveys active-city state; replaces the former single Weather NavLink.
- **City Weather Route**: One of two route paths (`/weather/phoenix`, `/weather/flagstaff`), each bound to a city-specific Weather Report page.
- **City Mock Weather Report**: A bundled static data payload keyed to a specific city, providing location name, condition summary, temperature, and last-updated label; city payloads are distinct from one another.
- **Weather Report Availability State**: A per-city status indicating whether report data is available, partially available, or unavailable for display on that city's page.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of acceptance tests for Weather dropdown navigation pass — all city selections from every existing top-level page navigate to the correct city route.
- **SC-002**: Both `/weather/phoenix` and `/weather/flagstaff` pages display their respective city's mock location, condition, temperature, and last-updated label on first load when bundled data is present.
- **SC-003**: 100% of direct-URL and browser-refresh tests on both city routes resolve to the correct visible city Weather Report page without user rerouting.
- **SC-004**: 100% of invalid weather sub-route tests (e.g., `/weather/unknown`) continue redirecting users to `/` after the dropdown is introduced.
- **SC-005**: Navigating to `/weather` redirects to `/weather/phoenix` in 100% of tests; no blank or error page is presented.
- **SC-006**: 0 critical regressions are observed in Notes, About, Terms of Service, Privacy Policy, and Markdown navigation behavior during feature acceptance testing.
- **SC-007**: Active-state indicator is correctly applied to the active city entry and absent from the inactive city entry in 100% of active-state acceptance tests; the trigger button shows a parent-active highlight on all `/weather/*` sub-routes and no highlight on all non-weather routes.
- **SC-008**: Weather dropdown is fully operable via keyboard navigation using the disclosure pattern — trigger button opens/closes the city list; Escape returns focus to the trigger; Tab moves naturally through city NavLinks without a focus trap; city selection is achievable via keyboard alone — in 100% of keyboard interaction tests.
- **SC-009**: When city mock data is absent at runtime, the unavailable-state message is displayed for that city's page in 100% of data-missing test scenarios; no blank or broken view is shown.
- **SC-010**: At every tested viewport width (mobile, tablet, desktop), the Weather dropdown trigger remains in the header and the panel opens below the trigger with no horizontal overflow — 100% of responsive layout tests pass.
- **SC-011**: When the user presses Tab to move focus outside the dropdown (after the last city entry or from any city entry), the dropdown remains open in 100% of Tab-out tests; only explicit Escape press or outside-click closes the dropdown, not Tab movement.

## Assumptions

- The Phoenix entry is the default: `/weather` (the legacy single-city route) redirects to `/weather/phoenix`.
- Mock weather data is provided for both Phoenix and Flagstaff as bundled static payloads; no live weather API is involved in this increment.
- The existing `WeatherReportSnapshot` model, `WeatherReportPanel` component, and `createWeatherReportViewModel` function are reused or extended — not replaced — as the display contract for each city page.
- The dropdown trigger carries the text label `Weather` (matching the former NavLink label) so existing users recognize it instantly.
- Dropdown open/close interaction uses a standard toggle pattern (click-to-open, Escape/outside-click-to-close); keyboard navigation opens/closes via Enter or Space on the trigger button. Hover has no effect and is explicitly out of scope — all interaction must be click or keyboard to ensure full accessibility.
- Existing `getLinkClassName` active-state pattern is applied (or consistently adapted) for the city entries inside the dropdown.
- Weather data for Phoenix and Flagstaff will have distinct condition summaries and temperatures to make city differentiation meaningful in testing.
- Weather dropdown placement in `AppHeaderNav` is adjacent to the position formerly occupied by the single Weather NavLink — ordering relative to other nav entries is unchanged.
- Accessibility follows the same baseline as the rest of the navigation; no new accessibility standard beyond what existing NavLinks meet is introduced in this increment.
- **Out of scope for this increment**: adding additional cities beyond Phoenix and Flagstaff, live weather data integration, weather forecasts, severe-weather alerts, user city preferences, and geolocation-based city detection.

## Constitution Alignment Checklist *(mandatory)*

- **Spec-First Delivery**: Scope is mapped to four prioritized user stories that can be validated independently — dropdown navigation, city page content, active state, and route preservation.
- **Contracted Interfaces**: Weather Dropdown, City Weather Report Display, Route Entry/Refresh, and Legacy Route Redirect contracts are defined with input/output/error behavior and backward-compatibility expectations.
- **Test-First Changes**: Each user story includes an independent test statement and Given/When/Then acceptance scenarios suitable for fail-first testing with Vitest and React Testing Library.
- **End-to-End Traceability**: User stories map to FR-001 through FR-017, IC-001 through IC-004, and SC-001 through SC-011.
- **Keep It Small and Reversible**: Change set is bounded to two new city routes, one dropdown component replacing a single NavLink, and two city mock data payloads. Rollback restores the single Weather NavLink and removes the two city routes without data migration.




