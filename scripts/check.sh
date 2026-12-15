#!/usr/bin/env bash
# Runs every check of DEVELOPMENT.md section 13 in one go, from any folder:
# backend format, lint, layers and tests, the API types generated from the
# backend, then frontend format, lint, structure, build and tests, and the
# size of the docs. With --smoke the pixel comparison runs as well, with
# --smoke-light only in the light theme.
# Stops at the first failing step; the calling shell stays where it was.
#
#   scripts/check.sh                fast checks
#   scripts/check.sh --smoke        fast checks and the smoke test
#   scripts/check.sh --smoke-light  fast checks and the light smoke test

set -euo pipefail

root="$(git rev-parse --show-toplevel)"
run_smoke=none

for arg in "$@"; do
  case "$arg" in
    --smoke) run_smoke=all ;;
    --smoke-light) run_smoke=light ;;
    *)
      echo "Unknown option: $arg (allowed: --smoke, --smoke-light)" >&2
      exit 2
      ;;
  esac
done

step() {
  printf '\n\033[1m== %s\033[0m\n' "$1"
}

step "Backend: format, lint, layers, tests"
cd "$root/backend"
uv run ruff format .
uv run ruff check --fix .
uv run lint-imports
uv run pytest -q

step "Frontend: API types match the backend"
cd "$root/frontend"
schema="src/shared/api/schema.ts"
before="$(cat "$schema")"
npm run --silent api:types
if [ "$(cat "$schema")" != "$before" ]; then
  echo "$schema was out of date and is regenerated: review it and add it." >&2
  exit 1
fi

step "Frontend: format, lint"
npm run format
npm run lint

step "Frontend: cycles, unused code, copies, legacy styles"
npm run check:cycles
npm run check:unused
npm run check:copies
# ESLint sees no CSS, so this covers `@import` of the old frontend.
if grep -rnE '@import.*legacy/' src --include='*.css' --exclude-dir=legacy; then
  echo "New styles must not import from legacy/." >&2
  exit 1
fi

step "Frontend: build, tests"
npm run build
npm run test

if [ "$run_smoke" = all ]; then
  step "Frontend: smoke test"
  npm run smoke
elif [ "$run_smoke" = light ]; then
  step "Frontend: smoke test (light)"
  npm run smoke -- --project=light
fi

cd "$root"
step "Docs: size limits from AGENTS.md"
# ARCHITECTURE and DESIGN_SYSTEM are outdated until slice 20 rewrites them.
awk -F'|' '
  $2 ~ /`.*\.md`/ && $4 ~ /^ *[0-9]+ *$/ {
    file = $2
    gsub(/[ `]/, "", file)
    if (file ~ /ARCHITECTURE|DESIGN_SYSTEM/) next
    checked++
    lines = 0
    while ((getline line < file) > 0) lines++
    if (lines == 0 || lines > $4 + 0) {
      printf "%s has %d lines, the limit is %d.\n", file, lines, $4
      failed = 1
    }
  }
  END { exit failed || !checked }
' AGENTS.md

step "Whitespace in changed files"
git diff --check

printf '\n\033[1;32mAll checks passed.\033[0m\n'
