# Third-party notices

This project's own code is MIT-licensed — see [LICENSE](LICENSE).

## Fonts

The typefaces are bundled in [`fonts/`](fonts/) and served with the site, so the pages make no request to a font service. Each file is a subset of the Google Fonts release (cut to the weights the pages use and to whole script blocks) built by [`fonts/subset.py`](fonts/subset.py). The family names are unchanged except the Greek subset of Noto Sans, served as "Noto Sans Greek" so its `unicode-range` stays separate; none of them is a Reserved Font Name.

| Bundled file | Font | Licence |
| --- | --- | --- |
| `fonts/public-sans.woff2` | [Public Sans](https://github.com/uswds/public-sans) | SIL OFL 1.1, [`fonts/OFL-PublicSans.txt`](fonts/OFL-PublicSans.txt) |
| `fonts/martian-mono.woff2` | [Martian Mono](https://github.com/evilmartians/mono) | SIL OFL 1.1, [`fonts/OFL-MartianMono.txt`](fonts/OFL-MartianMono.txt) |
| `fonts/noto-sans-thai.woff2` | [Noto Sans Thai](https://github.com/notofonts/thai) | SIL OFL 1.1, [`fonts/OFL-NotoSansThai.txt`](fonts/OFL-NotoSansThai.txt) |
| `fonts/noto-sans-jp.woff2` | [Noto Sans JP](https://github.com/notofonts/noto-cjk) | SIL OFL 1.1, [`fonts/OFL-NotoSansJP.txt`](fonts/OFL-NotoSansJP.txt) |
| `fonts/noto-sans-jp-kanji.woff2` | [Noto Sans JP](https://github.com/notofonts/noto-cjk) (JIS X 0208 level-1 kanji) | SIL OFL 1.1, [`fonts/OFL-NotoSansJP.txt`](fonts/OFL-NotoSansJP.txt) |
| `fonts/noto-sans-kr.woff2` | [Noto Sans KR](https://github.com/notofonts/noto-cjk) (KS X 1001 Hangul syllables and jamo) | SIL OFL 1.1, [`fonts/OFL-NotoSansKR.txt`](fonts/OFL-NotoSansKR.txt) |
| `fonts/noto-sans-sc.woff2` | [Noto Sans SC](https://github.com/notofonts/noto-cjk) (four characters) | SIL OFL 1.1, [`fonts/OFL-NotoSansSC.txt`](fonts/OFL-NotoSansSC.txt) |
| `fonts/noto-sans-hebrew.woff2` | [Noto Sans Hebrew](https://github.com/notofonts/hebrew) | SIL OFL 1.1, [`fonts/OFL-NotoSansHebrew.txt`](fonts/OFL-NotoSansHebrew.txt) |
| `fonts/noto-sans-greek.woff2` | [Noto Sans](https://github.com/notofonts/latin-greek-cyrillic) (Greek block only) | SIL OFL 1.1, [`fonts/OFL-NotoSans.txt`](fonts/OFL-NotoSans.txt) |
| `fonts/noto-sans-arabic.woff2` | [Noto Sans Arabic](https://github.com/notofonts/arabic) | SIL OFL 1.1, [`fonts/OFL-NotoSansArabic.txt`](fonts/OFL-NotoSansArabic.txt) |
| `fonts/noto-sans-devanagari.woff2` | [Noto Sans Devanagari](https://github.com/notofonts/devanagari) | SIL OFL 1.1, [`fonts/OFL-NotoSansDevanagari.txt`](fonts/OFL-NotoSansDevanagari.txt) |

The OFL permits use, modification (including subsetting) and redistribution, provided the fonts are not sold on their own and each copy carries its licence, which the files above do.

## Logo

The logo mark (`icons/` and the header) draws its two legends from glyph outlines of fonts listed above: the "A" from Public Sans and the Thai ก from Noto Sans Thai, both under the SIL Open Font License 1.1.
