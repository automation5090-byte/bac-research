#!/usr/bin/env python3
"""Fail if any PDF page is blank.

A page counts as blank when it has no text (or at most a page number) and no
images and no vector drawings beyond the trivial ones.

Usage: python3 tools/check_pdf_pages.py FILE.pdf [FILE2.pdf ...]
Exit code 0 = all pages have content, 1 = at least one blank page, 2 = error.
"""
import sys

def page_report(path):
    import pymupdf
    doc = pymupdf.open(path)
    blanks = []
    for i, page in enumerate(doc, start=1):
        text = page.get_text().strip()
        digits = "".join(ch for ch in text if ch.isdigit())
        tiny_text = len(text) <= 2 or (len(text) <= 6 and len(digits) == len(text))
        images = len(page.get_images(full=True))
        drawings = len(page.get_drawings())
        if tiny_text and images == 0 and drawings <= 3:
            blanks.append(i)
    return doc.page_count, blanks

def main(argv):
    if not argv:
        print("usage: check_pdf_pages.py FILE.pdf [...]", file=sys.stderr)
        return 2
    bad = 0
    for path in argv:
        try:
            pages, blanks = page_report(path)
        except Exception as exc:                      # noqa: BLE001
            print(f"ERROR {path}: {exc}", file=sys.stderr)
            bad = 1
            continue
        if blanks:
            bad = 1
            print(f"BLANK {path}: pages {blanks} of {pages}")
        else:
            print(f"OK {path}: {pages} pages, no blank page")
    return bad

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
