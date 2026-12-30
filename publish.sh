#!/bin/bash
# Saves the episode source on main, and puts today's MP4 alone on the "media" branch
# (rewritten each time, so the repository doesn't fill up with old videos). Prints the public link.
set -e; cd "$(dirname "$0")"
s=$(python3 -c "import json;print(json.load(open('episode/episode.json'))['slug'])")
mkdir -p "episodes/$s"; cp -r episode/. "episodes/$s/"; rm -f "episodes/$s/tl.json"
git add -A episodes log.csv; git diff --cached --quiet || git commit -q -m "Episode: $s"; git push -q origin HEAD:main
b=$(git hash-object -w "out/$s.mp4"); t=$(printf '100644 blob %s\t%s.mp4\n' "$b" "$s" | git mktree); c=$(git commit-tree "$t" -m "Video: $s")
git push -q -f origin "$c:refs/heads/media"
echo "https://raw.githubusercontent.com/fnorm775/spooky-stories/$c/$s.mp4"
