#!/bin/bash
# raw.mp4 -> out/<slug>.mp4, loudness-matched and under Chime's 50 MB limit
set -e; cd "$(dirname "$0")"; mkdir -p out
s=$(python3 -c "import json;print(json.load(open('episode/episode.json'))['slug'])")
ffmpeg -v error -y -i raw.mp4 -c:v libx264 -preset medium -crf 23 -maxrate 3500k -bufsize 7M -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -movflags +faststart out/$s.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 out/$s.mp4
[ $(stat -c%s out/$s.mp4) -lt 50000000 ] || { echo 'STOP: over 50 MB'; exit 1; }
