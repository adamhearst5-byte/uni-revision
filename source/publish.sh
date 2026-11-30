#!/bin/sh
# Rebuild the site and copy it to the repo root and the shared offline copy.
set -e
cd "$(dirname "$0")"
python3 build_bank.py /mnt/project-files/study-content bank.js
python3 build.py
cp dist/index.html ../index.html
D=/mnt/project-files/study-site
cp ../index.html ../uni-revision-calendar.ics $D/
cp content-db.js content-py.js bank.js build_bank.py app.js app.css shell.html build.py publish.sh $D/source/
