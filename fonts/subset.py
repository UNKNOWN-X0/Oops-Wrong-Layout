#!/usr/bin/env python3
"""Rebuild the bundled fonts in this folder from the Google Fonts sources.

Not a build step: the .woff2 files are committed and the site serves them as
they are. Run this only to change which characters or weights ship.

    python3 -m venv .venv && .venv/bin/pip install fonttools brotli
    .venv/bin/python fonts/subset.py <folder with the source .ttf files>

Sources (SIL OFL 1.1): https://github.com/google/fonts/tree/main/ofl/
publicsans, martianmono, notosansthai, notosansjp, notosanshebrew, notosans
(Greek only), notosansarabic, notosansdevanagari, notosanssc (four characters), notosanskr.
Each variable font is cut to the weights the pages use (the same weights the
old Google Fonts link asked for) and to whole script blocks, so any text a
person types in a supported layout renders in the bundled face.
"""
import io
import pathlib
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

LATIN = "U+0020-007E,U+00A0-024F,U+2010-2027,U+2030-205E,U+20AC,U+2116,U+2122,U+2190-2193,U+25CC"
FONTS = [
    # source file, output, weight range, wdth pin, unicode ranges (also the CSS unicode-range)
    ("PublicSans[wght].ttf", "public-sans.woff2", (400, 700), None, LATIN),
    ("MartianMono[wdth,wght].ttf", "martian-mono.woff2", (400, 500), 100, LATIN + ",U+0400-04FF,U+20B4"),
    ("NotoSansThai[wdth,wght].ttf", "noto-sans-thai.woff2", (400, 500), 100, "U+0E00-0E7F,U+25CC"),
    ("NotoSansHebrew[wdth,wght].ttf", "noto-sans-hebrew.woff2", (400, 500), 100, "U+0590-05FF,U+FB1D-FB4F,U+25CC"),
    ("NotoSans[wdth,wght].ttf", "noto-sans-greek.woff2", (400, 500), 100, "U+0370-03FF"),
    ("NotoSansArabic[wdth,wght].ttf", "noto-sans-arabic.woff2", (400, 500), 100, "U+0600-06FF,U+200C-200D,U+25CC,U+FB50-FDFF,U+FE70-FEFF"),
    ("NotoSansDevanagari[wdth,wght].ttf", "noto-sans-devanagari.woff2", (400, 500), 100, "U+0900-097F,U+200C-200D,U+25CC"),
    # kana and CJK punctuation
    # the 2,965 JIS X 0208 level-1 kanji (covers the Jōyō list), its own lazily loaded file
    ("NotoSansJP[wght].ttf", "noto-sans-jp-kanji.woff2", (400, 500), None, "@kanji"),
    # Hangul: the 2,350 KS X 1001 syllables plus the compatibility jamo the keys type
    ("NotoSansKR[wght].ttf", "noto-sans-kr.woff2", (400, 500), None, "@hangul"),
    # the four simplified hanzi in the Romaji page notes (妈 麻 马 骂): Chinese, so Noto Sans SC
    ("NotoSansSC[wght].ttf", "noto-sans-sc.woff2", (400, 500), None, "U+5988,U+9A6C,U+9A82,U+9EBB"),
    ("NotoSansJP[wght].ttf", "noto-sans-jp.woff2", (400, 500), None, "U+3000-303F,U+3040-30FF,U+FF01-FF60"),
]


def jis_level1_kanji():
    """Kanji in rows 16-47 of JIS X 0208 (level 1), read from Python's EUC-JP codec."""
    out = []
    for code in range(0x4E00, 0xA000):
        try:
            encoded = chr(code).encode("euc_jp")
        except UnicodeEncodeError:
            continue
        if len(encoded) == 2 and 16 <= encoded[0] - 0xA0 <= 47:
            out.append(code)
    return out


def ks_hangul():
    """The 2,350 Hangul syllables of KS X 1001 (two bytes in EUC-KR) and the jamo U+3131-318E."""
    syllables = [code for code in range(0xAC00, 0xD7A4) if len(chr(code).encode("euc_kr")) == 2]
    return syllables + list(range(0x3131, 0x318F))


def unicodes(ranges):
    if ranges == "@kanji":
        return jis_level1_kanji()
    if ranges == "@hangul":
        return ks_hangul()
    out = []
    for part in ranges.split(","):
        lo, _, hi = part.removeprefix("U+").partition("-")
        out.extend(range(int(lo, 16), int(hi or lo, 16) + 1))
    return out


def main(src_dir):
    src_dir = pathlib.Path(src_dir)
    out_dir = pathlib.Path(__file__).parent
    for src, out, (lo, hi), wdth, ranges in FONTS:
        font = TTFont(src_dir / src)
        limits = {"wght": (lo, hi)}
        if wdth is not None:
            limits["wdth"] = wdth
        font = instancer.instantiateVariableFont(font, limits)
        # reload so the subsetter sees fully loaded tables, not the instancer's lazy ones
        buf = io.BytesIO()
        font.save(buf)
        font = TTFont(io.BytesIO(buf.getvalue()))
        options = subset.Options()
        options.flavor = "woff2"
        options.layout_features = ["*"]  # keep mark positioning for Thai and Hebrew
        options.name_IDs = ["*"]  # keep the copyright and licence records
        subsetter = subset.Subsetter(options)
        subsetter.populate(unicodes=unicodes(ranges))
        subsetter.subset(font)
        subset.save_font(font, out_dir / out, options)
        print(f"{out}: {(out_dir / out).stat().st_size // 1024} KB")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
