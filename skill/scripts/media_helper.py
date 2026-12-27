#!/usr/bin/env python3
"""
media_helper.py — Utilitas lintas OS (Windows/macOS/Linux) untuk skill ui-slicing.
Subcommands:
  check      : Cek ketersediaan Python, Pillow, OpenCV, ffmpeg, ffprobe, Playwright.
  inspect    : Baca dimensi gambar atau metadata video.
  tile       : Potong screenshot full-page yang tinggi menjadi irisan dengan overlap untuk Vision AI.
  palette    : Ekstrak warna dominan dari gambar.
  scenes     : Ekstrak frame saat pergantian tampilan dari video (butuh ffmpeg).
  diff       : Hitung selisih visual antara gambar referensi dan hasil implementasi.
"""
import argparse
import os
import shutil
import subprocess
import sys


def cmd_check(_args):
    print("=== Preflight Check (ui-slicing) ===")
    print(f"Python     : {sys.version.split()[0]} ({sys.platform})")
    for mod in ("PIL", "cv2"):
        try:
            m = __import__(mod)
            ver = getattr(m, "__version__", "terpasang")
            print(f"{mod:10s} : OK ({ver})")
        except ImportError:
            print(f"{mod:10s} : TIDAK TERPASANG (opsional, gunakan fallback)")
    for bin_name in ("ffmpeg", "ffprobe", "npx"):
        path = shutil.which(bin_name)
        print(f"{bin_name:10s} : {'OK (' + path + ')' if path else 'TIDAK DITEMUKAN'}")


def cmd_inspect(args):
    path = args.input
    ext = os.path.splitext(path)[1].lower()
    if ext in (".mp4", ".mov", ".webm", ".mkv"):
        if not shutil.which("ffprobe"):
            print("ERROR: ffprobe tidak ditemukan. Gunakan fallback ekstraksi screenshot manual.")
            return 1
        cmd = [
            "ffprobe", "-v", "error", "-select_streams", "v:0",
            "-show_entries", "stream=width,height,r_frame_rate,duration",
            "-of", "default=nw=1", path,
        ]
        return subprocess.call(cmd)
    else:
        try:
            from PIL import Image
        except ImportError:
            print("ERROR: Pillow belum terpasang (pip install pillow).")
            return 1
        with Image.open(path) as im:
            w, h = im.size
            ratio = round(h / max(w, 1), 2)
            print(f"Berkas : {path}")
            print(f"Dimensi: {w} x {h} px (rasio tinggi/lebar = {ratio})")
            if ratio > 1.8:
                print("Saran  : Screenshot panjang terdeteksi -> jalankan subcommand 'tile' sebelum analisis visual.")
        return 0


def cmd_tile(args):
    try:
        from PIL import Image
    except ImportError:
        print("ERROR: Pillow belum terpasang (pip install pillow).")
        return 1

    os.makedirs(args.out, exist_ok=True)
    with Image.open(args.input) as im:
        w, h = im.size
        tile_h = args.height if args.height else int(w * 1.15)
        overlap = min(args.overlap, tile_h // 3)
        step = max(1, tile_h - overlap)

        y = 0
        idx = 1
        while y < h:
            bottom = min(h, y + tile_h)
            crop = im.crop((0, y, w, bottom))
            out_path = os.path.join(args.out, f"tile_{idx:02d}_y{y}-{bottom}.png")
            crop.save(out_path)
            print(f"Disimpan: {out_path} ({w}x{bottom - y})")
            if bottom >= h:
                break
            y += step
            idx += 1
    return 0


def cmd_palette(args):
    try:
        from PIL import Image
    except ImportError:
        print("ERROR: Pillow belum terpasang (pip install pillow).")
        return 1

    img = Image.open(args.input).convert("RGB")
    img.thumbnail((240, 240))
    q = img.quantize(colors=args.colors, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()[: args.colors * 3]
    counts = sorted(q.getcolors(), reverse=True)
    total = sum(c for c, _ in counts)
    for cnt, idx in counts:
        rgb = tuple(pal[idx * 3 : idx * 3 + 3])
        hexv = "#%02x%02x%02x" % rgb
        pct = round(100 * cnt / total, 1)
        print(f"{hexv}  {pct:5.1f}%  rgb{rgb}")
    return 0


def cmd_scenes(args):
    if not shutil.which("ffmpeg"):
        print("ERROR: ffmpeg tidak ditemukan.")
        return 1
    os.makedirs(args.out, exist_ok=True)
    first_frame = os.path.join(args.out, "scene_0000_start.png")
    subprocess.run(["ffmpeg", "-y", "-i", args.input, "-frames:v", "1", first_frame], check=False)
    pattern = os.path.join(args.out, "scene_%04d.png")
    cmd = [
        "ffmpeg", "-y", "-i", args.input,
        "-vf", f"select='gt(scene,{args.threshold})'",
        "-fps_mode", "vfr", pattern,
    ]
    return subprocess.call(cmd)


def cmd_diff(args):
    try:
        from PIL import Image, ImageChops
    except ImportError:
        print("ERROR: Pillow belum terpasang (pip install pillow).")
        return 1

    ref = Image.open(args.ref).convert("RGB")
    res = Image.open(args.result).convert("RGB").resize(ref.size)
    diff = ImageChops.difference(ref, res)
    px = diff.convert("L").tobytes()
    mean_diff = round(sum(px) / len(px), 2)
    diff.save(args.out)
    print(f"Area beda       : {diff.getbbox()}")
    print(f"Rata-rata diff  : {mean_diff} (0 = identik, 255 = kebalikan total)")
    print(f"Peta selisih    : {args.out}")
    return 0


def main():
    parser = argparse.ArgumentParser(description="Media helper lintas OS untuk ui-slicing")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_check = sub.add_parser("check")
    p_check.set_defaults(func=cmd_check)

    p_ins = sub.add_parser("inspect")
    p_ins.add_argument("input")
    p_ins.set_defaults(func=cmd_inspect)

    p_tile = sub.add_parser("tile")
    p_tile.add_argument("input")
    p_tile.add_argument("--out", default=".slice_tmp/tiles")
    p_tile.add_argument("--height", type=int, default=0, help="Tinggi tiap potongan (default 1.15x lebar)")
    p_tile.add_argument("--overlap", type=int, default=120)
    p_tile.set_defaults(func=cmd_tile)

    p_pal = sub.add_parser("palette")
    p_pal.add_argument("input")
    p_pal.add_argument("--colors", type=int, default=8)
    p_pal.set_defaults(func=cmd_palette)

    p_sc = sub.add_parser("scenes")
    p_sc.add_argument("input")
    p_sc.add_argument("--out", default=".slice_tmp/scenes")
    p_sc.add_argument("--threshold", type=float, default=0.3)
    p_sc.set_defaults(func=cmd_scenes)

    p_df = sub.add_parser("diff")
    p_df.add_argument("ref")
    p_df.add_argument("result")
    p_df.add_argument("--out", default=".slice_tmp/diff.png")
    p_df.set_defaults(func=cmd_diff)

    args = parser.parse_args()
    return args.func(args) or 0


if __name__ == "__main__":
    sys.exit(main())
