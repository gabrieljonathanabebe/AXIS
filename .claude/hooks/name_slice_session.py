"""Names a session after its slice, e.g. "Slice 10 · Card".

Runs on every prompt (`UserPromptSubmit` in `.claude/settings.json`) and acts
only on `/slice <n>`. The name comes from the slice table in
`docs/FOUNDATION.md`, section 16.2. A session with a title of its own keeps it.
"""

import json
import re
import sys
from pathlib import Path

PLAN = Path(__file__).resolve().parents[2] / "docs" / "FOUNDATION.md"


def find_slice_number(prompt: str):
    """Finds the slice of a `/slice <n>` command at the start of a line.

    The editor may put the open file above the command, so the command is
    not always on the first line.
    """
    match = re.search(r"^\s*/slice\s+(\d+)\b", prompt, re.MULTILINE)
    return match.group(1) if match else None


def create_title(number: str) -> str:
    """Creates the title; just the number if the plan does not list it."""
    plan = PLAN.read_text(encoding="utf-8") if PLAN.exists() else ""
    section = plan.partition("\n### 16.2 ")[2].partition("\n### ")[0]
    row = re.search(rf"^\| {number} +\| ([^|]+?) +\|", section, re.MULTILINE)
    return f"Slice {number} · {row.group(1)}" if row else f"Slice {number}"


def main() -> None:
    event = json.load(sys.stdin)
    number = find_slice_number(event.get("prompt", ""))
    if number is None or event.get("session_title"):
        return
    output = {
        "hookEventName": "UserPromptSubmit",
        "sessionTitle": create_title(number),
    }
    print(json.dumps({"hookSpecificOutput": output}))


main()
