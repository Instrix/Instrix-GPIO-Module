# Schematic & PCB Viewer

Generated directly from the KiCad project on every docs build, using [KiBot](https://kibot.readthedocs.io/en/master/) (config: `kibot.yaml` at the repo root). Nothing here is fab output (gerbers/drill/etc.) — that's deliberately out of scope for now; these are viewer/documentation renders only.

<p><a href="../../kibot/index.html">Open the full output index</a></p>

That index links to:

- **Schematic** — the full hierarchy (every sheet, including nested ones) as browsable SVG.
- **PCB** — top and bottom views (copper + silkscreen + mask + edge cuts) as SVG, for a quick look at placement/routing without opening KiCad.
- **Diff** — an interactive [KiRi](https://github.com/leoheck/kiri) viewer to browse schematic/PCB changes across the last 15 commits. Useful for reviewing what a PR actually changed on the hardware side, the same way you'd review a code diff.

Two orphaned draft sheets (`gpio.kicad_sch`, `ethernet_phy.kicad_sch` — never wired into the actual board, see [Architecture Overview](../design/architecture.md)) don't appear here since they aren't part of the schematic hierarchy KiBot walks from the root sheet.

!!! note "Local preview"
    These links only resolve after the docs workflow has run `kibot` (see `.github/workflows/docs.yml`) — a plain local `mkdocs serve` won't have `docs/kibot/` populated unless you run `kibot -c kibot.yaml -e Hardware/INSTRIX-GPIO-MB/INSTRIX-GPIO-MB.kicad_sch -b Hardware/INSTRIX-GPIO-MB/INSTRIX-GPIO-MB.kicad_pcb -d docs/kibot` yourself first.
