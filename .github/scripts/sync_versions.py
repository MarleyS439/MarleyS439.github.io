#!/usr/bin/env python3
"""Sync app versions displayed in index.html and app.js with latest GitHub releases."""

from __future__ import annotations

import json
import os
import re
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
INDEX_HTML = ROOT / "index.html"
APP_JS = ROOT / "app.js"

# Maps app key (prefix of <key>Sub) to GitHub repository name under MarleyS439.
APPS = {
    "octano": "octano",
    "ktune": "ktune",
    "ktasks": "ktasks",
    "koin": "koin",
    "kchat": "kchat",
    "kllm": "kllm",
    "krest": "krest",
    "kdock": "kdock",
    "ksharepreview": "ksharepreview",
    "konstela": "konstela",
}

SEMVER_RE = re.compile(r"^v?(\d+\.\d+\.\d+(?:[-+.\w]*)?)$")


def fetch_latest_version(repo: str, token: str | None) -> str | None:
    """Return normalized 'vX.Y.Z' from the latest GitHub release, or None if unavailable."""
    url = f"https://api.github.com/repos/MarleyS439/{repo}/releases/latest"
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "marleys439-hub-sync",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError):
        return None
    tag = str(data.get("tag_name") or "").strip()
    match = SEMVER_RE.match(tag)
    return f"v{match.group(1)}" if match else None


def replace_version(text: str, key: str, version: str, is_html: bool) -> tuple[str, bool]:
    """Update '<key>Sub' version in index.html or app.js, returning (new_text, changed)."""
    if is_html:
        pattern = re.compile(
            rf'(data-i18n="{re.escape(key)}Sub">[^<]*?·\s*)v\d+\.\d+\.\d+(?:[-+.\w]*)?(</span>)'
        )
    else:
        pattern = re.compile(
            rf'(\b{re.escape(key)}Sub:\s*"[^"]*?·\s*)v\d+\.\d+\.\d+(?:[-+.\w]*)?(")'
        )
    updated, count = pattern.subn(rf"\g<1>{version}\g<2>", text)
    return updated, bool(count and updated != text)


def main() -> int:
    token = os.environ.get("GITHUB_TOKEN") or None
    html = INDEX_HTML.read_text(encoding="utf-8")
    js = APP_JS.read_text(encoding="utf-8")
    changed_apps: list[str] = []

    for key, repo in APPS.items():
        latest = fetch_latest_version(repo, token)
        if not latest:
            continue
        html, h_changed = replace_version(html, key, latest, is_html=True)
        js, j_changed = replace_version(js, key, latest, is_html=False)
        if h_changed or j_changed:
            changed_apps.append(f"{repo}={latest}")

    if changed_apps:
        INDEX_HTML.write_text(html, encoding="utf-8")
        APP_JS.write_text(js, encoding="utf-8")
        print("Updated:", ", ".join(changed_apps))
    else:
        print("All app versions are already up to date.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
