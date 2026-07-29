# INSTRIX GPIO Module

Design documentation and programmer's reference for the **INSTRIX GPIO Module** — a Eurocard-format digital I/O instrument board built around a WCH CH32V317W RISC-V MCU.

This board is one card in the INSTRIX instrument system. A front panel PCB is a separate board in the same system — see [Other Boards](other-boards/front-panel.md).

## What this board does

- 32 digital GPIO channels: 16 inputs (banks 2 & 3) + 16 outputs (banks 0 & 1), 8 channels per bank.
- Per-bank selectable logic level (1.8V / 3.3V / 5V) for the channel bias network and level translation.
- Per-channel overvoltage/short-circuit protection sized for field-wiring faults.
- Software-selectable pull-up/pull-down sensor bias per input channel (source/sink sensor compatibility).
- Eurocard DIN 41612 backplane connector carrying hot-swap-protected 24V power, Ethernet, and SWD/JTAG.
- FPC interconnects (J3/J4/J5) to the separate front panel PCB, carrying the 32 GPIO channels plus a local LCD/button/LED UI bus.

## Where to start

- [Architecture Overview](design/architecture.md) — how the board is organized and why.
- [Programmer's Reference: Overview](reference/overview.md) — pinouts, SPI map, interfaces, if you're writing firmware for this board.

## Documentation source

This site is built from `docs/` in the [Instrix-GPIO-Module](https://github.com/Instrix/Instrix-GPIO-Module) repository with MkDocs Material, and deployed via GitHub Actions on every push to `main`. Design content is derived directly from the KiCad schematic and cross-checked against component datasheets — see [`DESIGN_REVIEW.md`](https://github.com/Instrix/Instrix-GPIO-Module/blob/main/DESIGN_REVIEW.md) in the repo root for the underlying engineering review this documentation draws from.
