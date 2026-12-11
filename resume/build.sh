#!/usr/bin/env bash
# Regenerates both resume PDFs from resume/resume.html using headless Chrome.
#  - resume/Deepak_Venkatram_Resume.pdf        full version, with phone (for job applications)
#  - assets/Deepak_Venkatram_Resume.pdf        public version, no phone (served on the website)
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME=$(command -v google-chrome || command -v chromium || command -v chromium-browser)
SRC="file://$PWD/resume/resume.html"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$PWD/resume/Deepak_Venkatram_Resume.pdf" "$SRC" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$PWD/assets/Deepak_Venkatram_Resume.pdf" "$SRC?public" 2>/dev/null
echo "Built resume PDFs."
