# Phase 1 Data Model: Markdown AST Graph

## Entity: MarkdownDocument
- **Purpose**: Current user-authored markdown input and the debounced content used to derive preview and graph output.
- **Fields**:
  - `rawContent: string` (required)
  - `debouncedContent: string` (required)
  - `contentLength: number` (derived)
  - `updatedAt: number` (derived epoch ms)
- **Validation**:
  - Accept empty string.
  - Remains the source of truth for editor, preview, and graph behavior in both layouts.
  - View changes must not mutate this entity.

## Entity: MarkdownAstNode
- **Purpose**: Normalized structural unit derived from markdown tokens.
- **Fields**:
  - `id: string` (required, deterministic path ID)
  - `parentId: string | null`
  - `type: string` (required)
  - `depth: number` (required, root = 0)
  - `order: number` (required, sibling order)
  - `summary: string` (required human-readable label)
  - `sourceFragment: string | null`
  - `childIds: string[]` (required)
- **Validation**:
  - IDs must be unique per render cycle.
  - `depth` must equal parent depth + 1 when `parentId` exists.
  - `summary` must provide non-empty fallback text when token text is sparse.

## Entity: AstRelationship
- **Purpose**: Directed edge for graph rendering.
- **Fields**:
  - `id: string` (required, derived as `${source}->${target}`)
  - `source: string` (required)
  - `target: string` (required)
  - `kind: 'parent-child'`
- **Validation**:
  - `source` and `target` must reference existing node IDs.
  - Self-loops are not allowed.

## Entity: GraphLayoutMode
- **Purpose**: Presentation mode for the markdown graph workspace.
- **Fields**:
  - `mode: 'standard' | 'expanded'`
  - `isDefault: boolean` (derived; true only for `standard` on initial load)
- **Validation**:
  - Initial mode must be `standard`.
  - Mode changes must be user initiated through explicit expand or return controls.

## Entity: GraphViewportSnapshot
- **Purpose**: Restorable viewport state for a specific graph workspace mode.
- **Fields**:
  - `mode: 'standard' | 'expanded'`
  - `x: number`
  - `y: number`
  - `zoom: number`
  - `capturedAt: number` (derived epoch ms)
- **Validation**:
  - Exactly one current snapshot is stored per mode.
  - Values must remain within graph control limits.

## Entity: GraphViewState
- **Purpose**: User-facing interaction state for the AST visualization across both layouts.
- **Fields**:
  - `layoutMode: GraphLayoutMode['mode']`
  - `selectedNodeId: string | null`
  - `viewportByMode: Record<'standard' | 'expanded', GraphViewportSnapshot>`
  - `isViewportFocused: boolean`
  - `isEmpty: boolean`
  - `lastStableMode: GraphLayoutMode['mode']`
- **Validation**:
  - `selectedNodeId` must be null or reference an existing rendered node.
  - Switching modes must preserve `selectedNodeId` when the node still exists after any graph refresh.
  - Returning from expanded mode must restore the last stable standard snapshot.
  - Keyboard panning commands apply only when `isViewportFocused = true`.
  - Clearing selection must not modify `MarkdownDocument.rawContent`.

## Entity: GraphKeyboardCommand
- **Purpose**: Normalized keyboard input for graph viewport movement.
- **Fields**:
  - `key: 'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight' | 'Home' | 'End'`
  - `mode: 'standard' | 'expanded'`
  - `applied: boolean` (true when viewport focus and bounds permit motion)
  - `resultingViewport: Pick<GraphViewportSnapshot, 'x' | 'y' | 'zoom'>`
- **Validation**:
  - Command is ignored (`applied = false`) when viewport is not focused.
  - `Home` targets top graph boundary; `End` targets bottom graph boundary.
  - Resulting viewport coordinates are clamped to graph bounds (no overscroll).

## Entity: NodeDetails
- **Purpose**: User-visible inspection payload for the selected node in either layout.
- **Fields**:
  - `nodeId: string`
  - `type: string`
  - `summary: string`
  - `sourceFragment: string | null`
  - `childCount: number`
- **Validation**:
  - Present only when a valid node is selected.
  - Must remain available in standard and expanded views.
  - Falls back gracefully when optional fragments are absent.

## Relationships
- `MarkdownDocument` 1 -> many `MarkdownAstNode`
- `MarkdownAstNode` 1 -> many `AstRelationship` (outbound to children)
- `GraphViewState.selectedNodeId` 0..1 -> 1 `MarkdownAstNode`
- `GraphViewState.viewportByMode.standard` 1 -> 1 `GraphViewportSnapshot`
- `GraphViewState.viewportByMode.expanded` 1 -> 1 `GraphViewportSnapshot`
- `NodeDetails` derives from the selected `MarkdownAstNode`
- `GraphKeyboardCommand` updates `GraphViewState.viewportByMode[layoutMode]` when applied

## State Transitions
1. **InputChanged**: User edits markdown -> `MarkdownDocument.rawContent` updates immediately.
2. **DebouncedReady**: Debounced content updates -> parse and graph derivation runs.
3. **GraphDerived**: `MarkdownAstNode[]` and `AstRelationship[]` refresh -> `GraphViewState.isEmpty` is recomputed and selection is retained only if the node still exists.
4. **NodeSelected**: User selects a node in standard or expanded mode -> `selectedNodeId` updates and `NodeDetails` becomes visible.
5. **SelectionCleared**: User clears selection -> `selectedNodeId = null`; markdown content and layout mode do not change.
6. **ExpandRequested**: User activates expand control in standard mode -> `layoutMode = 'expanded'`; selected node is preserved; expanded viewport is initialized from the current graph context if no newer expanded snapshot exists.
7. **ExpandedViewportChanged**: User pans or zooms in expanded mode -> `viewportByMode.expanded` updates.
8. **ReturnRequested**: User activates return control in expanded mode -> `layoutMode = 'standard'`; editor, preview, and graph layout are restored using the last stable standard snapshot.
9. **ViewportFocused**: User focuses graph viewport in either mode -> `isViewportFocused = true` and keyboard commands become eligible.
10. **KeyboardPanRequested**: User presses arrow/Home/End while focused -> `GraphKeyboardCommand` is evaluated and bounded viewport update is applied only to active mode snapshot.
11. **ViewportBlurred**: Focus leaves graph viewport -> `isViewportFocused = false`; keyboard commands no longer affect graph.
12. **MalformedInputHandled**: Parser warnings or partial failures occur -> safe partial or empty graph remains available in the current mode and the user still has a clear return path.
13. **RepeatedToggleHandled**: User enters and exits expanded mode multiple times -> layout remains stable, controls stay singular, and graph state remains reusable.
