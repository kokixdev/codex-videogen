#!/usr/bin/env python3
"""Offline entry point for the two Codex Video Studio app workspaces."""

import argparse
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
APPS = {
    "musclemaxx": {
        "name": "MuscleMaxx",
        "workflows": {
            "new-video": "musclemaxx-video",
            "match-a-post": "musclemaxx-video-production",
            "stickman": "musclemaxx-stickman",
            "split-screen": "musclemaxx-weight-progression",
            "get-fit-with-yeti": "getfitwithyeti-skill",
            "get-fit-with-bluemaxx": "getfitwithbluemaxx",
            "manga": "musclemaxx-manga",
            "physique": "musclemaxx-physique",
        },
    },
    "potential-ai": {
        "name": "Potential AI",
        "workflows": {
            "new-video": "potential-ai-video-production",
            "rankings": "potential-ai-ranking-video-generator",
            "face-analysis": "celebrity-face-analysis-video",
            "slides": "potential-ai-slideshow-generator",
            "threejs-day-series": "threejs-day-series",
            "marlon-script": "glowup-script-generator",
            "marlon-animation": "glowup-animation-engine",
        },
    },
}
SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*\Z")
FORBIDDEN_SUFFIXES = {
    ".mp4", ".mov", ".mkv", ".webm", ".avi", ".m4v",
    ".log", ".pyc", ".pyo", ".part", ".pem", ".key", ".pfx", ".p12",
}
LOCAL_TOP_LEVEL_DIRS = {"work", "renders", "cache"}
WINDOWS_RESERVED = {"con", "prn", "aux", "nul", *(f"com{n}" for n in range(1, 10)), *(f"lpt{n}" for n in range(1, 10))}
GUIDES = (
    "README.md",
    "AGENTS.md",
    "docs/layout-migration.md",
    "apps/musclemaxx/README.md",
    "apps/potential-ai/README.md",
    "apps/potential-ai/projects/glowup-30-days/README.md",
    "remotion/README.md",
    "remotion/legacy/README.md",
    ".agents/skills/codex-videogen/SKILL.md",
    ".agents/skills/threejs-day-series/SKILL.md",
    ".agents/skills/threejs-day-series/references/workflow.md",
    "engine/day-series-webgl/README.md",
    ".agents/skills/musclemaxx-video-production/references/asset-map.md",
    ".agents/skills/musclemaxx-weight-progression/SKILL.md",
    ".agents/skills/getfitwithyeti-skill/SKILL.md",
    ".agents/skills/getfitwithbluemaxx/SKILL.md",
    ".agents/skills/getfitwithbluemaxx/references/production.md",
    ".agents/skills/musclemaxx-manga/SKILL.md",
    ".agents/skills/musclemaxx-physique/SKILL.md",
    ".agents/skills/musclemaxx-manga/references/formats.md",
    ".agents/skills/paper-collage-film/SKILL.md",
    ".agents/skills/paper-collage-film/references/production.md",
    ".agents/skills/paper-collage-film/references/scene-schema.md",
)
LINK = re.compile(r"!?\[[^\]\n]+\]\(([^\s)]+)(?:\s+[^)]*)?\)")


def git(root, *args, check=True):
    return subprocess.run(
        ["git", "-C", str(root), *args], stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=check
    )


def tracked(root, scope=None):
    args = ["ls-files", "-z"]
    if scope:
        args.extend(["--", scope])
    return [os.fsdecode(p) for p in git(root, *args).stdout.split(b"\0") if p]


def app_catalog(root, app):
    directory = root / "apps" / app
    projects = sorted(
        p.relative_to(root).as_posix() for p in directory.joinpath("projects").iterdir()
        if p.is_dir() and not p.is_symlink() and SLUG.fullmatch(p.name)
    )
    templates = sorted(
        p.parent.relative_to(root).as_posix() for p in directory.glob("templates/posts/post-*/README.md")
    )
    return {
        "id": app,
        "name": APPS[app]["name"],
        "readme": f"apps/{app}/README.md",
        "projects_dir": f"apps/{app}/projects",
        "projects": projects,
        "templates": templates,
        "local_exports": f"apps/{app}/exports",
        "workflows": {
            workflow: f".agents/skills/{skill}/SKILL.md"
            for workflow, skill in APPS[app]["workflows"].items()
        },
        "remotion_entry": "remotion/src/index.ts",
        "remotion_registry": "remotion/src/Root.tsx",
    }


def forbidden_file(path):
    # The caller supplies a repository-relative path from the Git index.
    *folders, name = path.lower().split("/")
    if name == "latest_bundle.txt" or Path(name).suffix in FORBIDDEN_SUFFIXES:
        return True
    if name == ".env" or (name.startswith(".env.") and not name.endswith(".example")):
        return True
    return bool(folders) and (
        folders[0] in LOCAL_TOP_LEVEL_DIRS
        or (len(folders) >= 3 and folders[0] == "apps" and folders[2] in {"exports", "inspiration"})
    )


def copy_post(root, post, destination):
    source = root / f"apps/musclemaxx/templates/posts/post-{post:02}"
    scope = source.relative_to(root).as_posix() + "/"
    files = tracked(root, scope)
    if not files:
        raise ValueError(f"Post {post} has no tracked template source.")
    for item in files:
        file = root / item
        rel = file.relative_to(source)
        if forbidden_file(item) or not file.is_file() or file.resolve() != file:
            raise ValueError(f"Unsafe or missing template file: {rel}")
        target = destination / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(file, target)


def create_project(root, app, slug, post=None):
    if len(slug) > 64 or not SLUG.fullmatch(slug) or slug in WINDOWS_RESERVED:
        raise ValueError("Use up to 64 lowercase letters, digits and hyphens for the project name.")
    if post is not None and (app != "musclemaxx" or not 1 <= post <= 22):
        raise ValueError("--from-post is for MuscleMaxx templates 1–22.")
    parent = root / "apps" / app / "projects"
    if not parent.is_dir() or parent.resolve() != parent:
        raise ValueError("Project directory missing or redirected.")
    destination = parent / slug
    try:
        destination.mkdir()
    except FileExistsError:
        raise ValueError(f"Project already exists: {destination.relative_to(root)}") from None
    try:
        brief = root / "apps" / app / "templates" / "brief.md"
        if post is None:
            shutil.copyfile(brief, destination / "README.md")
        else:
            copy_post(root, post, destination)
            shutil.copyfile(brief, destination / "brief.md")
    except (OSError, ValueError, subprocess.CalledProcessError):
        shutil.rmtree(destination)
        raise
    return destination.relative_to(root).as_posix()


def check(root):
    issues = []
    for item in tracked(root):
        if forbidden_file(item):
            issues.append(f"generated or machine-specific file tracked: {item}")
    for app in APPS:
        index = app_catalog(root, app)
        for path in [index["readme"], index["projects_dir"], *index["workflows"].values()]:
            if not (root / path).exists():
                issues.append(f"Missing app entry point: {path}")
    for n in range(1, 23):
        template = root / f"apps/musclemaxx/templates/posts/post-{n:02}"
        for required in ["README.md", "source/package.json", "source/package-lock.json", "source/render.mjs"]:
            if not (template / required).is_file():
                issues.append(f"Missing Post {n} template file: {required}")
    for doc in GUIDES:
        page = root / doc
        if not page.is_file():
            issues.append(f"Missing guide: {doc}")
            continue
        for link in LINK.findall(page.read_text(encoding="utf-8")):
            target = urlsplit(link)
            if target.scheme or target.netloc or not target.path:
                continue
            path = (page.parent / unquote(target.path)).resolve()
            if not path.is_relative_to(root) or not path.exists():
                issues.append(f"Broken local link in {doc}: {link}")
    for path in [
        "demo.Mp4", "demo.MOV", "demo.WebM", "render.LOG", "work/sample/frame.png", "renders/preview.jpg",
        "apps/musclemaxx/exports/delivery.txt", "apps/potential-ai/inspiration/reference.txt",
        "remotion/latest_bundle.txt",
    ]:
        if git(root, "check-ignore", "-q", "--no-index", "--", path, check=False).returncode:
            issues.append(f"Output or local input is not ignored: {path}")
    print("\n".join(issues) if issues else "Studio check passed: both app indexes, 22 templates, guide links, and generated-file exclusions.")
    return int(bool(issues))


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="action", required=True)
    catalog = commands.add_parser("catalog", help="List an app's project and skill entry points")
    catalog.add_argument("app", choices=APPS, nargs="?")
    catalog.add_argument("--json", action="store_true")
    new = commands.add_parser("new", help="Scaffold a new editable project without overwriting existing files")
    new.add_argument("app", choices=APPS)
    new.add_argument("slug")
    new.add_argument("--from-post", type=int)
    commands.add_parser("check", help="Verify the repo layout and generated-file exclusions")
    args = parser.parse_args(argv)
    try:
        if args.action == "catalog":
            apps = [app_catalog(ROOT, app) for app in ([args.app] if args.app else APPS)]
            if args.json:
                print(json.dumps({"apps": apps}, indent=2))
            else:
                for app in apps:
                    print(f"{app['name']} ({app['id']}): {app['readme']}")
                    for name, path in app["workflows"].items():
                        print(f"  {name}: {path}")
            return 0
        if args.action == "new":
            print(create_project(ROOT, args.app, args.slug, args.from_post))
            return 0
        return check(ROOT)
    except (ValueError, OSError, subprocess.CalledProcessError) as exc:
        print(f"studio: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
