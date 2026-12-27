#!/usr/bin/env python3
"""
lint_design.py (v2) — Validator untuk design.md.
Memeriksa:
1. Keberadaan bagian wajib.
2. Pemisahan namespace token Light vs Dark (tidak saling menimpa).
3. Validasi warna modern: #RGB, #RRGGBB, #RRGGBBAA, rgb()/rgba(), hsl()/hsla(), oklch().
4. Rasio kontras WCAG 2.1 (termasuk alpha compositing di atas warna latar).
5. Token var(--...) yang dirujuk namun belum didefinisikan.
6. Sinkronisasi 1-ke-1 antara tabel Bagian 5 dan blok tokens.css di Bagian 12.1.
7. Deteksi sisa placeholder belum diisi ([nama...], ..., YYYY-MM-DD).

Pemakaian:
  python scripts/lint_design.py design.md
  python scripts/lint_design.py design.md --allow-placeholders   (untuk uji template mentah)
"""
import argparse
import math
import re
import sys

REQUIRED_SECTIONS = [
    "Cara memakai",
    "Ringkasan dan provenance",
    "Karakter dan prinsip",
    "Layout",
    "Design tokens",
    "Komponen",
    "Motion",
    "Aksesibilitas",
    "Implementasi",
    "Diamati vs Diasumsikan",
    "Changelog",
]


def clamp01(x: float) -> float:
    return max(0.0, min(1.0, x))


def hsl_to_rgb(h_deg: float, s: float, l: float):
    h = (h_deg % 360.0) / 360.0
    if s == 0:
        return (l, l, l)
    q = l * (1 + s) if l < 0.5 else l + s - l * s
    p = 2 * l - q

    def hue2rgb(t):
        if t < 0:
            t += 1
        if t > 1:
            t -= 1
        if t < 1 / 6:
            return p + (q - p) * 6 * t
        if t < 1 / 2:
            return q
        if t < 2 / 3:
            return p + (q - p) * (2 / 3 - t) * 6
        return p

    return (hue2rgb(h + 1 / 3), hue2rgb(h), hue2rgb(h - 1 / 3))


def linear_to_srgb(c: float) -> float:
    c = clamp01(c)
    return 12.92 * c if c <= 0.0031308 else 1.055 * (c ** (1 / 2.4)) - 0.055


def oklch_to_srgb(L: float, C: float, h_deg: float):
    h_rad = math.radians(h_deg)
    a = C * math.cos(h_rad)
    b = C * math.sin(h_rad)

    l_ = L + 0.3963377774 * a + 0.2158037573 * b
    m_ = L - 0.1055613458 * a - 0.0638541728 * b
    s_ = L - 0.0894841775 * a - 1.2914855480 * b

    l3 = l_ ** 3
    m3 = m_ ** 3
    s3 = s_ ** 3

    r_lin = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3
    g_lin = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3
    b_lin = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3

    return (linear_to_srgb(r_lin), linear_to_srgb(g_lin), linear_to_srgb(b_lin))


def parse_alpha(tok: str) -> float:
    tok = tok.strip()
    if tok.endswith("%"):
        return clamp01(float(tok[:-1]) / 100.0)
    return clamp01(float(tok))


def parse_color(val: str):
    """Parse #RGB/#RRGGBB/#RRGGBBAA, rgb()/rgba(), hsl()/hsla(), oklch().
    Returns (r, g, b, a) in 0..1 range, or None if not a valid color."""
    s = val.strip().lower()

    # Hex
    if s.startswith("#"):
        h = s[1:]
        if not re.fullmatch(r"[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8}", h):
            return None
        if len(h) in (3, 4):
            h = "".join(c * 2 for c in h)
        r = int(h[0:2], 16) / 255.0
        g = int(h[2:4], 16) / 255.0
        b = int(h[4:6], 16) / 255.0
        a = int(h[6:8], 16) / 255.0 if len(h) == 8 else 1.0
        return (r, g, b, a)

    # rgb / rgba
    m = re.fullmatch(r"rgba?\(([^)]+)\)", s)
    if m:
        body = m.group(1).strip()
        alpha = 1.0
        if "/" in body:
            left, right = body.split("/", 1)
            alpha = parse_alpha(right)
            parts = [p for p in re.split(r"[\s,]+", left.strip()) if p]
        else:
            parts = [p for p in re.split(r"[\s,]+", body) if p]
            if len(parts) == 4:
                alpha = parse_alpha(parts[3])
                parts = parts[:3]
        if len(parts) != 3:
            return None
        rgb = []
        for p in parts:
            if p.endswith("%"):
                rgb.append(clamp01(float(p[:-1]) / 100.0))
            else:
                rgb.append(clamp01(float(p) / 255.0))
        return (rgb[0], rgb[1], rgb[2], alpha)

    # hsl / hsla
    m = re.fullmatch(r"hsla?\(([^)]+)\)", s)
    if m:
        body = m.group(1).strip()
        alpha = 1.0
        if "/" in body:
            left, right = body.split("/", 1)
            alpha = parse_alpha(right)
            parts = [p for p in re.split(r"[\s,]+", left.strip()) if p]
        else:
            parts = [p for p in re.split(r"[\s,]+", body) if p]
            if len(parts) == 4:
                alpha = parse_alpha(parts[3])
                parts = parts[:3]
        if len(parts) != 3:
            return None
        h_str = parts[0].replace("deg", "")
        h = float(h_str)
        sat = float(parts[1].rstrip("%")) / 100.0
        lig = float(parts[2].rstrip("%")) / 100.0
        r, g, b = hsl_to_rgb(h, clamp01(sat), clamp01(lig))
        return (r, g, b, alpha)

    # oklch(L C H [/ A])
    m = re.fullmatch(r"oklch\(([^)]+)\)", s)
    if m:
        body = m.group(1).strip()
        alpha = 1.0
        if "/" in body:
            left, right = body.split("/", 1)
            alpha = parse_alpha(right)
            parts = [p for p in re.split(r"[\s,]+", left.strip()) if p]
        else:
            parts = [p for p in re.split(r"[\s,]+", body) if p]
        if len(parts) != 3:
            return None
        L = float(parts[0].rstrip("%")) / 100.0 if parts[0].endswith("%") else float(parts[0])
        C = float(parts[1])
        H = float(parts[2].replace("deg", ""))
        r, g, b = oklch_to_srgb(L, C, H)
        return (r, g, b, alpha)

    return None


def composite_over(fg, bg):
    """Alpha composite fg RGBA over opaque bg RGBA."""
    fr, fg_c, fb, fa = fg
    br, bg_c, bb, _ = bg
    return (
        fr * fa + br * (1 - fa),
        fg_c * fa + bg_c * (1 - fa),
        fb * fa + bb * (1 - fa),
        1.0,
    )


def rel_luminance(rgba) -> float:
    def lin(v):
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b, _ = rgba
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)


def contrast_ratio(fg_rgba, bg_rgba) -> float:
    if fg_rgba[3] < 1.0:
        fg_rgba = composite_over(fg_rgba, bg_rgba)
    l1 = rel_luminance(fg_rgba)
    l2 = rel_luminance(bg_rgba)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def extract_table_tokens(text: str):
    """Parse tokens from markdown tables, splitting Light/base vs Dark theme by heading context."""
    tokens_light = {}
    tokens_dark = {}
    current_theme = "light"
    in_code_block = False

    for line in text.splitlines():
        if line.strip().startswith("```"):
            in_code_block = not in_code_block
            continue
        if in_code_block:
            continue

        hm = re.match(r"^#{1,4}\s+(.*)$", line)
        if hm:
            heading = hm.group(1).lower()
            if "dark" in heading or "gelap" in heading:
                current_theme = "dark"
            elif "5." in heading or "light" in heading or "terang" in heading:
                current_theme = "light"
            continue

        tm = re.match(r"^\|\s*`(--[\w-]+)`\s*\|\s*`([^`]+)`", line)
        if tm:
            name, val = tm.group(1).strip(), tm.group(2).strip()
            if val.startswith("--"):
                continue  # baris pasangan kontras
            if current_theme == "dark":
                tokens_dark[name] = val
            else:
                tokens_light[name] = val

    return tokens_light, tokens_dark


def extract_tokens_css_block(text: str):
    """Extract CSS custom properties from section 12.1 tokens.css code block."""
    m = re.search(r"###\s+12\.1[^\n]*\n[\s\S]*?```css\s*\n([\s\S]*?)```", text)
    if not m:
        return None, None
    css = m.group(1)

    def parse_decls(block_body: str):
        out = {}
        for dm in re.finditer(r"(--[\w-]+)\s*:\s*([^;]+);", block_body):
            out[dm.group(1).strip()] = dm.group(2).strip()
        return out

    css_light = {}
    css_dark = {}

    # Find :root blocks
    for bm in re.finditer(r":root\s*\{([^}]*)\}", css, re.S):
        css_light.update(parse_decls(bm.group(1)))

    # Find dark theme blocks ([data-theme="dark"] or .dark)
    for bm in re.finditer(r'(?:\[data-theme=["\']dark["\']\]|\.dark)\s*\{([^}]*)\}', css, re.S):
        css_dark.update(parse_decls(bm.group(1)))

    return css_light, css_dark


def check_placeholders(text: str):
    """Find unfilled template placeholders outside code blocks."""
    issues = []
    in_code = False
    patterns = [
        (r"YYYY-MM-DD", "Tanggal placeholder 'YYYY-MM-DD' belum diganti"),
        (r"\[nama-proyek\]|\[Nama Proyek\]", "Nama proyek placeholder belum diganti"),
        (r"\[wireframe\]", "Placeholder '[wireframe]' belum diganti"),
        (r"\|\s*\.\.\.\s*\|", "Sel tabel masih berisi '...'"),
        (r":\s*\.\.\.\s*$", "Field masih berisi '...'"),
        (r"\[(?:Mis\.|Nama|Siapa|Daftar|Pola|Prinsip|Satu|Jelaskan|Catat)[^\]]+\](?!\()", "Teks placeholder '[...]' belum diganti"),
    ]
    for idx, line in enumerate(text.splitlines(), 1):
        if line.strip().startswith("```"):
            in_code = not in_code
            continue
        if in_code:
            continue
        for pat, msg in patterns:
            if re.search(pat, line):
                issues.append(f"Baris {idx}: {msg}")
    return issues


def main():
    parser = argparse.ArgumentParser(description="Lint design.md v2")
    parser.add_argument("path", help="Path ke berkas design.md")
    parser.add_argument(
        "--allow-placeholders",
        action="store_true",
        help="Ubah sisa placeholder menjadi peringatan (berguna untuk mengetes template mentah)",
    )
    args = parser.parse_args()

    try:
        text = open(args.path, encoding="utf-8").read()
    except OSError as exc:
        print(f"ERROR: Gagal membuka berkas: {exc}")
        return 1

    errors, warns = [], []

    # 1. Bagian wajib
    heads = re.findall(r"^#{1,4}\s+(.*)$", text, re.M)
    for req in REQUIRED_SECTIONS:
        if not any(req.lower() in h.lower() for h in heads):
            errors.append(f"Bagian wajib tidak ditemukan: '{req}'")

    # 2. Ekstrak token Light & Dark terpisah
    tokens_light, tokens_dark = extract_table_tokens(text)
    all_defined_names = set(tokens_light) | set(tokens_dark)

    # 3. Validasi warna di semua token --color-*
    for theme_name, tdict in (("light", tokens_light), ("dark", tokens_dark)):
        for name, val in tdict.items():
            if name.startswith("--color"):
                if parse_color(val) is None:
                    errors.append(f"Format warna tidak valid ({theme_name}) di {name}: {val}")

    # 4. Token var(--...) yang dirujuk tapi belum terdefinisi
    used = set(re.findall(r"var\((--[\w-]+)\)", text))
    for u in sorted(used - all_defined_names):
        errors.append(f"Token dipakai via var() tapi tidak didefinisikan di Bagian 5: {u}")

    # 5. Validasi pasangan kontras (format baru 5 kolom: | tema | `fg` | `bg` | ukuran | min |
    #    dan tetap kompatibel dengan format lama 4 kolom: | `fg` | `bg` | ukuran | min |)
    pairs_v2 = re.findall(
        r"^\|\s*(light|dark)\s*\|\s*`(--[\w-]+)`\s*\|\s*`(--[\w-]+)`\s*\|\s*([^|]+)\|\s*([\d.]+)\s*\|",
        text,
        re.M | re.I,
    )
    pairs_v1 = re.findall(
        r"^\|\s*`(--[\w-]+)`\s*\|\s*`(--[\w-]+)`\s*\|\s*([^|]+)\|\s*([\d.]+)\s*\|",
        text,
        re.M,
    )

    contrast_rows = [(t.lower(), fg, bg, sz.strip(), float(mn)) for t, fg, bg, sz, mn in pairs_v2]
    contrast_rows += [("light", fg, bg, sz.strip(), float(mn)) for fg, bg, sz, mn in pairs_v1]

    if not contrast_rows:
        warns.append("Tidak ditemukan tabel 'Pasangan kontras'.")
    else:
        for theme, fg, bg, size, mn in contrast_rows:
            palette = {**tokens_light, **tokens_dark} if theme == "dark" else tokens_light
            if fg not in palette or bg not in palette:
                errors.append(f"Pasangan kontras ({theme}) merujuk token tak dikenal: {fg} / {bg}")
                continue
            fg_rgba = parse_color(palette[fg])
            bg_rgba = parse_color(palette[bg])
            if fg_rgba is None or bg_rgba is None:
                errors.append(f"Tidak bisa mem-parse warna untuk kontras ({theme}): {fg} / {bg}")
                continue
            r = contrast_ratio(fg_rgba, bg_rgba)
            status = "OK   " if r >= mn else "GAGAL"
            print(f"[{status}] ({theme:5s}) {fg} di atas {bg}: {r:.2f}:1 (min {mn})")
            if r < mn:
                errors.append(f"Kontras ({theme}) {fg}/{bg} = {r:.2f}:1 < {mn}")

    # 6. Sinkronisasi Bagian 5 vs Bagian 12.1 tokens.css
    css_light, css_dark = extract_tokens_css_block(text)
    if css_light is None:
        errors.append("Blok kode CSS pada Bagian 12.1 (`tokens.css`) tidak ditemukan.")
    else:
        for k, v in tokens_light.items():
            if k not in css_light:
                errors.append(f"Token Light ada di Bagian 5 tapi hilang di 12.1 tokens.css: {k}")
            elif css_light[k] != v:
                errors.append(f"Nilai tidak sinkron (Light) untuk {k}: tabel='{v}' vs css='{css_light[k]}'")
        for k in css_light:
            if k not in tokens_light:
                errors.append(f"Token ada di 12.1 :root tapi belum ada di tabel Bagian 5: {k}")

        if tokens_dark:
            if not css_dark:
                errors.append("Bagian 5.1b (Dark) terisi, tetapi blok [data-theme=\"dark\"] di 12.1 tidak ditemukan.")
            else:
                for k, v in tokens_dark.items():
                    if k not in css_dark:
                        errors.append(f"Token Dark ada di Bagian 5.1b tapi hilang di 12.1: {k}")
                    elif css_dark[k] != v:
                        errors.append(f"Nilai tidak sinkron (Dark) untuk {k}: tabel='{v}' vs css='{css_dark[k]}'")
                for k in css_dark:
                    if k not in tokens_dark:
                        errors.append(f"Token ada di 12.1 dark block tapi belum ada di tabel Bagian 5.1b: {k}")

    # 7. Cek sisa placeholder
    ph_issues = check_placeholders(text)
    for issue in ph_issues:
        if args.allow_placeholders:
            warns.append(f"[Placeholder] {issue}")
        else:
            errors.append(f"[Placeholder] {issue}")

    # Info PERLU KONFIRMASI
    n_conf = len(re.findall(r"PERLU KONFIRMASI", text))
    if n_conf:
        print(f"Info: 'PERLU KONFIRMASI' muncul {n_conf}x — pastikan semua terdata di Bagian 15.")

    for w in warns:
        print("PERINGATAN:", w)
    for e in errors:
        print("ERROR:", e)

    print(
        f"Ringkasan -> Token Light: {len(tokens_light)} | Token Dark: {len(tokens_dark)} | "
        f"Error: {len(errors)} | Peringatan: {len(warns)}"
    )
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
