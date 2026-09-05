# Multirepo product architecture

Status: accepted migration baseline.

First playable implementation: [ADR-0011](decisions/0006-demo-stack.md), [run the Demo](DEMO.md).

React 19 + TypeScript + Vite 8 renders the PWA board. Node.js 24 LTS is the CI/deployment baseline;
the demo uses node:http and in-memory sessions. HTTP commands carry demoVersion, gameId and revision.
Pure core owns rule resolution and bots; the browser receives an explicit observer projection.
WebSocket, database and matchmaking selection is deferred until real multiplayer work.

```text
touranki-core
  domain + protocol + canonical data + provenance
       | released versioned packages
       +-------------------+
       v                   v
touranki-server       touranki-web
authoritative state   observer UI + PWA
       \                   /
        +-- versioned API -+

touranki-project = roadmap, decisions, integration versions, handoff
```

The product is PWA-first. The browser client is installable and caches only its public application shell. Complete game state, secrets, randomness, and rule resolution remain server-authoritative. Offline multiplayer is not implied by PWA installation.

Electron is no longer a required release layer. Its validated prototype remains recoverable from the pre-migration history; a native shell may return only for a demonstrated capability gap.

Repositories communicate through released semantic package versions and a versioned network protocol. They do not import sibling working trees, Git branches, or `research/catalog/`. Cross-repository changes land core first, then consumer dependency updates, then integration acceptance recorded here.
