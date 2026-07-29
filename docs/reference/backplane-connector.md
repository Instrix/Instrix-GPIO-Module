# Backplane Connector (J1)

DIN 41612 connector (Instrix_DIN_41612, MPN `09221326921`), 2×16 signal pins (a1-a16 / b1-b16) + 1 mechanical mounting pin (MP). Pin mapping below traced directly from the schematic (wire/label connectivity), not from a datasheet guess.

| Pin | Signal | Notes |
|---|---|---|
| a1 | `ETH_CONN.TX_P` | Ethernet, to magnetics (L1) |
| a2 | GND | |
| a3 | `ETH_CONN.RX_P` | Ethernet, to magnetics (L1) |
| a4 | GND | |
| a5 | — | Not connected (explicit no-connect flag) |
| a6 | GND | |
| a7 | `USR_RST` | |
| a8 | `JTAG_BACK.SWDIO` | SWD data |
| a9 | `VCC24V_RAW` | Raw 24V, pre-eFuse |
| a10 | `VCC24V_RAW` | Raw 24V, pre-eFuse |
| a11 | `PWR_GND` | Power ground (see below) |
| a12 | `PWR_GND` | Power ground (see below) |
| a13-a16 | GND | Signal ground |
| b1 | `ETH_CONN.TX_N` | Ethernet, to magnetics (L1) |
| b2 | GND | |
| b3 | `ETH_CONN.RX_N` | Ethernet, to magnetics (L1) |
| b4 | GND | |
| b5 | — | Not connected (explicit no-connect flag) |
| b6 | GND | |
| b7 | GND | |
| b8 | `JTAG_BACK.SWCLK` | SWD clock |
| b9 | `VCC24V_RAW` | Raw 24V, pre-eFuse |
| b10 | `VCC24V_RAW` | Raw 24V, pre-eFuse |
| b11 | `PWR_GND` | Power ground (see below) |
| b12 | `PWR_GND` | Power ground (see below) |
| b13-b16 | GND | Signal ground |
| MP | — | Mechanical mounting/shield pin, not connected in schematic |

## Why `GND` and `PWR_GND` are separate

The backplane connector brings back **two distinct ground nets**, not one:

- `PWR_GND` (a11/a12/b11/b12) — the return path for the raw 24V hot-swap/eFuse stage (see [Power](../design/power.md)), kept separate from signal ground to avoid injecting switching/inrush noise into the rest of the board.
- `GND` (all the other ground pins) — signal-side ground.

These two grounds are joined at a single point elsewhere on the board via a net-tie component, not connected directly at the connector — standard single-point-ground practice for a board mixing power switching and sensitive analog/digital signal paths.

## 24V power pins are 4-way ganged

`VCC24V_RAW` is carried on 4 pins (a9/a10/b9/b10) rather than one — spreads the current across more contact area/pins than a single pin could safely carry, standard practice for a connector-fed power rail rather than a signal-current pin.

## What's *not* on this connector

No GPIO channel signals cross the backplane — all 32 GPIO channels go out through the front panel FPC connectors instead (see [Front Panel Connectors](front-panel-connectors.md)). J1 carries only board-to-backplane power, Ethernet, and debug/reset.
