# Architecture Overview

## Schematic hierarchy

```
INSTRIX-GPIO-MB (top sheet)
├── Backpanel                       — DIN41612 backplane connector, 24V hot-swap entry, Ethernet, JTAG/SWD
├── MCU                             — CH32V317W RISC-V MCU
│   ├── MCU System
│   └── MCU Power
├── Power                           — 24V → 5V → 3.3V → 1.8V rail generation
├── GPIO Banks 2 & 3 - Inputs
│   ├── Input Line Drivers BK2/BK3  — pull-up/pull-down FET bias network
│   ├── Bank Voltage Selector BK2/BK3
│   └── Input Protection BK2/BK3    — per-channel clamp + series resistor
├── Front Panel Interface           — FPC interconnects to the front panel PCB: J3/J4 (GPIO channels) + J5 (local UI bus)
└── GPIO Banks 0 & 1 - Outputs
    ├── Output Protection BK0/BK1
    └── Bank Voltage Selector BK0/BK1
```

Each of the four GPIO banks (0, 1, 2, 3) has 8 channels, for 32 channels total. Banks 0/1 are outputs, banks 2/3 are inputs. The "Input Line Drivers", "Input/Output Protection", and "Bank Voltage Selector" sub-sheets are single schematic files instantiated twice each (once per bank in a pair), so a fix or change made in one of those files applies to both banks that share it.

!!! note "Known stale sheets"
    `sch/gpio.kicad_sch` and `sch/ethernet_phy.kicad_sch` are not referenced anywhere in the sheet hierarchy above — they're orphaned drafts (the former a duplicate GPIO bank design) that were never wired into the actual board. Don't edit them expecting it to affect the built board. They're excluded from the [schematic viewer](../reference/schematic-viewer.md) for the same reason.

## Signal path, per channel

```
Front panel PCB (via FPC J3/J4) ── clamp diodes ── series R ── level translator / buffer ── SPI I/O expander ── MCU (SPI)
                                │
                          pull-up/pull-down
                          FET bias network
                          (input channels only)
```

- **Level translation**: SN74LVC8T245 (output banks) / 74LVC2G17 Schmitt buffers (input banks) sit between the field-side protection network and the digital bus.
- **I/O expansion**: MCP23S17 SPI expanders bring the 32 channels back to the MCU over a small number of SPI buses — see [GPIO Banks & SPI Map](../reference/gpio-banks.md).
- **Bias network**: each input channel can be configured (via a dedicated I/O expander) to pull toward the bank voltage or toward GND, supporting both sourcing (PNP) and sinking (NPN) field sensors.

See [GPIO Channel Protection](protection.md) and [Level Translation & Bank Voltage](level-translation.md) for the rationale behind each stage.

## Power architecture

24V arrives at the DIN41612 backplane connector, passes through a hot-swap eFuse stage, and is stepped down through a buck converter and two LDOs to the logic rails the rest of the board uses. See [Power](power.md).

## Design review

A full datasheet-cross-checked design review (protection sizing, fault tolerance, documentation bugs found and fixed) lives in [`DESIGN_REVIEW.md`](https://github.com/Instrix/Instrix-GPIO-Module/blob/main/DESIGN_REVIEW.md) at the repo root. The [GPIO Channel Protection](protection.md) page here summarizes the conclusions and the fix that shipped as a result.
