#!/bin/bash
# Page versions of the slow walk: full width, and a tall cut for phones. bash walk_web.sh MASTER.mp4 OUT_DIR
set -e; e="-c:v libx264 -profile:v high -preset slow -pix_fmt yuv420p -movflags +faststart -an"
ffmpeg -y -loglevel error -i "$1" $e -crf 25 "$2/garden-walk.mp4" &
ffmpeg -y -loglevel error -i "$1" -vf "crop=930:1440:685:0,scale=880:-2:flags=lanczos" $e -crf 26 "$2/garden-walk-phone.mp4" & wait
ls -la "$2"
