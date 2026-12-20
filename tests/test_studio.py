import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest


ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import studio  # noqa: E402


class StudioTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name).resolve()
        self.git("init", "-q")
        for app in studio.APPS:
            target = self.root / "apps" / app
            (target / "projects").mkdir(parents=True)
            (target / "templates").mkdir()
            shutil.copyfile(ROOT / "apps" / app / "templates" / "brief.md", target / "templates" / "brief.md")
        self.post = self.root / "apps/musclemaxx/templates/posts/post-01"
        self.post.mkdir(parents=True)
        (self.post / "README.md").write_text("versioned source", encoding="utf-8")
        self.git("add", "apps/musclemaxx/templates/posts/post-01/README.md")

    def git(self, *args):
        return subprocess.run(["git", "-C", str(self.root), *args], check=True, capture_output=True)

    def test_create_brief_and_refuse_overwrite(self):
        path = studio.create_project(self.root, "potential-ai", "editorial-post")
        self.assertTrue((self.root / path / "README.md").exists())
        with self.assertRaisesRegex(ValueError, "already exists"):
            studio.create_project(self.root, "potential-ai", "editorial-post")

    def test_only_tracked_template_sources_are_copied(self):
        (self.post / "local-original.mp4").write_bytes(b"simulated binary")
        (self.post / ".env").write_text("local configuration", encoding="utf-8")
        path = studio.create_project(self.root, "musclemaxx", "warmup", 1)
        copied = self.root / path
        self.assertEqual((copied / "README.md").read_text(), "versioned source")
        self.assertTrue((copied / "brief.md").is_file())
        self.assertFalse((copied / ".env").exists())
        self.assertFalse((copied / "local-original.mp4").exists())

    def test_unsafe_post_is_rejected_and_failed_creation_is_removed(self):
        with self.assertRaises(ValueError):
            studio.create_project(self.root, "potential-ai", "post", 1)
        for slug in ("../escape", "CON", "bad--separator", "nul"):
            with self.subTest(slug=slug), self.assertRaises(ValueError):
                studio.create_project(self.root, "musclemaxx", slug)
        (self.post / "tracked.log").write_text("not a template source", encoding="utf-8")
        self.git("add", "apps/musclemaxx/templates/posts/post-01/tracked.log")
        with self.assertRaisesRegex(ValueError, "Unsafe"):
            studio.create_project(self.root, "musclemaxx", "must-not-exist", 1)
        self.assertFalse((self.root / "apps/musclemaxx/projects/must-not-exist").exists())

    def test_tracked_credentials_and_video_are_not_copied(self):
        for source in (".env.production", "local.key", "cut.MOV", "cut.WebM"):
            with self.subTest(source=source):
                (self.post / source).write_text("synthetic fixture only", encoding="utf-8")
                path = (self.post / source).relative_to(self.root).as_posix()
                self.git("add", "-f", path)
                with self.assertRaisesRegex(ValueError, "Unsafe"):
                    studio.create_project(self.root, "musclemaxx", "blocked", 1)
                self.assertFalse((self.root / "apps/musclemaxx/projects/blocked").exists())
                self.git("rm", "-f", path)

    def test_output_and_credentials_gate_keeps_editable_assets(self):
        for path in (
            "work/qa/manifest.json", "renders/final/report.json", "cache/record.json",
            "apps/potential-ai/exports/episode/verification.json",
            "apps/musclemaxx/inspiration/episode/private.txt", "misc/demo.MOV",
            "secret.PEM", "folder/.env.production", "bundle.part",
        ):
            with self.subTest(path=path):
                self.assertTrue(studio.forbidden_file(path))
        for path in (
            "apps/potential-ai/projects/episode/scene.mjs", ".env.example", ".env.worker.example",
            ".agents/skills/potential-ai-video-production/assets/soft-air-sweep.wav",
            "apps/musclemaxx/templates/posts/post-01/source/caption.woff2",
        ):
            with self.subTest(path=path):
                self.assertFalse(studio.forbidden_file(path))

    def test_catalog_cli_can_run_from_outside_repo(self):
        run = subprocess.run(
            [sys.executable, str(ROOT / "scripts/studio.py"), "catalog", "potential-ai", "--json"],
            cwd=self.root, check=True, text=True, capture_output=True,
        )
        [entry] = json.loads(run.stdout)["apps"]
        self.assertEqual(entry["id"], "potential-ai")
        self.assertIn("apps/potential-ai/projects/glowup-30-days", entry["projects"])
        self.assertTrue((ROOT / entry["workflows"]["new-video"]).is_file())
        self.assertTrue((ROOT / entry["workflows"]["threejs-day-series"]).is_file())
        self.assertTrue((ROOT / entry["workflows"]["marlon-animation"]).is_file())

    def test_musclemaxx_catalog_exposes_imported_workflows(self):
        run = subprocess.run(
            [sys.executable, str(ROOT / "scripts/studio.py"), "catalog", "musclemaxx", "--json"],
            cwd=self.root, check=True, text=True, capture_output=True,
        )
        [entry] = json.loads(run.stdout)["apps"]
        expected = {
            "get-fit-with-yeti": "getfitwithyeti-skill",
            "manga": "musclemaxx-manga",
            "physique": "musclemaxx-physique",
        }
        for route, skill in expected.items():
            with self.subTest(route=route):
                path = f".agents/skills/{skill}/SKILL.md"
                self.assertEqual(entry["workflows"][route], path)
                self.assertTrue((ROOT / path).is_file())


if __name__ == "__main__":
    unittest.main()
