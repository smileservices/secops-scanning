#!/usr/bin/env python3
"""Validate the SECOPS tool catalogue.

Checks:
- every tools/**/*.md has the required frontmatter keys;
- ``id`` is ``tool-<slug>`` and matches the filename;
- the ``runbook`` path resolves relative to the tool file;
- ``status`` is a known value;
- every tool file has a row in catalogue.md and every catalogue link resolves.

Exit code 1 on any problem.
"""
from __future__ import annotations

import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CATALOGUE_DIR = os.path.join(ROOT, "_DOCS", "01-catalogue")
TOOLS_DIR = os.path.join(CATALOGUE_DIR, "tools")
CATALOGUE = os.path.join(CATALOGUE_DIR, "catalogue.md")

REQUIRED = [
    "id", "name", "capability", "tenable_equivalent", "licence",
    "self_hosted", "intrusive", "install", "version_tested",
    "runbook", "script", "status", "updated",
]
STATUSES = {"proposed", "verified", "stale", "dropped"}


def parse_frontmatter(text: str) -> dict[str, str] | None:
    if not text.startswith("---\n"):
        return None
    end = text.find("\n---", 4)
    if end == -1:
        return None
    data: dict[str, str] = {}
    for line in text[4:end].splitlines():
        if not line.strip() or line.lstrip().startswith("#") or ":" not in line:
            continue
        key, value = line.split(":", 1)
        data[key.strip()] = value.strip().strip('"')
    return data


def main() -> int:
    errors: list[str] = []

    tool_files = sorted(
        os.path.join(dp, f)
        for dp, _, fs in os.walk(TOOLS_DIR)
        for f in fs
        if f.endswith(".md")
    )
    if not tool_files:
        errors.append("no tool files found under _DOCS/01-catalogue/tools")

    for path in tool_files:
        rel = os.path.relpath(path, ROOT)
        text = open(path, encoding="utf-8").read()
        fm = parse_frontmatter(text)
        if fm is None:
            errors.append(f"{rel}: missing frontmatter")
            continue
        for key in REQUIRED:
            if key not in fm:
                errors.append(f"{rel}: missing frontmatter key '{key}'")
        slug = os.path.splitext(os.path.basename(path))[0]
        if fm.get("id") != f"tool-{slug}":
            errors.append(f"{rel}: id is '{fm.get('id')}', expected 'tool-{slug}'")
        runbook = fm.get("runbook", "")
        if runbook:
            target = os.path.normpath(
                os.path.join(os.path.dirname(path), runbook)
            )
            if not os.path.exists(target):
                errors.append(f"{rel}: runbook does not exist: {runbook}")
        if fm.get("status") not in STATUSES:
            errors.append(f"{rel}: invalid status '{fm.get('status')}'")

    if os.path.exists(CATALOGUE):
        cat_text = open(CATALOGUE, encoding="utf-8").read()
        linked: set[str] = set()
        for match in re.finditer(r"\]\((tools/[^)#]+\.md)\)", cat_text):
            target = os.path.normpath(
                os.path.join(CATALOGUE_DIR, match.group(1))
            )
            linked.add(target)
            if not os.path.exists(target):
                errors.append(
                    f"catalogue.md: link does not resolve: {match.group(1)}"
                )
        for path in tool_files:
            if os.path.normpath(path) not in linked:
                errors.append(
                    "catalogue.md: missing row for "
                    + os.path.relpath(path, CATALOGUE_DIR)
                )
    else:
        errors.append("catalogue.md is missing")

    if errors:
        print(f"FAIL: {len(errors)} problem(s)")
        for error in errors:
            print(f"  - {error}")
        return 1

    print(f"OK: {len(tool_files)} tools, frontmatter and links valid")
    return 0


if __name__ == "__main__":
    sys.exit(main())
