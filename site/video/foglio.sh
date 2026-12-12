#!/bin/sh
# Fotogrammi di controllo riuniti in un foglio: ./foglio.sh 02-algoritmo 5,20,34
set -e
cd "$(dirname "$0")"
rm -f prove/"$1"-*.png
node rendi.mjs "$1" --foto "$2" > /dev/null
ffmpeg -y -loglevel error -pattern_type glob -i "prove/$1-*.png" -vf "scale=800:-1,tile=2x5" -frames:v 1 "prove/foglio-$1.png"
echo "prove/foglio-$1.png"
