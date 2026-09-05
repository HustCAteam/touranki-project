# ADR-0010: PWA-first Multirepo

- Date: 2026-09-05
- Status: accepted
- Supersedes release portions of: ADR-0006, ADR-0008

## Decision

The project moves to four private repositories in the `HustCAteam` GitHub organization: `touranki-project`, `touranki-core`, `touranki-server`, and `touranki-web`.

The primary client release is an installable PWA. Electron is no longer mandatory and remains recoverable from the `pre-multirepo-20260905` history. A native shell may be reintroduced only for a documented capability that the PWA cannot meet.

Shared domain and protocol code are released from `touranki-core` as versioned `@hustcateam/*` packages. Server and Web consume releases rather than sibling branches. The project repository records cross-repository task ownership and the exact integrated versions.

## Consequences

- Web deployment no longer waits for platform-specific desktop packaging or signing.
- Installing the PWA does not create a local Node authority; offline game authority remains a separate future design.
- Changes crossing repository boundaries require release and consumer-upgrade steps.
- Every repository carries its own README, Agent contract, status, tests, and CI so an Agent can resume without chat history.
