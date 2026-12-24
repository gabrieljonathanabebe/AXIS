#!/usr/bin/env bash
# Cleans up after a merged pull request, from any folder and any branch:
# switches to main, pulls it and deletes every local branch that is gone on
# GitHub and fully merged. Keeps a branch with commits that are not in main
# and says so. Stops before the first step while there are open changes.
#
#   scripts/after-merge.sh

set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "There are uncommitted changes. Commit or stash them first:" >&2
  git status --short --untracked-files=no >&2
  exit 1
fi

git switch main
git pull --ff-only --prune

git for-each-ref --format='%(refname:short) %(upstream:track)' refs/heads |
  while read -r branch track; do
    if [ "$branch" = main ] || [ "$track" != '[gone]' ]; then
      continue
    fi
    if git merge-base --is-ancestor "$branch" main; then
      git branch -d "$branch"
    else
      echo "Kept $branch: it has commits that are not in main."
    fi
  done

printf '\nmain is up to date. Local branches:\n'
git branch
