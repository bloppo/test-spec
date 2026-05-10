# Traceability Matrix: Markdown AST Graph

| Story / Requirement | Spec Coverage | Validation Focus |
| --- | --- | --- |
| US1 | User Story 1; FR-001, FR-002, FR-003, FR-014, FR-015, FR-016 | Users can expand the current AST graph into a full-page view without losing graph context. |
| US2 | User Story 2; FR-013, FR-017, FR-018, FR-019, FR-020 | Users can return to the standard markdown workspace without losing content or stability. |
| US3 | User Story 3; FR-005, FR-006, FR-007, FR-008, FR-016, FR-019 | Graph inspection remains usable in both standard and expanded views. |
| US4 | User Story 4; FR-004, FR-009, FR-010, FR-011, FR-012, FR-013, FR-020 | Existing editor, preview, route, and graph behavior remain intact. |

## Requirement Coverage

| ID | Covered By |
| --- | --- |
| FR-001 | US1 acceptance scenario 1; US4 acceptance scenario 2 |
| FR-002 | US1 acceptance scenario 1; SC-001 |
| FR-003 | US1 acceptance scenario 1; SC-001 |
| FR-004 | US4 acceptance scenario 2; SC-004 |
| FR-005 | US3 acceptance scenario 1; SC-005 |
| FR-006 | US3 acceptance scenario 2; SC-005 |
| FR-007 | US3 acceptance scenario 2 |
| FR-008 | US3 independent test |
| FR-009 | US2 acceptance scenario 1; US4 acceptance scenario 1 |
| FR-010 | US4 acceptance scenario 1; SC-006 |
| FR-011 | US4 acceptance scenario 3; SC-007 |
| FR-012 | US4 acceptance scenario 3; SC-007 |
| FR-013 | US2 acceptance scenario 2; SC-003 |
| FR-014 | US1 acceptance scenario 1; SC-002 |
| FR-015 | US1 independent test |
| FR-016 | US1 acceptance scenario 2; US3 acceptance scenario 3 |
| FR-017 | US2 acceptance scenario 1; SC-002 |
| FR-018 | US2 acceptance scenarios 1 and 2; SC-003 |
| FR-019 | US2 acceptance scenario 3; US3 acceptance scenario 3 |
| FR-020 | US4 acceptance scenario 1; US2 acceptance scenario 1 |
| IC-001 | Requirements section: Markdown Source Contract |
| IC-002 | Requirements section: Graph Display Contract |
| IC-003 | Requirements section: Node Interaction Contract |
| IC-004 | Requirements section: View Mode Contract |
| IC-005 | Requirements section: Page Compatibility Contract |
| SC-001 | User Story 1; User Story 3 |
| SC-002 | User Story 1; User Story 2 |
| SC-003 | User Story 2; User Story 4 |
| SC-004 | User Story 1; User Story 4 |
| SC-005 | User Story 3 |
| SC-006 | User Story 2; User Story 4 |
| SC-007 | User Story 4 |

## Validation Summary

- Specification updated to cover the full-page AST graph enhancement within the existing `009-markdown-ast-graph` feature.
- Requirement and success-criteria traceability is documented for planning and downstream task mapping.

