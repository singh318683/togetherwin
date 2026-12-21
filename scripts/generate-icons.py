#!/usr/bin/env python3
"""Generate TogetherWin PWA PNG icons without third-party image libraries."""

from __future__ import annotations

import math
import struct
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "public" / "icons"


def write_png(path: Path, width: int, height: int, pixels: bytes) -> None:
    def chunk(tag: bytes, data: bytes) -> bytes:
        return (
            struct.pack(">I", len(data))
            + tag
            + data
            + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
        )

    raw = b"".join(b"\x00" + pixels[y * width * 4 : (y + 1) * width * 4] for y in range(height))
    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    path.write_bytes(
        b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    )


def blend(dst: tuple[int, int, int, int], src: tuple[int, int, int, int]) -> tuple[int, int, int, int]:
    sr, sg, sb, sa = src
    dr, dg, db, da = dst
    alpha = sa / 255
    out_a = sa + da * (1 - alpha)
    if out_a == 0:
        return (0, 0, 0, 0)
    return (
        int((sr * sa + dr * da * (1 - alpha)) / out_a),
        int((sg * sa + dg * da * (1 - alpha)) / out_a),
        int((sb * sa + db * da * (1 - alpha)) / out_a),
        int(out_a),
    )


def draw_icon(size: int) -> bytes:
    pixels = [(0, 0, 0, 0)] * (size * size)
    radius = size * 0.28
    forest = (24, 68, 55, 255)
    coral = (224, 122, 95, 255)
    amber = (233, 180, 76, 255)
    mint = (216, 243, 220, 255)

    def set_px(x: int, y: int, color: tuple[int, int, int, int]) -> None:
        if 0 <= x < size and 0 <= y < size:
            pixels[y * size + x] = blend(pixels[y * size + x], color)

    for y in range(size):
        for x in range(size):
            dx = min(x, size - 1 - x)
            dy = min(y, size - 1 - y)
            inside = dx >= radius or dy >= radius or (radius - dx) ** 2 + (radius - dy) ** 2 <= radius**2
            if inside:
                pixels[y * size + x] = forest

    def fill_circle(cx: float, cy: float, r: float, color: tuple[int, int, int, int]) -> None:
        min_x = max(0, int(cx - r - 1))
        max_x = min(size - 1, int(cx + r + 1))
        min_y = max(0, int(cy - r - 1))
        max_y = min(size - 1, int(cy + r + 1))
        for y in range(min_y, max_y + 1):
            for x in range(min_x, max_x + 1):
                dist = math.hypot(x + 0.5 - cx, y + 0.5 - cy)
                if dist <= r:
                    set_px(x, y, color)

    fill_circle(size * 0.40, size * 0.46, size * 0.18, coral)
    fill_circle(size * 0.60, size * 0.46, size * 0.18, amber)

    # Soft leaf under the two circles.
    for y in range(size):
        for x in range(size):
            nx = (x + 0.5) / size
            ny = (y + 0.5) / size
            leaf = ((nx - 0.50) / 0.22) ** 2 + ((ny - 0.70) / 0.12) ** 2
            if leaf <= 1 and ny > 0.58:
                set_px(x, y, mint)

    packed = bytearray()
    for pixel in pixels:
        packed.extend(pixel)
    return bytes(packed)


def main() -> None:
    ROOT.mkdir(parents=True, exist_ok=True)
    for name, size in (("icon-192.png", 192), ("icon-512.png", 512), ("apple-touch-icon.png", 180)):
        write_png(ROOT / name, size, size, draw_icon(size))
        print(f"wrote {ROOT / name}")


if __name__ == "__main__":
    main()
