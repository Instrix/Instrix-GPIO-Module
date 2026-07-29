# GPIO Banks & SPI Map

Each of the 4 banks (0/1 output, 2/3 input) is 8 channels. Channel state is read/written over SPI through MCP23S17 I/O expanders — one expander is shared by each output pair and each input pair. Pin-level mapping below was traced directly from the schematic (component placement + wire connectivity), not assumed from a datasheet.

## Output banks (0 & 1)

One shared **MCP23S17** (U9) exposes both banks' channel state to the MCU over one SPI bus (`SPI_BK0_1`). Each bank also has its own **SN74LVC8T245** level translator (U7 for bank 0, U8 for bank 1) between U9 and the field-side protection network.

| Function | Pin (U9) | Net |
|---|---|---|
| SPI clock | 12 (SCK) | `SPI_BK0_1.SCK` |
| SPI data in (from MCU) | 13 (SI) | `SPI_BK0_1.MOSI` |
| SPI data out (to MCU) | 14 (SO) | `SPI_BK0_1.MISO` |
| Chip select | 11 (~CS) | `SPI_BK0_1_~CS` |
| Reset | 18 (~RESET) | `BK0_1_~RST` — shared, resets both banks' expander together |
| Interrupt A | 20 (INTA) | `BK0_1_INTA` |
| Interrupt B | 19 (INTB) | `BK0_1_INTB` |

**Channel-to-register-bit mapping** (verified by tracing each GPIO pin through the level translator to the field-side net):

| U9 pin | Channel |
|---|---|
| GPA0-GPA7 (21-28) | Output bank 0, channels 0-7 |
| GPB0-GPB7 (1-8) | Output bank 1, channels 0-7 |

Each bank's output-enable is separate, not part of the SPI word: `BK0_~OE` (U7 pin 22), `BK1_~OE` (U8 pin 22).

## Input banks (2 & 3)

Same pattern, one shared **MCP23S17** (U18), SPI bus `SPI_BK2_3`, level translators U16 (bank 2) / U17 (bank 3):

| Function | Pin (U18) | Net |
|---|---|---|
| SPI clock | 12 | `SPI_BK2_3.SCK` |
| SPI data in | 13 | `SPI_BK2_3.MOSI` |
| SPI data out | 14 | `SPI_BK2_3.MISO` |
| Chip select | 11 | `SPI_BK2_3_~CS` |
| Reset | 18 | `BK2_3_~RST` |
| Interrupt A | 20 | `BK2_3_INTA` |
| Interrupt B | 19 | `BK2_3_INTB` |

| U18 pin | Channel |
|---|---|
| GPA0-GPA7 (21-28) | Input bank 2, channels 0-7 |
| GPB0-GPB7 (1-8) | Input bank 3, channels 0-7 |

`BK2_~OE` (U16 pin 22), `BK3_~OE` (U17 pin 22) — separate per-bank output-enable, same as the output side.

## Input bias network (pull-up/pull-down), input banks only

Each input bank has its **own, separate** MCP23S17 dedicated to the sourcing/sinking bias network described in [Level Translation & Bank Voltage](../design/level-translation.md) — **U33** for bank 2, **U34** for bank 3. These are on their own SPI buses, distinct from the channel-state buses above:

| Function | Bank 2 (U33) | Bank 3 (U34) |
|---|---|---|
| SPI bus | `SPI_DRV_BK2{SPI}` | `SPI_DRV_BK3{SPI}` |
| Chip select | `SPI_DRV_BK2_~CS` | `SPI_DRV_BK3_~CS` |
| Reset | `BK2_DRV_~RST` | `BK3_DRV_~RST` |
| GPB0-7 | `PULLDOWN_EN_0` .. `_7` | same |
| GPA0-7 | `PULLUP_EN_0` .. `_7` | same |

No interrupt lines on these two — they're write-only control (firmware sets the bias mode, doesn't need to be told about it changing).

!!! note "MCU-side pin/peripheral assignment not yet traced"
    This page covers the expander/translator side of each SPI bus. Which physical MCU SPI peripheral and GPIO pins each of these four buses (`SPI_BK0_1`, `SPI_BK2_3`, `SPI_DRV_BK2`, `SPI_DRV_BK3`) lands on hasn't been traced yet — check `sch/mcu.kicad_sch` / `sch/sch/mcu_sys.kicad_sch` directly if you need that for firmware bring-up.
