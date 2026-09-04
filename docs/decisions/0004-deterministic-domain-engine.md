# ADR-0009: Deterministic domain engine boundary

- Date: 2026-09-05
- Status: accepted
- Task: ENG-001

## Decision

The domain engine is a pure reducer over JSON-serializable state. Randomness uses
the versioned `mulberry32-v1` stream, whose 32-bit state is stored inside
`GameState`. An accepted command advances the state revision once and returns an
ordered list of domain events.

Board movement and attack ranges are expressed in stable board-slot IDs. A
location ID identifies the tile currently occupying a slot; it is not itself a
fixed dice destination. The point-to-slot table is required input to
`EngineRules` and has no built-in default because the current canonical data does
not establish the original table.

Canonical YAML parsing and assembly stay outside `packages/domain`. The future
server-side adapter may assemble a ruleset from explicit reconstruction and
playable inputs, but it must surface unresolved fields rather than read
`research/catalog/` or silently cross provenance layers.

## Consequences

- The same state, rules, and command reproduce the same next state and events.
- Saved games include an RNG algorithm tag so a later algorithm can coexist with
  old replays instead of changing them retroactively.
- Location shuffling cannot change the physical meaning of dice destinations or
  attack ranges.
- A runnable match still needs an explicit point-to-slot mapping, victory rules,
  location/equipment effects, and hidden-information projection in later tasks.
