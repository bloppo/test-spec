# Phase 0 Research: Markdown AST Graph

## Decision 1: Use `marked.lexer` token output as the AST source model
- **Decision**: Parse markdown into `marked` token trees (`TokensList`) and normalize into feature-specific AST node objects.
- **Rationale**: `marked` is already in use for preview rendering, reducing dependency churn and behavior drift between preview and graph.
- **Alternatives considered**:
  - `remark`/`unified` mdast: richer ecosystem but adds new parser stack and migration cost.
  - Regex/manual parsing: too brittle for nested markdown structures.

## Decision 2: Render graph with React Flow (`@xyflow/react`)
- **Decision**: Use React Flow for node/edge rendering, viewport controls, selection, and interaction events.
- **Rationale**: It directly supports pan/zoom/select behavior required by FR-005..FR-008 with minimal custom interaction code.
- **Alternatives considered**:
  - Custom SVG/canvas graph: higher implementation and maintenance risk.
  - Cytoscape/D3: stronger for arbitrary graphs but heavier than needed for hierarchical document trees.

## Decision 3: Build deterministic IDs and top-down layout in adapter layer
- **Decision**: Generate stable node IDs from token path indexes (for example `0.1.2`) and compute simple vertical tree layout in adapter logic.
- **Rationale**: Deterministic IDs prevent stale-node artifacts across edits (edge-case requirement) and simplify test assertions.
- **Alternatives considered**:
  - Random UUID IDs: causes re-mount churn and unstable selection references.
  - Runtime auto-layout engines (dagre/elk): better for dense graphs but unnecessary complexity for initial scope.

## Decision 4: Keep graph state read-only and isolated from editor state
- **Decision**: Store selection/viewport in graph-local state and never write back to markdown input.
- **Rationale**: Enforces FR-013 and preserves existing editor/preview behavior (Story 3).
- **Alternatives considered**:
  - Shared bidirectional state between editor and graph: increases coupling and regression risk.

## Decision 5: Handle empty/malformed markdown with safe partial graph fallback
- **Decision**: Return an explicit empty graph model for blank input and render partial token-derived nodes when parsing warnings/errors occur.
- **Rationale**: Satisfies FR-011/FR-012 and edge-case resilience without blocking editing.
- **Alternatives considered**:
  - Fail-closed (no render on parse issue): violates usability and error behavior requirements.

## Decision 6: Preserve debounce behavior at page level for graph updates
- **Decision**: Reuse existing 300ms debounced markdown content to drive both preview and graph transformations.
- **Rationale**: Limits re-render frequency and supports SC-003 performance target for larger documents.
- **Alternatives considered**:
  - No debounce: excessive transform/render work during fast typing.
  - Separate debounce windows per panel: inconsistent preview vs graph timing.

