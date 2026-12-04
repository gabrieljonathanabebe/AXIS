"""List CSS classes in frontend/src that no TS/TSX file mentions.

Run from the repo root: python3 .claude/skills/deletion-scan/scripts/unused_css_classes.py
A class built at runtime (e.g. `is-${state}`) can look unused; such
classes share a prefix with a template string and are listed as unsure.
"""

import re
import sys
from pathlib import Path

ROOT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("frontend/src")
CLASS_PATTERN = re.compile(r"\.(-?[a-zA-Z_][\w-]*)")
TEMPLATE_PREFIX = re.compile(r"([a-zA-Z_][\w-]*-)\$\{")


def main() -> None:
    css_files = sorted(ROOT.rglob("*.css"))
    code = "\n".join(
        path.read_text(encoding="utf-8")
        for pattern in ("*.ts", "*.tsx")
        for path in ROOT.rglob(pattern)
        if "api/schema.ts" not in str(path)
    )
    prefixes = set(TEMPLATE_PREFIX.findall(code))
    unused: list[tuple[str, str]] = []
    unsure: list[tuple[str, str]] = []
    for css in css_files:
        text = re.sub(r"/\*.*?\*/", "", css.read_text(encoding="utf-8"), flags=re.S)
        # Drop values such as 0.5rem or url(...) so only selectors remain.
        selectors = " ".join(re.findall(r"([^{}]+)\{", text))
        for name in sorted(set(CLASS_PATTERN.findall(selectors))):
            if re.search(rf"(?<![\w-]){re.escape(name)}(?![\w-])", code):
                continue
            target = unsure if any(name.startswith(p) for p in prefixes) else unused
            target.append((str(css.relative_to(ROOT)), name))
    for title, rows in (("unused", unused), ("unsure (built at runtime?)", unsure)):
        print(f"## {title}: {len(rows)}")
        for file, name in rows:
            print(f"{file}\t.{name}")


if __name__ == "__main__":
    main()
