#!/usr/bin/env bash
# Copies the live KiCad project files (schematic sheets + PCB) into docs/hardware/gpio-module/
# so the KiCanvas viewer page can serve them. Excludes known-orphaned sheets that aren't
# actually wired into the board (see docs/design/architecture.md).
#
# Run this before `mkdocs build` or `mkdocs serve` — CI does this automatically
# (.github/workflows/docs.yml). For local preview, run it manually first.
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC="$REPO_ROOT/Hardware/INSTRIX-GPIO-MB"
DEST="$REPO_ROOT/docs/hardware/gpio-module"

ORPHANED_SHEETS=(
	"sch/gpio.kicad_sch"
	"sch/ethernet_phy.kicad_sch"
)

rm -rf "$DEST"
mkdir -p "$DEST"

cp "$SRC/INSTRIX-GPIO-MB.kicad_pro" "$DEST/"
cp "$SRC/INSTRIX-GPIO-MB.kicad_sch" "$DEST/"
cp "$SRC/INSTRIX-GPIO-MB.kicad_pcb" "$DEST/"

while IFS= read -r -d '' f; do
	rel="${f#"$SRC"/}"
	skip=0
	for orphan in "${ORPHANED_SHEETS[@]}"; do
		[[ "$rel" == "$orphan" ]] && skip=1 && break
	done
	[[ "$skip" == 1 ]] && continue
	mkdir -p "$DEST/$(dirname "$rel")"
	cp "$f" "$DEST/$rel"
done < <(find "$SRC/sch" -name "*.kicad_sch" -print0)

echo "Staged $(find "$DEST" -name '*.kicad_sch' -o -name '*.kicad_pcb' -o -name '*.kicad_pro' | wc -l) files into $DEST"
