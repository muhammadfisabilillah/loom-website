"""Generate static Open Graph PNGs (1200x630) for Loom pages.

Run from the repo root:  python scripts/generate-og.py
Output: public/og/<slug>.png — brand palette matches src/styles/global.css.
Uses only Pillow (already available in most dev environments).
"""
from __future__ import annotations

import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
BG = (12, 15, 20)        # --bg #0c0f14
SURFACE = (18, 22, 30)   # --surface #12161e
BORDER = (36, 43, 56)    # --border #242b38
TEXT = (230, 235, 244)   # --text #e6ebf4
MUTED = (138, 147, 166)  # --muted #8a93a6
ACCENT = (122, 162, 247)  # --accent #7aa2f7
ACCENT2 = (158, 206, 106)  # --accent-2 #9ece6a

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og"

FONT_DIR = Path("C:/Windows/Fonts")


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    for candidate in (FONT_DIR / name,):
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size)
    return ImageFont.load_default(size=size)


def wrap(draw: ImageDraw.ImageDraw, text: str, fnt, max_width: int) -> list[str]:
    words, lines, current = text.split(), [], ""
    for word in words:
        trial = f"{current} {word}".strip()
        if draw.textlength(trial, font=fnt) <= max_width:
            current = trial
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def render(slug: str, eyebrow: str, title: str, subtitle: str) -> None:
    img = Image.new("RGB", (W, H), BG)
    # subtle vertical gradient
    for y in range(H):
        t = y / H
        img.putpixel((0, y), tuple(int(BG[i] + (SURFACE[i] - BG[i]) * t * 0.6) for i in range(3)))
    grad = Image.new("RGB", (W, H), BG)
    gp = grad.load()
    for y in range(H):
        t = y / H
        row = tuple(int(BG[i] + (SURFACE[i] - BG[i]) * t * 0.6) for i in range(3))
        for x in (0,):
            gp[x, y] = row
    # stretch single column into full gradient cheaply
    col = grad.crop((0, 0, 1, H)).resize((W, H))
    img = col.copy()
    draw = ImageDraw.Draw(img, "RGBA")

    # decorative graph on the right side (deterministic per slug)
    rng = random.Random(sum(ord(c) for c in slug))
    nodes = []
    for _ in range(16):
        nodes.append((rng.uniform(720, 1160), rng.uniform(60, 570), rng.uniform(3, 8)))
    for i, (x1, y1, _) in enumerate(nodes):
        for x2, y2, _ in nodes[i + 1:]:
            d = math.hypot(x1 - x2, y1 - y2)
            if d < 230:
                alpha = int(90 * (1 - d / 230))
                draw.line([(x1, y1), (x2, y2)], fill=ACCENT + (alpha,), width=2)
    for i, (x, y, r) in enumerate(nodes):
        color = ACCENT2 if i % 6 == 0 else ACCENT
        draw.ellipse([x - r, y - r, x + r, y + r], fill=color + (220,))

    # frame border
    draw.rectangle([24, 24, W - 24, H - 24], outline=BORDER, width=2)

    f_eye = font("consola.ttf", 30)
    f_title = font("segoeuib.ttf", 62)
    f_sub = font("segoeui.ttf", 32)
    f_foot = font("consola.ttf", 26)

    draw.text((84, 96), f"/ {eyebrow.upper()}", font=f_eye, fill=ACCENT)
    y = 160
    for line in wrap(draw, title, f_title, 640)[:3]:
        draw.text((84, y), line, font=f_title, fill=TEXT)
        y += 76
    y += 10
    for line in wrap(draw, subtitle, f_sub, 620)[:2]:
        draw.text((84, y), line, font=f_sub, fill=MUTED)
        y += 46

    draw.text((84, H - 110), "LOOM", font=f_foot, fill=TEXT)
    draw.text((84 + draw.textlength("LOOM  ", font=f_foot), H - 110),
              "v0.4.0 · loom-context-graph · local-first", font=f_foot, fill=MUTED)

    OUT.mkdir(parents=True, exist_ok=True)
    img.save(OUT / f"{slug}.png", optimize=True)
    print(f"wrote public/og/{slug}.png")


PAGES = [
    ("home", "Context graph for coding agents",
     "Give coding agents a map of your project",
     "Files, symbols, notes and memories — connected, fresh, and retrievable over MCP."),
    ("docs", "Documentation",
     "Loom documentation",
     "Quickstart, CLI reference, concepts, MCP, troubleshooting and FAQ."),
    ("quickstart", "Quickstart",
     "Set up Loom in your project",
     "pip install loom-context-graph · loom setup · loom doctor"),
    ("cli", "CLI reference",
     "Every loom command",
     "Verified against Loom 0.4.0 — flags, examples, team sync."),
    ("changelog", "Changelog",
     "Release history",
     "0.4.0 · 0.3.0 · 0.2.0 — phases, dates and PyPI links."),
    ("roadmap", "Roadmap",
     "Phases 1–6 shipped",
     "Phase 7 (verticals & monetization) is up next — not yet available."),
    ("showcase", "Showcase",
     "Real workflows, no testimonials",
     "Commands you can run today on the shipped 0.4.0 CLI."),
]

if __name__ == "__main__":
    for slug, eyebrow, title, subtitle in PAGES:
        render(slug, eyebrow, title, subtitle)
