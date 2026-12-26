#!/usr/bin/env python3
"""Independently evaluate SVG states and stream the generic fixture to a small MP4."""
import argparse
import ctypes as c
from ctypes.util import find_library
import json
from pathlib import Path
import shutil
import subprocess
import sys

from preview import stage_svg, validate_spec

P, I, N, V = c.c_void_p, c.c_int, c.c_size_t, None


def bind(lib, name, result, args):
    f = getattr(lib, name)
    f.restype, f.argtypes = result, args
    return f


def load(name):
    p = find_library(name)
    if p is None:
        raise RuntimeError("Missing installed native library "+name)
    return c.CDLL(p)


class View(c.Structure):
    _fields_ = [("x",c.c_double),("y",c.c_double),("width",c.c_double),("height",c.c_double)]


class Raster:
    def __init__(self,w,h):
        if sys.byteorder != "little":
            raise RuntimeError("Fixture raw pixels are tested on little-endian Cairo")
        ca, rs, go, gl = (load(n) for n in ("cairo","rsvg-2","gobject-2.0","glib-2.0"))
        self.create = bind(rs,"rsvg_handle_new_from_data",P,[P,N,c.POINTER(P)])
        self.draw = bind(rs,"rsvg_handle_render_document",I,[P,P,c.POINTER(View),c.POINTER(P)])
        self.release_svg = bind(go,"g_object_unref",V,[P])
        self.free_error = bind(gl,"g_error_free",V,[P])
        self.surface = bind(ca,"cairo_image_surface_create",P,[I,I,I])(1,w,h)
        self.context = bind(ca,"cairo_create",P,[P])(self.surface)
        self.dispose = bind(ca,"cairo_destroy",V,[P])
        self.dispose_surface = bind(ca,"cairo_surface_destroy",V,[P])
        self.flush = bind(ca,"cairo_surface_flush",V,[P])
        self.clear = bind(ca,"cairo_set_source_rgb",V,[P,c.c_double,c.c_double,c.c_double])
        self.paint = bind(ca,"cairo_paint",V,[P])
        self.data = bind(ca,"cairo_image_surface_get_data",P,[P])
        stride = bind(ca,"cairo_image_surface_get_stride",I,[P])(self.surface)
        if stride != w*4:
            self.close()
            raise RuntimeError("Unexpected Cairo pixel stride")
        self.view, self.length = View(0,0,w,h),w*h*4

    def draw_svg(self,svg):
        raw=svg.encode("utf-8")
        b=c.create_string_buffer(raw)
        err=P()
        handle=self.create(b,len(raw),c.byref(err))
        if not handle:
            if err:
                self.free_error(err)
            raise ValueError("SVG parser rejected generated fixture")
        try:
            self.clear(self.context,0,0,0)
            self.paint(self.context)
            if not self.draw(handle,self.context,c.byref(self.view),c.byref(err)):
                if err:
                    self.free_error(err)
                raise RuntimeError("Native SVG rasterization failed")
            self.flush(self.surface)
            return c.string_at(self.data(self.surface),self.length)
        finally:
            self.release_svg(handle)

    def close(self):
        self.dispose(self.context)
        self.dispose_surface(self.surface)


def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("spec",type=Path)
    ap.add_argument("output",type=Path)
    ap.add_argument("--width",type=int,default=270)
    ap.add_argument("--min-free-mib",type=int,default=512)
    a=ap.parse_args()
    data=json.loads(a.spec.read_text(encoding="utf-8"))
    dur=validate_spec(data)
    if data.get("fixture")!="vector-motion-demo" or data.get("voice")!="silent":
        ap.error("this renderer is for the original silent fixture only")
    if not 90<=a.width<=1080 or (a.width*16)%9 or a.width%2 or a.min_free_mib<512:
        ap.error("pick an even 9:16 raster width (e.g. 270, 540 or 1080) and a safe disk floor")
    if a.output.suffix.lower()!=".mp4" or a.output.exists() or not a.output.parent.is_dir():
        ap.error("pick a new .mp4 in an existing output directory")
    fps=data["master_fps"]; n=int(fps*dur)
    if n>2400:
        ap.error("the fixture is intentionally bounded to 2400 frames")
    w,h=a.width,a.width*16//9
    def check_free():
        if shutil.disk_usage(a.output.parent).free<a.min_free_mib*1024**2:
            raise RuntimeError("insufficient disk headroom; retain existing output")
    check_free()
    raster=Raster(w,h)
    cmd=["ffmpeg","-v","error","-nostdin","-n","-f","rawvideo","-pixel_format","bgr0",
         "-video_size",f"{w}x{h}","-framerate",str(fps),"-i","pipe:0","-an","-c:v","libx264",
         "-pix_fmt","yuv420p","-color_primaries","bt709","-color_trc","bt709","-colorspace","bt709",
         "-crf","17","-preset","fast","-threads","2","-movflags","+faststart",str(a.output)]
    try:
        with subprocess.Popen(cmd, stdin=subprocess.PIPE) as writer:
            try:
                for i in range(n):
                    if i%fps==0:
                        check_free()
                    writer.stdin.write(raster.draw_svg(stage_svg(i/fps,float(dur))))
            except BaseException:
                writer.kill()
                raise
            finally:
                writer.stdin.close()
            if writer.wait()!=0:
                raise RuntimeError("FFmpeg did not finish; do not deliver partial output")
    finally:
        raster.close()
    print(json.dumps({"fixture_only":True,"frames":n,"fps":fps,"native_size":[w,h],
                      "duration":str(dur),"bytes":a.output.stat().st_size},indent=2))


if __name__=="__main__":
    main()
