#!/bin/sh
# Mixes voice and music at the loudness of lesson 1.1 (-15 LUFS) and joins them to the filmed parts in build/<lesson>/seg/.
# Usage: LESSON=1-2 sh mix.sh
set -e
case "${LESSON:-}" in *-bn) L=ben;; *) L=eng;; esac
cd "build/${LESSON:-1-2}"
MIX="[0]aresample=48000,pan=stereo|c0=c0|c1=c0[v];[v][1]amix=inputs=2:normalize=0:duration=longest"
LUFS=$(ffmpeg -hide_banner -nostats -i voice.wav -i music.wav -filter_complex "$MIX,ebur128=framelog=quiet" -f null - 2>&1 | awk '$1=="I:"{v=$2} END{print v}')
GAIN=$(awk "BEGIN{print -15.1-($LUFS)}")
ffmpeg -v error -y -i voice.wav -i music.wav -filter_complex "$MIX,volume=${GAIN}dB,alimiter=limit=0.7:level=0" -c:a pcm_s16le mix.wav
for f in seg/*.mp4; do echo "file '$f'"; done > seg.txt
# the film's own length: -shortest would stop at the last subtitle and drop the credits
LEN=$(for f in seg/*.mp4; do ffprobe -v error -show_entries stream=duration -of csv=p=0 "$f"; done | awk '{s+=$1} END{print s}')
ffmpeg -v error -y -f concat -safe 0 -i seg.txt -i mix.wav -i "lesson-${LESSON:-1-2}.srt" -map 0:v -map 1:a -map 2 -c:v copy -c:a aac -b:a 192k -c:s mov_text \
  -metadata:s:s:0 language=$L -metadata:s:a:0 language=$L -t "$LEN" -movflags +faststart master.mp4
echo "loudness before gain: $LUFS LUFS, gain: $GAIN dB"
