#!/bin/bash
set -e
cd "$(dirname "$0")"
R="npx remotion render src/index.ts --browser-executable=/usr/bin/google-chrome --concurrency=2 --timeout=240000"
$R TercaAudio out/audio.wav --codec=wav > out/log_audio.txt 2>&1
$R TercaV out/v916.tmp.mp4 --muted --crf=18 > out/log_v.txt 2>&1 && mv out/v916.tmp.mp4 out/v916.mp4
$R TercaH out/v169.tmp.mp4 --muted --crf=18 > out/log_h.txt 2>&1 && mv out/v169.tmp.mp4 out/v169.mp4
echo DONE > out/status.txt
