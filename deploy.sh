#!/usr/bin/env bash
# Build the site and publish dist/ to the gh-pages branch, which GitHub Pages serves.
set -euo pipefail
cd "$(dirname "$0")"
npx astro build
tree=$(GIT_INDEX_FILE=.git/deploy-index GIT_WORK_TREE=dist bash -c 'rm -f "$GIT_INDEX_FILE"; git add -Af . && git write-tree')
git fetch -q origin gh-pages 2>/dev/null || true
parent=$(git rev-parse -q --verify refs/remotes/origin/gh-pages || true)
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "Publish site from $(git rev-parse --short HEAD)")
git push origin "$commit:refs/heads/gh-pages"
