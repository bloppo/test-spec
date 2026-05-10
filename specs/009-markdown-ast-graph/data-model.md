# Phase 1 Data Model: Markdown AST Graph
## Entity: MarkdownDocument
- **Purpose**: Current user-authored markdown input and derived version metadata.
- **Fields**:
  - `rawContent: string` (required)
  - `debouncedContent: string` (required)
  - `contentLength: number` (derived)
  - `updatedAt: number` (epoch ms, derived)
- **Validation**:
  - Accept empty string.
  - Must remain source-of-truth for preview and graph derivations.
## Entity: MarkdownAstNode
- **Purpose**: Normalized structural unit derived from markdown tokens.
- **Fields**:
  - `id: string` (required, deterministic path ID)
  - `parentId: string | null`
  - `type: string` (required; heading, paragraph, list, list_item, blockquote, code, link, text, etc.)
  - `depth: number` (required, root=0)
  - `order: number` (required, sibling order)
  - `summary: string` (required human-readable label)
  - `sourceFragment: string | null`
  - `children: MarkdownAstNode[]` (normalized tree)
- **Validation**:
  - IDs must be unique per render cycle.
  - `depth` must equal parent depth + 1 when `parentId` exists.
  - `summary` must be non-empty fallback text if source is sparse.
## Entity: AstRelationship
- **Purpose**: Directed connection for graph rendering.
- **Fields**:
  - `id: string` (required, derived as `${parentId}->${childId}`)
  - `source: string` (required, parent node id)
  - `target: string` (required, child node id)
  - `kind: 'parent-child'`
- **Validation**:
  - `source` and `target` must reference existing node IDs.
  - No self-loop relationships.
## Entity: GraphViewState
- **Purpose**: Interaction state for AST visualization.
- **Fields**:
  - `selectedNodeId: string | null`
  - `viewport: { x: number; y: number; zoom: number }`
  - `isEmpty: boolean`
- **Validation**:
  - `selectedNodeId` must be null or point to an existing rendered node.
  - Clearing selection must not modify `MarkdownDocument.rawContent`.
## Entity: NodeDetails
- **Purpose**: User-visible inspection payload for selected node.
- **Fields**:
  - `nodeId: string`
  - `type: string`
  - `summary: string`
  - `sourceFragment: string | null`
  - `childCount: number`
- **Validation**:
  - Present only when a valid node is selected.
  - Must gracefully fallback when optional fragments are absent.
## Relationships
- `MarkdownDocument` 1 -> many `MarkdownAstNode`
- `MarkdownAstNode` 1 -> many `AstRelationship` (outbound to children)
- `GraphViewState.selectedNodeId` 0..1 -> 1 `MarkdownAstNode`
- `NodeDetails` derives from selected `MarkdownAstNode`
## State Transitions
1. **InputChanged**: User edits markdown -> `MarkdownDocument.rawContent` updated.
2. **DebouncedReady**: Debounced content emitted -> parse/normalize cycle executes.
3. **GraphDerived**: `MarkdownAstNode[]` + `AstRelationship[]` produced; `GraphViewState.isEmpty` recomputed.
4. **NodeSelected**: User selects graph node -> `selectedNodeId` set; `NodeDetails` shown.
5. **SelectionCleared**: User clears selection -> `selectedNodeId = null`; graph remains unchanged.
6. **MalformedInputHandled**: Parser warning/error -> partial graph or empty graph retained; editor remains interactive.
