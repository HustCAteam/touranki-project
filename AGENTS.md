# Cross-repository agent contract

This repository is the control plane, not a runtime implementation repository.

Start by reading `README.md`, `docs/status/current.yaml`, `docs/BACKLOG.md`, `docs/DECISIONS.md`, and `repos.yaml`. Then run:

```bash
python3 scripts/check_project.py
git status --short --branch
```

Use `repos.yaml` to select exactly one owning repository for implementation. Do not duplicate source across repositories. Cross-repository work must land in dependency order: core release, consumer dependency update, then integration acceptance.

Never convert an inference into an original fact. Historical facts, high-confidence reconstruction, and playable project reconstruction remain physically separated inside `touranki-core`. Unreviewed assets remain quarantined here and never become evidence from their filenames.

Update the owning repository status first. Update this control plane only for cross-repository versions, architecture, task ownership, or integration evidence.
