# Agent operating contract

Treat this repository as a historical game-reconstruction project.

Never convert an inference into an original fact. Prefer `null` / `unknown`
over hallucination.

Keep these three categories strictly separate:

1. Historical fact
2. High-confidence reconstruction
3. Playable project reconstruction

Game behavior and historical provenance are equally important.

## Start every work session here

Read, in order:

1. `README.md`
2. `docs/status/current.yaml`
3. `docs/BACKLOG.md`
4. `docs/DECISIONS.md`
5. The files named by the selected task

Then run:

```bash
python3 scripts/check_repo.py
git status --short --branch
```

Do not begin implementation from `docs/legacy/`; those files are preserved
only as the initial bootstrap record.

## Knowledge boundaries

- `research/catalog/` is a mixed, evidence-tagged import from the initial
  research pass. It is not runtime data and is not automatically authoritative.
- `data/historical/` may contain only sourced facts about the 2012 game.
- `data/reconstruction/` may contain only high-confidence reconstructions whose
  basis is recorded.
- `data/playable/` may contain only project-created content needed for a
  playable build.
- `spec/` describes software and reconstructed behavior. It does not prove a
  historical claim.
- `assets/inbox/` is an ignored quarantine for unreviewed local imports. Never
  treat filenames or artwork there as evidence.

Every historical claim must point to an entry in
`research/catalog/provenance.yaml`. A claim supported only by a search snippet
must say so. Preserve uncertainty per field; never fill an unknown historical
value with a playable default in the same record.

## Work protocol

1. Pick one task ID from `docs/BACKLOG.md`; do not silently broaden its scope.
2. Record material architectural or provenance choices in
   `docs/DECISIONS.md`.
3. Keep implementation, tests, and data changes in the same task-sized change.
4. Run the task's acceptance checks and `python3 scripts/check_repo.py`.
5. Before stopping, update both `docs/status/current.yaml` and the task row in
   `docs/BACKLOG.md`. Use `docs/handoffs/TEMPLATE.md` only when incomplete work
   needs detailed transfer notes.

If observed repository state disagrees with the status file, trust the files
and tests, then correct the stale status file explicitly.

## Change rules

- Do not overwrite or rewrite source evidence. Add a new source/observation and
  explain the supersession.
- Do not copy original rulebook wording or original/Shadow Hunters artwork.
- Do not delete, deduplicate, or commit inbox assets until provenance, rights,
  and storage policy are decided.
- Use stable IDs for tasks, sources, characters, cards, locations, and decisions.
- Tests must cover hidden-information boundaries as well as game mechanics.
- A passing static check is not evidence that a playable end-to-end game exists.
