#!/usr/bin/env python3
"""Dry-run-first removal of superseded QA checkpoint images from one episode."""
from __future__ import annotations

import argparse
from pathlib import Path


def candidates_for(project: Path, skill_root: Path) -> list[Path]:
    project = project.expanduser().resolve()
    allowed_root = skill_root.resolve()
    if project.parent != allowed_root:
        raise ValueError(f"Project must be a direct child of {allowed_root}")
    verification = project / "verification"
    if not verification.is_dir():
        raise ValueError(f"No verification folder found in {project}")
    matches = set(verification.glob("alignment-frame-[0-9][0-9][0-9].png"))
    matches.update(verification.glob("alignment-frame-sheet-[0-9].jpg"))
    feature_preview = verification / "feature-alignment-final.jpg"
    if feature_preview.is_file():
        matches.add(feature_preview)
    return sorted(matches)


def main() -> int:
    skill_root = Path(__file__).resolve().parents[2]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--project",
        type=Path,
        default=skill_root / "Post 1",
        help="Episode folder directly inside celebrity-face-analysis (default: Post 1)",
    )
    parser.add_argument(
        "--delete",
        action="store_true",
        help="Delete allowlisted superseded checkpoint files (default is dry-run)",
    )
    args = parser.parse_args()
    try:
        candidates = candidates_for(args.project, skill_root)
    except ValueError as exc:
        parser.error(str(exc))
    action = "Deleting" if args.delete else "Would delete"
    for path in candidates:
        print(f"{action}: {path}")
    if args.delete:
        for path in candidates:
            path.unlink()
    print(f"{len(candidates)} candidate file(s). " + ("Removed." if args.delete else "Dry run only; no files changed."))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
