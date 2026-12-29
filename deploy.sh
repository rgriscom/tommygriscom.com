#!/usr/bin/env bash
# Build the site and publish dist/ to the gh-pages branch, which GitHub Pages serves.
set -euo pipefail
cd "$(dirname "$0")"
npx astro build
export GIT_INDEX_FILE="$PWD/.git/deploy-index"
rm -f "$GIT_INDEX_FILE"
git --work-tree=dist add --all
tree=$(git write-tree)
rm -f "$GIT_INDEX_FILE"; unset GIT_INDEX_FILE
git cat-file -e "$tree:index.html" && git cat-file -e "$tree:CNAME"
git fetch -q origin gh-pages 2>/dev/null || true
parent=$(git rev-parse -q --verify refs/remotes/origin/gh-pages || true)
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "Publish site from $(git rev-parse --short HEAD)")
git push origin "$commit:refs/heads/gh-pages"
