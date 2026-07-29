# Front Panel Connectors (J3/J4/J5)

Three 18-pin, 0.5mm-pitch FPC connectors (`Connector_Generic_MountingPin:Conn_01x18_MountingPin`) link this board to the front panel PCB. See [Connectors](../design/connectors.md) for why they're FPC rather than direct field wiring. All three share the same pattern: pin 1 and pin 18 (plus the mounting pin) are GND, signals fill the middle.

## J3 — Output banks 0 & 1 (16 channels)

| Pin | Signal |
|---|---|
| 1 | GND |
| 2-9 | `CH_OUTPUT_BK0_0` .. `CH_OUTPUT_BK0_7` |
| 10-17 | `CH_OUTPUT_BK1_0` .. `CH_OUTPUT_BK1_7` |
| 18 | GND |
| MP | GND |

## J4 — Input banks 2 & 3 (16 channels)

| Pin | Signal |
|---|---|
| 1 | GND |
| 2-9 | `CH_INPUT_BK2_0` .. `CH_INPUT_BK2_7` |
| 10-17 | `CH_INPUT_BK3_0` .. `CH_INPUT_BK3_7` |
| 18 | GND |
| MP | GND |

## J5 — Local UI bus

| Pin | Signal |
|---|---|
| 1 | GND |
| 2-3 | `VCC5V` (supply to the front panel board) |
| 4 | `LCD_SPI.MISO` |
| 5 | `LCD_SPI.MOSI` |
| 6 | `LCD_SPI.SCK` |
| 7 | `LCD_~CS` |
| 8 | `LCD_RST` |
| 9 | `USR_SW` |
| 10 | `USR_RST` |
| 11 | `LED0` |
| 12 | `LED1` |
| 13-15 | `FP_IO0` .. `FP_IO2` |
| 16-17 | `ETH_LED0`, `ETH_LED1` |
| 18 | GND |
| MP | GND |

Note: `USR_RST` also appears on the backplane connector (J1 pin a7) — it's a shared reset line reachable from either the backplane or the front panel.
