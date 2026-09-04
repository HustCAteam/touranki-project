# Product architecture

Status: ARCH-001 implementation baseline.

## Chosen stack

- Workspace: pnpm monorepo with one lockfile.
- Language: strict TypeScript for domain, protocol, server and reusable UI.
- UI: React 19 with Vite 8.
- Desktop: Electron 44, using the same built UI as the browser client.
- Prototype authority service: Node HTTP with no framework dependency. WebSocket rooms are deferred to `NET-001`.
- Packaging direction: Electron Forge, built and signed on native Windows, macOS and Linux CI runners.

Versions are pinned in package manifests and the lockfile. The selection was checked on 2026-09-05 against the official Vite and Electron documentation and current npm package metadata.

Dependency install scripts are deny-by-default under pnpm. Only Electron and esbuild are named in `pnpm-workspace.yaml`; Electron 44 uses an explicit `pnpm setup:desktop` runtime download. The current stable Electron pin is the only minimum-release-age exception recorded by the generated workspace policy.

## Dependency direction

```text
packages/domain        deterministic domain boundary; no DOM, network, Electron or research catalog
packages/protocol      versioned public DTOs and runtime guards
apps/server            authoritative state owner; depends on domain + protocol
apps/web               browser UI; depends on protocol, never on server internals
apps/desktop           Electron shell; loads the web UI and exposes a tiny read-only bridge
```

Forbidden directions are checked by `scripts/check_repo.py`.

`packages/domain` exposes a pure `reduceGame(state, command, rules)` boundary.
Its versioned RNG state is part of each JSON-serializable game snapshot. Physical
movement and attack topology use board-slot IDs, while shuffled tiles retain
separate location IDs. Canonical YAML loading and unresolved rule completion are
adapter responsibilities outside the domain package; there is no implicit data
fallback.

## Authority and hidden information

The backend is the only owner of complete state, secrets, random draws and rule resolution. Clients submit commands and receive player-specific projections. A renderer never receives an unrevealed role merely to hide it with CSS.

The protocol begins with a small `/api/system` handshake. Gameplay transport will add versioned command envelopes, monotonic operation IDs, player projections and reconnect snapshots in `NET-001`. The domain engine must remain deterministic so a seed plus accepted command log can reproduce a game for tests and dispute diagnosis.

## Browser and Electron

Development uses one Vite UI at `http://127.0.0.1:5173`. A normal browser and the Electron renderer both load it and call the same relative `/api` endpoints. The Vite dev proxy forwards those calls to the independent authority service.

Electron responsibilities are deliberately narrow:

- create and manage native windows;
- expose only immutable platform/version metadata through preload;
- deny renderer permission requests, new windows and unexpected navigation;
- keep `nodeIntegration` off, `contextIsolation` on and renderer sandboxing on.

Production must package local UI assets and serve them through an application protocol rather than weakening renderer security. Remote game traffic must use HTTPS/WSS. The prototype intentionally does not claim production packaging or signing is complete.

## Distribution strategy

Electron's official documentation recommends Electron Forge for packaging and publishing. `APP-001` will add Forge only when the UI/game slice exists, avoiding premature installer configuration.

- Windows artifacts are built and signed on a Windows runner.
- macOS artifacts are built, signed and notarized on a macOS runner.
- Linux artifacts are built on Linux, initially targeting a broadly usable archive plus one package format.
- Release jobs consume the same tested Web build; they do not rebuild game rules inside the desktop package.

Exact installer formats, signing identities, update channel and hosting remain release decisions rather than hidden assumptions.

## Official references

- [Electron process model](https://www.electronjs.org/docs/latest/tutorial/process-model)
- [Electron security checklist](https://www.electronjs.org/docs/latest/tutorial/security)
- [Electron context isolation](https://www.electronjs.org/docs/latest/tutorial/context-isolation)
- [Electron Forge overview](https://www.electronjs.org/docs/latest/tutorial/forge-overview)
- [Vite getting started and Node requirements](https://vite.dev/guide/)
- [Vite production builds](https://vite.dev/guide/build)
- [pnpm workspaces](https://pnpm.io/workspaces)
