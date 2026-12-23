#!/bin/sh
# Makes the small copy that the app plays from the full-quality master: same length and 1080p picture, about 1.6 MB a minute.
# Usage: sh web.sh <master.mp4> <out.mp4>
set -e
ffmpeg -v error -y -i "$1" -map 0:v -map 0:a -map 0:s? \
  -c:v libx264 -preset medium -tune animation -crf 33 -g 250 -pix_fmt yuv420p \
  -c:a aac -ac 1 -b:a 64k -c:s copy -movflags +faststart "$2"
