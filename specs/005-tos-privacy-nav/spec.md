# Feature Specification: Legal Pages & Navigation

**Feature Branch**: `005-tos-privacy-nav`  
**Created**: 2026-05-03  
**Status**: Draft  
**Input**: User description: "Add ToS and Privacy pages with header navigation. Scope and requirements: add static pages `/tos` (Terms of Service) and `/privacy` (Privacy Policy), add both links to top navigation, keep `/` as Notes and `/about` unchanged, unknown routes still redirect to `/`, keep existing Notes behavior unchanged, and include contract + integration test expectations for nav links, route rendering, and direct-load refresh behavior."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Access Terms of Service Page (Priority: P1)

User visits the application and wants to review the Terms of Service agreement before using the system. They expect to find a link to the ToS page in the navigation header and be able to load the terms directly via URL.

**Why this priority**: Compliance requirement - users must have access to legal terms. This is an independent feature that delivers immediate compliance value.

**Independent Test**: Can be fully tested by navigating to `/tos` link from header and via direct URL access, confirming the ToS page loads and renders correctly.

**Acceptance Scenarios**:

1. **Given** user is on the home page (Notes), **When** user clicks the "Terms of Service" link in the header, **Then** the page navigates to `/tos` and displays the ToS content
2. **Given** user has the direct URL, **When** user navigates to `/tos` via direct link or browser refresh, **Then** the ToS page loads and renders correctly
3. **Given** user is on `/tos`, **When** user clicks "Terms of Service" link in header again, **Then** the page remains on `/tos` (idempotent navigation)

---

### User Story 2 - Access Privacy Policy Page (Priority: P1)

User wants to review the Privacy Policy to understand how their data is handled. They expect to find a link in the navigation header and be able to access it directly.

**Why this priority**: Compliance requirement - users must have access to privacy information. Delivers independent compliance value equal to ToS.

**Independent Test**: Can be fully tested by navigating to `/privacy` link from header and via direct URL access, confirming the Privacy Policy page loads and renders correctly.

**Acceptance Scenarios**:

1. **Given** user is on any page, **When** user clicks the "Privacy Policy" link in the header, **Then** the page navigates to `/privacy` and displays the privacy content
2. **Given** user has the direct URL, **When** user navigates to `/privacy` via direct link or browser refresh, **Then** the Privacy Policy page loads and renders correctly
3. **Given** user is on `/privacy`, **When** user clicks "Privacy Policy" link in header again, **Then** the page remains on `/privacy` (idempotent navigation)

---

### User Story 3 - Navigate Between Legal Pages and Existing Sections (Priority: P2)

User moves between the legal pages (ToS, Privacy) and existing sections (Notes, About) using header navigation. They expect all navigation links to work consistently and not interfere with existing functionality.

**Why this priority**: Navigation integrity - ensures the expanded header navigation works cohesively. Demonstrates that new links integrate seamlessly with existing app.

**Independent Test**: Can be fully tested by clicking all navigation links in sequence (Notes → Privacy → About → ToS → Notes) and verifying each page loads correctly and header updates appropriately.

**Acceptance Scenarios**:

1. **Given** user is on `/notes`, **When** user clicks "Privacy Policy" link, **Then** page navigates to `/privacy` and existing Notes functionality remains intact
2. **Given** user is on `/privacy`, **When** user clicks "About" link, **Then** page navigates to `/about` and displays About content unchanged
3. **Given** user is on `/tos`, **When** user clicks "Notes" link, **Then** page navigates to `/notes` and Notes app functionality remains available

---

### User Story 4 - Route Behavior and Unknown Routes (Priority: P2)

User enters an invalid URL or tries to navigate to a route that doesn't exist. System gracefully handles this and redirects to the home (Notes) page while maintaining navigation integrity.

**Why this priority**: System robustness - ensures new routing doesn't break existing redirect behavior for unknown routes.

**Independent Test**: Can be fully tested by attempting navigation to non-existent routes (e.g., `/invalid`, `/unknown`) and verifying redirect to `/` (root, which maps to Notes) works as before.

**Acceptance Scenarios**:

1. **Given** user navigates to invalid route `/invalid`, **When** page loads, **Then** system redirects to `/` (root — maps to Notes home page)
2. **Given** user navigates to `/random-route`, **When** page loads, **Then** system redirects to `/` and Notes functionality is available
3. **Given** user is on `/about`, **When** user refreshes using browser back button to non-existent route, **Then** system redirects to `/`

---

### Edge Cases

- What happens when user bookmarks `/tos` and returns 1 week later? (Direct load refresh must work)
- How does system handle rapid navigation between `/tos`, `/privacy`, and other pages? (Nav links must remain responsive)
- What if user opens multiple tabs with different legal pages? (Each tab should render correct content independently)
- How does header render when legal pages have very long page names? (Header layout must remain intact with long content)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST serve static Terms of Service content at `/tos` route
- **FR-002**: System MUST serve static Privacy Policy content at `/privacy` route
- **FR-003**: Top navigation header MUST display "Terms of Service" link pointing to `/tos`
- **FR-004**: Top navigation header MUST display "Privacy Policy" link pointing to `/privacy`
- **FR-005**: Navigation links MUST maintain consistent formatting and styling with existing "Notes" and "About" links
- **FR-006**: System MUST preserve existing Notes page functionality at `/notes` (unchanged from before)
- **FR-007**: System MUST preserve existing About page functionality at `/about` (unchanged from before)
- **FR-008**: System MUST redirect unknown/invalid routes to `/` root (unchanged from before)
- **FR-009**: Direct URL navigation to `/tos` must load and render Terms of Service content correctly
- **FR-010**: Direct URL navigation to `/privacy` must load and render Privacy Policy content correctly
- **FR-011**: Browser refresh on `/tos` or `/privacy` must maintain correct page and content
- **FR-012**: Navigation link clicks must not trigger full page requests (should use client-side routing)
- **FR-013**: New routes MUST NOT interfere with existing `/` redirect behavior for root path

### Interface and Compatibility Requirements *(mandatory)*

- **IC-001**: Header Navigation Contract
  - **Input**: User clicks navigation link (element selector or navigation target)
  - **Output**: Page navigates to target route; content loads; header updates to reflect current page
  - **Error Behavior**: If route is invalid, system silently redirects to `/` root
  - **Backward Compatibility**: Existing "Notes" and "About" links must continue to work identically; no breaking changes to navigation API

- **IC-002**: Route Handler Contract
  - **Input**: Browser requests `/tos`, `/privacy`, `/notes`, `/about`, or invalid route
  - **Output**: Correct component renders; content displays; no errors
  - **Error Behavior**: Invalid routes redirect to `/` root
  - **Backward Compatibility**: All existing routes (`/notes`, `/about`, `/`) continue to function as before; no changes to route signature

- **IC-003**: Direct Load/Refresh Contract
  - **Input**: User enters `/tos` or `/privacy` directly in address bar or refreshes current legal page
  - **Output**: Correct legal page content loads; no blank screens or routing errors
  - **Error Behavior**: If content fails to load, show user-friendly error message and option to navigate home
  - **No Breaking Changes**: Existing refresh behavior for `/notes` and `/about` unchanged

### Key Entities

- **ToS Page**: Static content entity representing Terms of Service terms; accessible via `/tos` route; contains legal terms text
- **Privacy Page**: Static content entity representing Privacy Policy; accessible via `/privacy` route; contains privacy policy text
- **Navigation Links**: UI elements in header; each link has: label (text), route (path), and active state (indicates current page)
- **Route**: Application path that maps to a page component; examples: `/tos`, `/privacy`, `/notes`, `/about`

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All four navigation links (Notes, About, ToS, Privacy) are visible and clickable in header on every page
- **SC-002**: Users can navigate between any two pages using header links in under 1 second with no visual glitches
- **SC-003**: Direct URL navigation to `/tos` or `/privacy` loads correct content within 2 seconds
- **SC-004**: Page refresh on `/tos` or `/privacy` maintains correct page content with no blank screens or routing errors
- **SC-005**: All acceptance scenarios from User Stories pass in integration tests
- **SC-006**: 100% of unknown routes (`/invalid`, `/random`, etc.) redirect to `/` root without errors
- **SC-007**: Existing Notes and About functionality operates identically to pre-feature behavior (no regressions)
- **SC-008**: Header navigation links maintain visual consistency with existing design; no layout shifts when legal page links added

## Assumptions

- Static ToS and Privacy content is provided separately or fetched from a known location (implementation detail)
- Application uses client-side routing framework (no full page reloads on navigation)
- Header component is reusable and can accommodate additional links without restructuring
- Root path `/` continues to redirect or default to Notes page (existing behavior maintained)
- Browser supports modern JavaScript navigation APIs (no IE 11 or older)
- ToS and Privacy page lengths are reasonable (under 10MB each) to load within performance targets

## Constitution Alignment Checklist *(mandatory)*

- **Spec-First Delivery**: Feature scope maps to 4 prioritized, independently-testable user stories focused on legal pages and navigation
- **Contracted Interfaces**: Header Navigation Contract, Route Handler Contract, and Direct Load/Refresh Contract defined above; each specifies inputs, outputs, and error handling
- **Test-First Changes**: Mandatory integration tests for nav link clicks, route rendering, and browser refresh; contract compliance verified before implementation
- **End-to-End Traceability**: User Stories link to Functional Requirements (FR-001-013), Integration Test expectations (IC contracts), and Success Criteria (SC-001-008)
- **Keep It Small and Reversible**: Feature increments: (1) Add `/tos` route with page → (2) Add `/privacy` route → (3) Add ToS link to header → (4) Add Privacy link to header. Each step reversible via git revert; no database migrations or permanent state changes

