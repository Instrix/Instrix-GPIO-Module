# Bank Voltage Selector

Each of the 4 GPIO banks has its own instance of this circuit (`bk_voltage_selector.kicad_sch`), built from three **TPS22950CDDCR** load switches (U10/U11/U12 in the sheet) sharing a common output.

| TPS22950 | Input | Selects |
|---|---|---|
| U10 | `VIN_1` = `VCC5V` | 5V |
| U11 | `VIN_2` = `VCC3V3` | 3.3V |
| U12 | `VIN_3` = `VCC1V8` | 1.8V |

`VOUT` (common to all three) becomes that bank's `BANK_VOLTAGE` — confirmed named `PWR_BK0` for the bank 0 instance; the other three instances follow the same `PWR_BKx` pattern.

## Control / status signals

| Signal | Meaning |
|---|---|
| `ON_1` / `ON_2` / `ON_3` | Enable for U10/U11/U12 respectively — only one should be driven active at a time to select 5V, 3.3V, or 1.8V for that bank |
| `FAULT_1` / `FAULT_2` / `FAULT_3` | Open-drain fault flag from U10/U11/U12 (overcurrent/thermal on that switch) |

!!! note "What drives ON_1/2/3 not yet traced"
    Confirmed the enable/fault signal pattern and the VIN-to-rail mapping directly from the schematic. What drives `ON_1/2/3` (MCU GPIO directly, or through one of the SPI expanders) hasn't been traced yet — each instance has 10kΩ pull resistors (R39/R40/R41 pattern) on these lines, consistent with either an active-high MCU drive or a default-off pulldown, but which wasn't confirmed here.

## Test points

Each bank has 6 test points: 3 for the enable/select state, 3 for fault status, one per candidate voltage.

| Bank | 5V select | 3.3V select | 1.8V select | 5V fault | 3.3V fault | 1.8V fault |
|---|---|---|---|---|---|---|
| 0 (output) | TP19 | TP20 | TP21 | TP11 | TP12 | TP13 |
| 1 (output) | TP22 | TP23 | TP24 | TP14 | TP15 | TP16 |
| 2 (input) | TP33 | TP34 | TP35 | TP25 | TP26 | TP27 |
| 3 (input) | TP36 | TP37 | TP38 | TP28 | TP29 | TP30 |

Full test point list including power-rail and other probe points: [Test Points](test-points.md).
