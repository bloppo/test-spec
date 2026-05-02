<!--
Sync Impact Report
Version change: template unversioned -> 1.0.0
Modified principles:
- Principle 1 placeholder -> I. Spec-First Delivery
- Principle 2 placeholder -> II. Contracted Interfaces
- Principle 3 placeholder -> III. Test-First Changes
- Principle 4 placeholder -> IV. End-to-End Traceability
- Principle 5 placeholder -> V. Keep It Small and Reversible
Added sections:
- Engineering Constraints
- Delivery Workflow and Quality Gates
Removed sections:
- None
Templates requiring updates:
- ✅ .specify/templates/plan-template.md
- ✅ .specify/templates/spec-template.md
- ✅ .specify/templates/tasks-template.md
Follow-up TODOs:
- None
-->
# Test Spec Constitution

## Core Principles

### I. Spec-First Delivery
All implementation work MUST begin from an approved feature spec in the specs folder.
Plans and tasks MUST trace directly to user stories and measurable outcomes in that spec.
Rationale: this prevents undocumented scope creep and keeps delivery reviewable.

### II. Contracted Interfaces
Every externally consumed interface MUST be defined before implementation, including
inputs, outputs, and failure behavior. Contract updates MUST include compatibility notes.
Rationale: explicit contracts reduce integration failures and rework.

### III. Test-First Changes
For every behavior change, tests MUST be added or updated before production code changes.
At minimum, affected unit tests and one user-flow integration test MUST fail first and pass
after implementation. Rationale: this enforces verifiable correctness and safe refactoring.

### IV. End-to-End Traceability
Each story MUST map from spec requirements to plan decisions, task IDs, code paths, and test
evidence. Pull requests MUST cite story and requirement identifiers. Rationale: traceability
enables reliable review, auditability, and incident analysis.

### V. Keep It Small and Reversible
Changes MUST prefer the simplest design that satisfies current requirements. Large or risky
changes MUST be split into smaller reversible steps with explicit rollback notes. Rationale:
small increments lower risk and speed validation.

## Engineering Constraints

- Normative language is binding: MUST is mandatory, SHOULD requires written justification.
- New user-facing behavior MUST include observable outcomes in logs, metrics, or clear test
  artifacts that can be reviewed in pull requests.
- Breaking changes MUST include migration guidance in spec, plan, or release notes before
  merge approval.

## Delivery Workflow and Quality Gates

1. Spec gate: a feature spec with user stories, edge cases, requirements, and measurable
   success criteria MUST be completed and approved.
2. Plan gate: constitution check in plan output MUST show pass status or documented waivers.
3. Task gate: tasks MUST be organized by user story with explicit test tasks before related
   implementation tasks.
4. Review gate: reviewers MUST verify traceability, test-first evidence, and interface
   contract alignment prior to merge.

## Governance

This constitution overrides conflicting process guidance in repository templates and agent
instructions. Amendments require a documented proposal, impact analysis across templates,
and approval by project maintainers. Versioning policy follows semantic rules: major for
incompatible governance changes, minor for new principles or materially expanded rules,
patch for clarifications. Compliance review is required in every plan and pull request;
non-compliance MUST be logged with waiver rationale and owner.

**Version**: 1.0.0 | **Ratified**: 2026-05-02 | **Last Amended**: 2026-05-02
