# Programmer's Reference — Overview

This section is for firmware written to run on this board. It documents connector pinouts, the SPI bus map to the 4 GPIO banks, bank voltage control/fault signals, and test points — the interfaces firmware needs to drive, independent of *why* the hardware is built the way it is (see [Design](../design/architecture.md) for that).

## Quick facts

| | |
|---|---|
| MCU | WCH CH32V317VCT6 (RISC-V, LQFP100) |
| GPIO channels | 32 total: 16 input (banks 2, 3), 16 output (banks 0, 1), 8 channels/bank |
| Bank logic level | Independently selectable per bank: 1.8V / 3.3V / 5V |
| Debug | SWD via backplane connector J1 |
| GPIO I/O expansion | MCP23S17 over SPI: U9 (banks 0+1 shared), U18 (banks 2+3 shared), plus U33/U34 for the input banks' pull-up/pull-down bias control — see [GPIO Banks & SPI Map](gpio-banks.md) |
| Field-side connectors | J3 (output, to front panel PCB), J4 (input, to front panel PCB) — FPC 18-pin |
| Backplane connector | J1, DIN 41612 — 24V power, Ethernet, SWD, reset (no GPIO channels) — see [Backplane Connector](backplane-connector.md) |

## Pages in this section

- [Backplane Connector (J1)](backplane-connector.md)
- [Front Panel Connectors (J3/J4/J5)](front-panel-connectors.md)
- [GPIO Banks & SPI Map](gpio-banks.md)
- [Bank Voltage Selector](bank-voltage-selector.md)
- [Test Points](test-points.md)
