#!/usr/bin/env python3
from __future__ import annotations

import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = (
    "README.md",
    "AGENTS.md",
    "repos.yaml",
    "docs/ARCHITECTURE.md",
    "docs/BACKLOG.md",
    "docs/DECISIONS.md",
    "docs/status/current.yaml",
    "assets/inbox/README.md",
    "assets/inbox/IMPORTS.md",
)


def main() -> int:
    errors: list[str] = []
    for relative in REQUIRED:
        if not (ROOT / relative).exists():
            errors.append(f"missing required path: {relative}")

    try:
        repos = yaml.safe_load((ROOT / "repos.yaml").read_text(encoding="utf-8"))
        status = yaml.safe_load(
            (ROOT / "docs/status/current.yaml").read_text(encoding="utf-8")
        )
    except Exception as exc:
        errors.append(f"invalid YAML: {exc}")
        repos = status = None

    expected = {"project", "core", "server", "web"}
    if not isinstance(repos, dict) or set(repos.get("repositories", {})) != expected:
        errors.append("repos.yaml must name project, core, server, and web")
    if not isinstance(status, dict) or not status.get("current_focus", {}).get("task_id"):
        errors.append("current status must name a task")

    if errors:
        print("Project control-plane contract: FAIL")
        for error in errors:
            print(f"- {error}")
        return 1
    print("Project control-plane contract: PASS")
    print("- repository manifest and cross-repository status are present")
    print("- quarantined asset policy remains explicit")
    return 0


if __name__ == "__main__":
    sys.exit(main())
