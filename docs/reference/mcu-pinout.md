# MCU Pin Map

**WCH CH32V317VCT6**, LQFP100. Every mapping below was traced pin-by-pin directly from the schematic (custom `Instrix_WCH_MCU:CH32V317VCT6` symbol's per-port units, cross-referenced against wire/label connectivity) — not taken from the general CH32V317 datasheet pinout, since this board may not use every pin's default function.

## SPI buses

One physical SPI peripheral serves **all four** SPI-addressable devices described in [GPIO Banks & SPI Map](gpio-banks.md), multiplexed by chip-select — this resolves the "MCU-side mapping not yet traced" gap noted there.

| Signal | Pin | Notes |
|---|---|---|
| SPI1 SCK | PA5 | Shared clock |
| SPI1 MISO | PA6 | Shared data in |
| SPI1 MOSI | PA7 | Shared data out |
| `SPI_BK0_1_~CS` | PD0 | Selects U9 (output banks 0+1 expander) |
| `SPI_BK2_3_~CS` | PD1 | Selects U18 (input banks 2+3 expander) |
| `SPI_DRV_BK2_~CS` | PD2 | Selects U33 (bank 2 bias-network expander) |
| `SPI_DRV_BK3_~CS` | PD3 | Selects U34 (bank 3 bias-network expander) |

A second, independent SPI peripheral goes to the front panel PCB as `LCD_SPI` (J5):

| Signal | Pin |
|---|---|
| SPI2 SCK | PB13 |
| SPI2 MISO | PB14 |
| SPI2 MOSI | PB15 |
| `LCD_~CS` | PB3 |
| `LCD_RST` | PB4 |

## Expander reset lines

| Signal | Pin |
|---|---|
| `BK0_1_~RST` (U9) | PD4 |
| `BK2_3_~RST` (U18) | PD5 |
| `BK2_DRV_~RST` (U33) | PD6 |
| `BK3_DRV_~RST` (U34) | PD7 |

!!! warning "INTA/INTB are not wired to the MCU"
    `BK0_1_INTA`/`BK0_1_INTB` and `BK2_3_INTA`/`BK2_3_INTB` (the MCP23S17 hardware interrupt outputs, see [GPIO Banks & SPI Map](gpio-banks.md)) don't appear anywhere in `mcu.kicad_sch` — they're not connected to any MCU pin. Firmware has to poll the expanders over SPI rather than use interrupt-driven GPIO reads.

## Level-translator output-enable

| Signal | Pin |
|---|---|
| `BK0_~OE` | PD9 |
| `BK1_~OE` | PD10 |
| `BK2_~OE` | PD11 |
| `BK3_~OE` | PD12 |

## Bank voltage select

Drives the `ON_1`/`ON_2`/`ON_3` inputs of each [bank voltage selector](bank-voltage-selector.md) instance (renamed crossing the sheet boundary — same nets). One pin per candidate voltage per bank:

| Bank | 5V select | 3.3V select | 1.8V select |
|---|---|---|---|
| 0 | PC2 | PC1 | PC0 |
| 1 | PC5 | PC4 | PC3 |
| 2 | PC6 | PC7 | PC8 |
| 3 | PC9 | PC10 | PC11 |

## Front panel / local UI

| Signal | Pin |
|---|---|
| `USR_SW` | PB5 |
| `FP_IO0` | PE2 |
| `FP_IO1` | PE3 |
| `FP_IO2` | PE4 |

## Backplane interfaces

| Signal | Pin | Also see |
|---|---|---|
| SWDIO | PA13 | [Backplane Connector](backplane-connector.md) J1 pin a8 |
| SWCLK | PA14 | J1 pin b8 |
| `NRST` (via `MCU System` sub-sheet) | dedicated NRST pin | tied to `USR_RST`, reachable from both J1 pin a7 and J5 pin 10 |

## Ethernet (native MAC/PHY)

The CH32V317 has an integrated Ethernet PHY — these are dedicated pins, not general GPIO:

| Signal | Pin |
|---|---|
| LED0 | 38 (`ETH_LED0`, → J5 pin 16) |
| LED1 | 39 (`ETH_LED1`, → J5 pin 17) |
| MDI TX+ | 42 |
| MDI TX− | 43 (`ETH.TX_N`) |
| MDI RX+ | 44 (`ETH.RX_P`) |
| MDI RX− | 45 (`ETH.RX_N`) |

MDI pins go to the on-board magnetics (L1) then out to J1 (backplane) — see [Backplane Connector](backplane-connector.md).

## Debug UART (not brought off-board)

`DBG_UART.TX`/`DBG_UART.RX` on PA9/PA10 — local to `mcu.kicad_sch` only, doesn't reach any external connector in this pass. Useful for a bring-up header/test point if you're populating one, but don't expect it at J1/J3/J4/J5.

## Reserved / not traced further

PA0-4, PA8, PA11/12 (USB1 D+/D-, unused), PA15, PB0-2 (PB2 = BOOT1), PB6/7 (USB2 D+/D-, unused), PB8-10, PC13-15, PC12, PD13-15, PE0/1, PE5/6, plus BOOT0 and the crystal (XTAL_IN/XTAL_OUT). Some of these likely feed the `ANALOG_IN_0..7` front-panel analog feature (see the R104-119 divider network in `gpio_input.kicad_sch`) — not confirmed pin-by-pin in this pass.
