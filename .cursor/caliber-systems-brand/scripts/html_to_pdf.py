#!/usr/bin/env python3
"""
Convert a Caliber Systems HTML artifact to PDF.

Usage:
    python html_to_pdf.py <input.html> [output.pdf]

If output is omitted, writes alongside the input with .pdf extension.

Uses WeasyPrint, which understands @page CSS rules and prints
gradients + custom fonts correctly.

Install once on the host:
    pip install --break-system-packages weasyprint
"""
import sys
import os
from pathlib import Path


def main():
    if len(sys.argv) < 2:
        print("Usage: python html_to_pdf.py <input.html> [output.pdf]", file=sys.stderr)
        sys.exit(2)

    input_path = Path(sys.argv[1]).resolve()
    if not input_path.exists():
        print(f"Input not found: {input_path}", file=sys.stderr)
        sys.exit(1)

    if len(sys.argv) >= 3:
        output_path = Path(sys.argv[2]).resolve()
    else:
        output_path = input_path.with_suffix(".pdf")

    # Defer weasyprint import so a missing dependency yields a clear error
    try:
        from weasyprint import HTML, CSS
    except ImportError:
        print(
            "weasyprint is not installed. Install with:\n"
            "    pip install --break-system-packages weasyprint",
            file=sys.stderr,
        )
        sys.exit(1)

    # base_url so relative paths (../../tokens/brand.css, ../../assets/...) resolve
    base_url = input_path.parent.as_uri() + "/"

    HTML(filename=str(input_path), base_url=base_url).write_pdf(str(output_path))
    print(f"OK: {output_path}")


if __name__ == "__main__":
    main()
