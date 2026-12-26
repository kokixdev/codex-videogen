import json
import math
from pathlib import Path
import sys
import unittest

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT/"scripts"))
import components as c
import preview as p
import verify_export as q


class MotionTests(unittest.TestCase):
    def test_contact_is_solved_not_scaled(self):
        a,b=(0,0),(4,1)
        e=c.arm_joint(a,b,3,2)
        self.assertAlmostEqual(math.dist(a,e),3)
        self.assertAlmostEqual(math.dist(e,b),2)
        self.assertGreater(e[1],0)
        with self.assertRaises(ValueError):
            c.arm_joint(a,(6,0),3,2)

    def test_hermite_ends_and_velocities(self):
        f=lambda t:c.hermite(t,2,10,30,-1,3)
        dt=1e-5
        self.assertEqual((f(0),f(2)),(10,30))
        self.assertAlmostEqual((f(dt)-f(0))/dt,-1,places=3)
        self.assertAlmostEqual((f(2)-f(2-dt))/dt,3,places=3)

    def test_actual_trace_midpoint_equal_length(self):
        _, pos=c.trace([(0,0),(4,0),(4,6)],.5)
        self.assertEqual(pos,(4,1))

    def test_single_clock_drives_arc_and_roll(self):
        s=c.dial("clock",100,100,25,15,30)
        self.assertIn('stroke-dasharray="50 100"',s)
        self.assertIn('>0:15<',s)
        self.assertIn('>0:16<',s)
        self.assertIn('clip-path="url(#clock-roller)"',s)

    def test_sweat_is_at_birth_anchor_and_then_gone(self):
        e=c.Droplet(1,1,10,30,2,3)
        anchor=lambda t:(100*t,40)
        self.assertEqual(c.sweat(.99,anchor,[e]),"")
        mid=c.sweat(1.5,anchor,[e])
        self.assertIn('cx="107"',mid)
        self.assertEqual(c.sweat(2.01,anchor,[e]),"")

    def test_reject_bad_and_foreign_svg(self):
        wrap=lambda inner:f'<svg xmlns="{c.NS}">{inner}</svg>'
        for bad in ['<image href="data:image/png;base64,AA"/>','<script/>','<foreignObject/>',
                    '<use href="http://unsafe.invalid/svg"/>','<use href="#missing"/>',
                    '<rect style="fill:url(https://unsafe.invalid)"/>','<path onclick="bad"/>',
                    '<path fill="url(#p) url(https://unsafe.invalid)"/>','<path id="p"/><path id="p"/>',
                    '<text xmlns="https://unsafe.invalid">name</text>']:
            with self.subTest(bad=bad),self.assertRaises(ValueError):
                c.validate_svg(wrap(bad))
        with self.assertRaises(ValueError):
            c.validate_svg('<!DOCTYPE svg><svg xmlns="'+c.NS+'"/>')

    def test_clip_and_focus_stay_local(self):
        inner=c.clipped_fill("q","M0 0 L1 1 Z","M0 0 L2 1 Z")+c.focus_label("f","<unsafe>",10,20,3)
        self.assertEqual(c.validate_svg(f'<svg xmlns="{c.NS}">{inner}</svg>')["raster_embeds"],0)
        self.assertIn("&lt;unsafe&gt;",inner)

    def test_audio_levels_are_diagnostics_not_fabricated(self):
        self.assertEqual(q.pcm_levels([0.0,0.0]),{"peak_dbfs":"-inf","rms_dbfs":"-inf"})
        self.assertAlmostEqual(q.pcm_levels([.25,-.25])["rms_dbfs"],-12.0411998)
        self.assertEqual(len(q.float_pcm(bytes(8))),2)

    def test_spec_preserves_exact_frames_and_join(self):
        d=json.loads((ROOT/"templates"/"episode.fixture.json").read_text())
        duration=p.validate_spec(d)
        self.assertEqual(duration,4)
        self.assertAlmostEqual(p.seam_report(duration,d["master_fps"])["pose_endpoint_error_source_px"],0,places=5)
        n=d["master_fps"]*int(duration)
        frames=[p.stage_svg(k/d["master_fps"],float(duration)) for k in [0,1,n-1]]
        self.assertEqual(len(set(frames)),3)
        with self.assertRaises(ValueError):
            d["beats"][1]["cues"][0]["frame"]=49
            p.validate_spec(d)


if __name__ == "__main__":
    unittest.main()
