# Phase 0 Research: Markdown AST Graph

## Decision 1: Keep the expanded graph as a page-level mode on `/markdown`
- **Decision**: Implement full-page graph expansion as a layout mode within `MarkdownInspectorPage` instead of a separate route or modal-only flow.
- **Rationale**: This satisfies FR-014..FR-020 while preserving the existing `/markdown` route, AppShell navigation, and refresh behavior required by FR-010 and IC-005.
- **Alternatives considered**:
  - Separate `/markdown/graph` route: adds route complexity and increases regression risk for return behavior.
  - Browser fullscreen API: inconsistent across environments and does not directly solve workspace restoration.

## Decision 2: Reuse the current parse-to-graph pipeline in both views
- **Decision**: Keep `marked` parsing and the existing AST adapter as the single source for graph data in standard and expanded layouts.
- **Rationale**: Reusing the same graph model prevents view drift, keeps editor/preview/graph parity intact, and limits the change to presentation and state orchestration.
- **Alternatives considered**:
  - Build a separate expanded-view graph model: duplicates logic and weakens traceability.
  - Replace the parser stack: unnecessary churn because the current `marked` pipeline already supports the required structure.

## Decision 3: Preserve graph context through shared selection state and mode-specific viewport snapshots
- **Decision**: Maintain one shared selected-node state and graph model, while storing viewport snapshots for standard and expanded modes so transitions preserve usable context in each workspace.
- **Rationale**: This best satisfies the updated requirement to return without losing graph context while still allowing expanded-view exploration without destabilizing the standard workspace.
- **Alternatives considered**:
  - One shared viewport for both modes: simpler, but returning can feel disorienting after deep exploration in full-page mode.
  - Reset viewport on every transition: violates the spirit of context preservation.

## Decision 4: Use a reusable graph workspace wrapper with mode-aware controls
- **Decision**: Wrap the existing `MarkdownAstGraph` surface in a mode-aware workspace container that provides the expand action in standard view and the return action in expanded view, while keeping node details available in both.
- **Rationale**: This keeps the graph component focused on rendering and interactions, and isolates new layout chrome in a reversible wrapper component.
- **Alternatives considered**:
  - Put all mode-switch UI directly inside `MarkdownAstGraph`: increases coupling between rendering logic and page layout concerns.
  - Duplicate graph markup for each mode: raises maintenance and regression risk.

## Decision 5: Define graph context preservation as markdown content + selected node + stable viewport state
- **Decision**: Treat preserved context across expand/return as the unchanged markdown source, the current selected node when still present, and the last stable viewport snapshot for each mode.
- **Rationale**: This interpretation is concrete, testable, and aligns the new design with FR-016, FR-018, FR-019, US1, US2, and US3.
- **Alternatives considered**:
  - Preserve only markdown content: too weak for the updated spec.
  - Preserve every transient UI detail globally: more complexity than needed for the feature scope.

## Decision 6: Extend existing markdown test suites before implementation rather than creating a new route-specific test surface
- **Decision**: Update the current contract, integration, and unit suites to fail first for full-page expand/return, dual-view interaction parity, and route regression protection.
- **Rationale**: This follows the constitution's test-first rule while keeping validation close to the behavior already covered by the markdown page test suite.
- **Alternatives considered**:
  - Rely mainly on manual testing: insufficient for constitution compliance.
  - Add a large new end-to-end-only suite: slower feedback and unnecessary for the current SPA scope.
