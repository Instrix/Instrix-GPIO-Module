<script type="module" src="https://kicanvas.org/kicanvas/kicanvas.js"></script>

<style>
kicanvas-embed { display: block; height: 80vh; margin: 1rem 0; }
</style>

# Schematic & PCB Viewer

## Live viewer

Fully interactive — pan/zoom, click through the sheet hierarchy, hover/click to highlight nets and pins, toggle PCB layers. Powered by [KiCanvas](https://kicanvas.org), reading the current schematic/PCB directly (staged fresh on every docs build by `scripts/stage-hardware-viewer.sh`).

Two orphaned draft sheets (`gpio.kicad_sch`, `ethernet_phy.kicad_sch` — never wired into the actual board, see [Architecture Overview](../design/architecture.md)) are excluded so the file switcher only shows what's really built.

<kicanvas-embed controls="full">
    <kicanvas-source src="../../hardware/gpio-module/INSTRIX-GPIO-MB.kicad_pro"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/INSTRIX-GPIO-MB.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/INSTRIX-GPIO-MB.kicad_pcb"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/backpanel.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/front_panel_interface.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/gpio_input.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/gpio_output.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/mcu.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/power.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/sch/bk_voltage_selector.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/sch/input_line_drivers.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/sch/input_protection.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/sch/mcu_power.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/sch/mcu_sys.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/sch/output_protection.kicad_sch"></kicanvas-source>
    <kicanvas-source src="../../hardware/gpio-module/sch/sch/sch/line_driver_expander.kicad_sch"></kicanvas-source>
</kicanvas-embed>

!!! note "External dependency"
    This loads KiCanvas's JS bundle live from `kicanvas.org` rather than a vendored copy, since the project is still alpha and changes fairly often. If `kicanvas.org` is ever unreachable, this page just won't render the viewer — everything else in these docs is unaffected. If that turns out to be flaky in practice, switch to vendoring `kicanvas.js` into `docs/assets/` instead.

## History diff

<p><a href="../../kibot/diff/index.html">Open the interactive diff viewer</a></p>

Also interactive (pan/zoom, layer/sheet controls) — but browses the last 15 commits with changes highlighted, rather than just the current state. This is the one thing KiCanvas can't do. Powered by [KiBot](https://kibot.readthedocs.io/en/master/) + [KiRi](https://github.com/leoheck/kiri) (config: `kibot.yaml` at the repo root). Useful for reviewing what a PR actually changed on the hardware side, the same way you'd review a code diff.

!!! note "Local preview"
    The diff link only resolves after the docs workflow has run `kibot` — a plain local `mkdocs serve` won't have `docs/kibot/` populated unless you run `kibot -c kibot.yaml -e Hardware/INSTRIX-GPIO-MB/INSTRIX-GPIO-MB.kicad_sch -b Hardware/INSTRIX-GPIO-MB/INSTRIX-GPIO-MB.kicad_pcb -d docs/kibot` yourself first. The live viewer above needs `scripts/stage-hardware-viewer.sh` run first for the same reason.
