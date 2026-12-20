import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest
import wave
import zipfile

ROOT = Path(__file__).resolve().parents[1]
MOTION = ROOT / ".agents/skills/motion-kit"
MAPS = ROOT / ".agents/skills/zeshflow-maps/studio"
NODE = shutil.which("node")


def node_cmd(*args, **kwargs):
    return subprocess.run([NODE, *args], capture_output=True, text=True, check=True, timeout=30, **kwargs)


@unittest.skipUnless(NODE, "Node.js is not installed")
class MotionKitTests(unittest.TestCase):
    def test_copy_only_setup_preserves_source_and_existing_project_files(self):
        with tempfile.TemporaryDirectory(prefix="motion-copy-") as tmp:
            target = Path(tmp) / "project"
            first = node_cmd(MOTION / "scripts/setup.mjs", target)
            self.assertIn("No packages or browser downloaded", first.stdout)
            for child in ("inputs", "output", "work"):
                self.assertTrue((target / child).is_dir())
            self.assertFalse((target / "studio/node_modules").exists())
            self.assertIn("/inputs/*", (target / ".gitignore").read_text())
            readme = target / "studio/public/README.txt"
            readme.write_text("owner edit", encoding="utf-8")
            node_cmd(MOTION / "scripts/setup.mjs", target)
            self.assertEqual(readme.read_text(encoding="utf-8"), "owner edit")
            lock = target / "studio/package-lock.json"
            self.assertEqual(lock.read_bytes(), (MOTION / "studio/package-lock.json").read_bytes())

    def test_zip_exports_codex_skill_and_leaves_existing_file_alone(self):
        with tempfile.TemporaryDirectory(prefix="motion-package-") as tmp:
            node_cmd(MOTION / "scripts/package.mjs", "--out=" + tmp)
            target = Path(tmp) / "Motion Kit.zip"
            previous = target.read_bytes()
            with zipfile.ZipFile(target) as bundle:
                names = set(bundle.namelist())
                self.assertIsNone(bundle.testzip())
                self.assertIn("AGENTS.md", names)
                self.assertIn(".gitignore", names)
                self.assertIn("START HERE.md", names)
                self.assertIn(".agents/skills/motion-kit/SKILL.md", names)
                self.assertIn(".agents/skills/motion-kit/studio/package-lock.json", names)
                self.assertFalse(any(name.startswith(".claude/") or name.endswith((".mp4", ".wav")) for name in names))
            with self.assertRaises(subprocess.CalledProcessError):
                node_cmd(MOTION / "scripts/package.mjs", "--out=" + tmp)
            self.assertEqual(previous, target.read_bytes())

    def test_locked_package_does_not_change_licence_or_require_remote_accounts(self):
        manifest = json.loads((MOTION / "studio/package.json").read_text())
        lock = json.loads((MOTION / "studio/package-lock.json").read_text())
        self.assertTrue(manifest["private"])
        self.assertEqual(manifest["license"], "UNLICENSED")
        self.assertEqual(manifest["dependencies"], lock["packages"][""]["dependencies"])
        self.assertTrue(all(item.get("resolved", "").startswith("https://registry.npmjs.org/")
                            for item in lock["packages"].values() if item.get("resolved")))
        self.assertNotIn("loadFont", (MOTION / "studio/src/kit/fonts.js").read_text())


class ZeshflowTests(unittest.TestCase):
    def test_bundled_sources_include_exact_natural_earth_and_three(self):
        from hashlib import sha1
        for relative, original in [("geo.json", "9d99f26dc470fcdbd08b062c813005acbdf73ccb"),
                                   ("vendor/three.min.js", "b14f47c0908bab15e890b468d53bb07db0be3a18")]:
            data = (MAPS / relative).read_bytes()
            self.assertEqual(sha1(f"blob {len(data)}".encode() + bytes([0]) + data).hexdigest(), original)
        self.assertIn("2010-2021 three.js authors", (MAPS / "vendor/three.LICENSE").read_text())
        self.assertFalse((MAPS / "fetch_tiles.py").exists())

    @unittest.skipUnless(NODE, "Node.js is not installed")
    def test_loopback_scene_reads_only_documented_local_files(self):
        script = """
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const { openLocalScene } = await import(pathToFileURL(process.argv[1]));
const scene = await openLocalScene(process.argv[2]);
try {
  const page = await fetch(scene.url);
  assert.equal(page.status, 200);
  assert.ok((await page.text()).includes("offline_map.js"));
  assert.match(page.headers.get("content-security-policy"), /default-src 'none'/);
  const geo = await (await fetch(new URL("geo.json", scene.url))).json();
  assert.equal(geo.features.length, 242);
  assert.equal((await fetch(new URL("assets/broll.jpg", scene.url))).status, 204);
  assert.equal((await fetch(new URL("not-a-scene-resource.txt", scene.url))).status, 404);
} finally { await scene.close(); }
"""
        node_cmd("--input-type=module", "-e", script, MAPS / "local_scene.mjs", MAPS / "geo_studio.html")

    def test_audio_can_make_local_score_without_narration_service(self):
        from importlib.util import find_spec
        if not shutil.which("ffmpeg") or not (find_spec("numpy") and find_spec("scipy")):
            self.skipTest("Optional audio tools unavailable")
        with tempfile.TemporaryDirectory(prefix="zesh-audio-") as tmp:
            target = Path(tmp) / "score.wav"
            cmd = [sys.executable, "-B", str(MAPS / "mix_audio.py"), "--duration", "1", "--out", str(target)]
            subprocess.run(cmd, text=True, capture_output=True, check=True, timeout=45,
                           env={**os.environ, "OPENBLAS_NUM_THREADS": "1", "OMP_NUM_THREADS": "1"})
            with wave.open(str(target), "rb") as audio:
                self.assertEqual((audio.getnchannels(), audio.getframerate(), audio.getnframes()), (2, 48000, 48000))
                self.assertTrue(any(audio.readframes(48000)))
