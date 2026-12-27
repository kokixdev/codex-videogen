import hashlib
import json
from pathlib import Path
import re
import struct
import unittest
from urllib.parse import unquote, urlsplit
import zlib


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
MANIFEST = ASSETS / "musclemaxx-app-icon.provenance.json"
ICON = ASSETS / "musclemaxx-app-icon.png"


def paeth(left, up, upper_left):
    guess = left + up - upper_left
    values = (left, up, upper_left)
    return min(values, key=lambda value: abs(guess - value))


def png_alpha_rows(data):
    """Decode the alpha plane of a non-interlaced 8-bit RGBA PNG."""
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError("Expected a PNG")
    width, height, *mode = struct.unpack_from(">IIBBBBB", data, 16)
    if data[12:16] != b"IHDR" or mode != [8, 6, 0, 0, 0]:
        raise ValueError("Expected an 8-bit RGBA PNG without interlace")
    if not (0 < width <= 1024 and 0 < height <= 1024):
        raise ValueError("Unexpected icon dimensions")
    offset = 8
    payloads = []
    while offset < len(data):
        size = struct.unpack_from(">I", data, offset)[0]
        if data[offset + 4 : offset + 8] == b"IDAT":
            payloads.append(data[offset + 8 : offset + 8 + size])
        offset += size + 12
    stride = width * 4 + 1
    samples = zlib.decompress(b"".join(payloads))
    if len(samples) != stride * height:
        raise ValueError("Unexpected PNG scanlines")
    previous = bytearray(width)
    for offset in range(0, len(samples), stride):
        mode = samples[offset]
        if mode > 4:
            raise ValueError("Unknown PNG filter")
        alpha = bytearray(width)
        for x in range(width):
            left = alpha[x - 1] if x else 0
            up = previous[x]
            upper_left = previous[x - 1] if x else 0
            prediction = (0, left, up, (left + up) // 2, paeth(left, up, upper_left))[mode]
            alpha[x] = (samples[offset + 4 + 4 * x] + prediction) % 256
        yield alpha
        previous = alpha


class SkillBundleTests(unittest.TestCase):
    def test_public_asset_is_only_the_authorized_brand_mark(self):
        self.assertEqual({p.name for p in ASSETS.iterdir()}, {ICON.name, MANIFEST.name})
        manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
        self.assertEqual(manifest["file"], ICON.name)
        self.assertEqual(manifest["app_store_id"], "6767927728")
        self.assertEqual(manifest["usage"], "phone-screen-only")
        self.assertEqual(urlsplit(manifest["public_listing"]).hostname, "apps.apple.com")
        self.assertTrue(urlsplit(manifest["public_listing"]).path.endswith("/id6767927728"))
        self.assertEqual(urlsplit(manifest["source_artwork"]).hostname, "is1-ssl.mzstatic.com")
        self.assertEqual(hashlib.sha256(ICON.read_bytes()).hexdigest(), manifest["sha256"])

    def test_brand_mark_has_transparent_exterior_and_opaque_subject(self):
        manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
        rows = list(png_alpha_rows(ICON.read_bytes()))
        self.assertEqual([len(rows[0]), len(rows)], manifest["dimensions"])
        alpha = b"".join(rows)
        self.assertEqual(alpha.count(0), manifest["transparent_pixels"])
        self.assertEqual(alpha.count(255), manifest["opaque_pixels"])
        self.assertGreater(alpha.count(0), len(alpha) // 10)
        self.assertGreater(alpha.count(255), len(alpha) // 10)
        self.assertTrue(all(value == 0 for value in (rows[0][0], rows[0][-1], rows[-1][0], rows[-1][-1])))

    def test_local_guide_links_are_resolvable(self):
        guides = [ROOT / "SKILL.md", *ROOT.glob("references/*.md"), ROOT / "templates/README.md"]
        for page in guides:
            for link in re.findall(r"\]\(([^)\s]+)\)", page.read_text(encoding="utf-8")):
                url = urlsplit(link)
                if url.scheme or url.netloc:
                    continue
                target = (page.parent / unquote(url.path)).resolve() if url.path else page
                with self.subTest(page=page.name, link=link):
                    self.assertTrue(target.is_relative_to(ROOT.parent))
                    self.assertTrue(target.is_file())
                    if url.fragment and target.suffix == ".md":
                        headings = re.findall(r"^#+ (.*)$", target.read_text(encoding="utf-8"), re.MULTILINE)
                        anchors = {re.sub(r"[^\w-]", "", heading.lower().replace(" ", "-")) for heading in headings}
                        self.assertIn(url.fragment, anchors)


if __name__ == "__main__":
    unittest.main()
