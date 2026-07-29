# MCU & System

## MCU

**WCH CH32V317VCT6** — RISC-V MCU (LQFP100).

Rationale: WCH's CH32V3-series parts combine a fast RISC-V core with a peripheral set (multiple SPI buses, USB, Ethernet MAC options across the family) dense enough to run 4 independent GPIO bank SPI buses plus backplane Ethernet/JTAG without an external bus expander on the MCU side — the I/O expansion happens on the GPIO-bank side instead (MCP23S17 per bank), keeping the MCU pin count budget manageable.

## Debug access

SWD (2-wire: SWDIO/SWCLK) is broken out on the backplane connector (J1), not the front panel — debug/programming happens through the card-cage backplane, consistent with an instrument card that's expected to be programmed/debugged while seated.

## System-level sheets

- `sch/mcu.kicad_sch` — MCU core, decoupling, boot config
- `sch/sch/mcu_sys.kicad_sch` — system support (reset, clocking, JTAG breakout)
- `sch/sch/mcu_power.kicad_sch` — MCU-local power sequencing/filtering

Exact pin assignments (SPI bus mapping, GPIO expander CS/IRQ lines, JTAG pins): [Programmer's Reference](../reference/overview.md).
